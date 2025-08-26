import { Op } from "sequelize";
import logger from "../logger";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import CommonRequestModel from "../models/common/commonRequestModel";
import PrivilegesMaster from "../models/rolemodels/privilegesMaster";
import RolePrivilegesMapping from "../models/rolemodels/rolePrivilegesMapping";
import {
  RoleMaster,
  RoleMasterModelDTO,
} from "../models/rolemodels/rolemaster";

class RoleManagement {
  /**
   * Retrieves the list of roles based on the provided request data.
   * Supports pagination and search functionality.
   * @param {RequestModel} req - Request data containing pagination and search parameters.
   * @returns {Promise<RoleMasterModelDTO>} - A promise resolving to a RoleMasterModelDTO containing the list of roles.
   */
  public async getRoleList(req: RequestModel): Promise<RoleMasterModelDTO> {
    // Initialize RoleMasterModelDTO with a success response
    const roleDTO: RoleMasterModelDTO = new RoleMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    // Initialize filter model from request data
    const filterModel: CommonRequestModel = { ...req.data };
    filterModel.currentPage = filterModel.currentPage || 1;
    filterModel.pageSize = filterModel.pageSize || 10;
    let offset = (filterModel.currentPage - 1) * filterModel.pageSize;
    let limit = filterModel.pageSize;

    try {
      // Get total count of roles
      filterModel.totalRows = await RoleMaster.count({
        where: { isDeleted: 0 },
      });

      let roles;
      // If pageSize is -1, fetch all records without pagination
      if (filterModel.pageSize === -1) {
        roles = filterModel.searchText
          ? await RoleMaster.findAll({
              where: {
                [Op.or]: [
                  { name: { [Op.like]: `%${filterModel.searchText}%` } },
                  { description: { [Op.like]: `%${filterModel.searchText}%` } },
                ],
                isDeleted: 0,
              },
              order: [["id", "DESC"]],
            })
          : await RoleMaster.findAll({
              where: { isDeleted: 0 },
              order: [["id", "DESC"]],
            });
        filterModel.filterRowsCount = roles.length;
        roleDTO.data = roles;
      } else {
        roles = filterModel.searchText
          ? await RoleMaster.findAndCountAll({
              where: {
                [Op.or]: [
                  { name: { [Op.like]: `%${filterModel.searchText}%` } },
                  { description: { [Op.like]: `%${filterModel.searchText}%` } },
                ],
                isDeleted: 0,
              },
              offset,
              limit,
              order: [["id", "DESC"]],
            })
          : await RoleMaster.findAndCountAll({
              where: { isDeleted: 0 },
              offset,
              limit,
              order: [["id", "DESC"]],
            });
        filterModel.filterRowsCount = roles.rows.length;
        roleDTO.data = roles.rows;
      }
      roleDTO.filterModel = filterModel;
      // Ensure dataResponse is only at the top level
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return roleDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in roleService : getRoleList API- ${
          (error as Error).message
        }`
      );
      roleDTO.data = [];
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      roleDTO.dataResponse.description = `Error Occured in roleService : getRoleList API- ${
        error.message as Error
      }`;
      return roleDTO;
    }
  }

  /**
   * Add or edit role
   * @param req RequestModel object containing the role details and its associated privileges
   * @returns RoleMasterModelDTO containing the role and its associated privileges
   */
  public async addEditRole(req: RequestModel): Promise<RoleMasterModelDTO> {
    const roleDTO: RoleMasterModelDTO = new RoleMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    // Local Variables Declaration
    const roleId = req.data.id,
      rolePrivilegesArray = req.data.rolePrivileges,
      t = await sequelize.transaction(); // Transaction started and variable initialized

    // Use default userId if not provided
    const userId =
      req.auth_token && req.auth_token.userId ? req.auth_token.userId : 1;

    try {
      // If not roleId CreateNew else UpdateExisting
      if (!roleId) {
        // Create a new role
        const newRole = await RoleMaster.create(
          {
            name: req.data.name,
            roleUniqueId: req.data.roleUniqueId,
            description: req.data.description,
            createdBy: userId,
          },
          { transaction: t }
        );

        /**
         * Create new role privileges mapping using the provided rolePrivilegesArray
         * @param rolePrivilegesArray array of privilege objects with id property
         * @returns array of newly created role privileges mapping
         */

        const newRolePrivilegesMapping = await RolePrivilegesMapping.bulkCreate(
          rolePrivilegesArray.map((privilege: any) => ({
            roleId: newRole.id,
            privilegeId: privilege.id,
            createdBy: userId,
            isDeleted: 0,
          })),
          { transaction: t }
        );

        // Fetch the new role with privileges
        const roleWithPrivileges = await RoleMaster.findOne({
          where: { id: newRole.id },
          include: [
            {
              model: PrivilegesMaster,
              as: "rolePrivileges",
              through: { attributes: [] },
              where: { isDeleted: 0 },
              required: false,
            },
          ],
        });
        roleDTO.data = newRole;
        roleDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      } else if (roleId > 0) {
        // Retrieve existing role
        const existingRole = await RoleMaster.findOne({
          where: {
            isDeleted: 0,
            id: roleId,
          },
        });

        if (!existingRole) {
          roleDTO.data = [];
          roleDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          return roleDTO;
        }

        // Destroy existing role privileges mapping
        await RolePrivilegesMapping.destroy({
          where: {
            isDeleted: 0,
            roleId: roleId,
          },
          transaction: t,
        });

        // UpdateRoleMaster
        const updatedRole = await existingRole.update(
          {
            name: req.data.name,
            roleUniqueId: req.data.roleUniqueId,
            description: req.data.description,
            updatedBy: userId,
            updatedOn: new Date(),
          },
          { transaction: t }
        );

        /**
        const newRolePrivilegesMapping = await RolePrivilegesMapping.bulkCreate(
         * Create new role privileges mapping using the provided rolePrivilegesArray
         * @param rolePrivilegesArray array of privilege objects with id property
         * @returns array of newly created role privileges mapping
         */
        const newRolePrivilegesMapping = await RolePrivilegesMapping.bulkCreate(
          rolePrivilegesArray.map((privilege: any) => ({
            roleId: roleId,
            privilegeId: privilege.id,
            createdBy: userId,
            isDeleted: 0,
          })),
          { transaction: t }
        );

        // Fetch the updated role with privileges
        const roleWithPrivileges = await RoleMaster.findOne({
          where: { id: updatedRole.id },
          include: [
            {
              model: PrivilegesMaster,
              as: "rolePrivileges",
              through: { attributes: [] },
              where: { isDeleted: 0 },
              required: false,
            },
          ],
        });

        roleDTO.data = updatedRole;
        roleDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      }

      //Commit the transaction
      await t.commit();
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return roleDTO;
    } catch (error: any) {
      // Rollback the transaction
      roleDTO.data = [];
      await t.rollback();
      logger.info(
        `Error Occured in roleService : addEditRole API- ${
          error.message as Error
        }`
      );
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      roleDTO.dataResponse.description = `Error Occured in roleService : addEditRole API- ${
        error.message as Error
      }`;
      return roleDTO;
    }
  }

  /**
   * Retrieves a specific role by id and its associated privileges
   * @param req RequestModel object containing the id of the role to be retrieved
   * @returns RoleMasterModelDTO containing the role and its associated privileges
   */
  public async getSpecificRole(req: RequestModel): Promise<RoleMasterModelDTO> {
    const roleDTO: RoleMasterModelDTO = new RoleMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );
    try {
      const specificRole: RoleMaster | null = await RoleMaster.findOne({
        where: { id: req?.data?.id },
        include: [
          {
            model: PrivilegesMaster,
            as: "rolePrivileges",
            where: { isDeleted: 0 },
            required: false,
            through: { attributes: [] },
          },
        ],
        order: [
          [{ model: PrivilegesMaster, as: "rolePrivileges" }, "id", "ASC"],
        ],
      });
      // Debug log for privileges
      if (specificRole) {
        console.log(
          "Fetched role with privileges:",
          JSON.stringify(specificRole.dataValues.rolePrivileges, null, 2)
        );
      }
      if (!specificRole) {
        roleDTO.data = [];
        roleDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return roleDTO;
      }

      // Return the role and its associated privileges
      // roleDTO.data = specificRole;
      roleDTO.data = specificRole.toJSON();
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return roleDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in roleService : getSpecificRole API- ${
          (error as Error).message
        }`
      );
      roleDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      roleDTO.dataResponse.description = `Error Occured in roleService : getSpecificRole API- ${
        error.message as Error
      }`;
      return roleDTO;
    }
  }
}
export default new RoleManagement();
