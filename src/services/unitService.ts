import { Op } from "sequelize";
import { eReturnCodes } from "../enums/commonEnums";
import CommonRequestModel from "../models/common/commonRequestModel";
import RequestModel from "../models/common/requestModel";
import { Unit, UnitMasterModelDTO } from "../models/configModels/unit";
import CommonUtils from "../utils/common";
import logger from "../logger";
import { sequelize } from "../database/db";

class UnitManagement {
  /**
   * Get unit list
   * @param req RequestModel object containing filter, pagination, and search details
   * @returns UnitMasterModelDTO containing the list of units and filter metadata
   */
  public async getUnitList(req: RequestModel): Promise<UnitMasterModelDTO> {
    const unitDTO: UnitMasterModelDTO = new UnitMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const filterModel: CommonRequestModel = { ...req.data };
    filterModel.currentPage = filterModel.currentPage || 1;
    filterModel.pageSize = filterModel.pageSize || 10;
    const offset = (filterModel.currentPage - 1) * filterModel.pageSize;
    const limit = filterModel.pageSize;
    try {
      filterModel.totalRows = await Unit.count({ where: { isDeleted: 0 } });

      if (filterModel.pageSize == -1) {
        const list = await Unit.findAll({
          where: { isDeleted: 0 },
          order: [["id", "DESC"]],
        });
        unitDTO.data = list;
        unitDTO.filterModel = filterModel;
      } else {
        const units = filterModel.searchText
          ? await Unit.findAndCountAll({
              where: {
                [Op.or]: [
                  { name: { [Op.like]: `%${filterModel.searchText}%` } },
                  { description: { [Op.like]: `%${filterModel.searchText}%` } },
                  { code: { [Op.like]: `%${filterModel.searchText}%` } },
                ],
                isDeleted: 0,
              },
              offset,
              limit,
              order: [["id", "DESC"]],
            })
          : await Unit.findAndCountAll({
              where: { isDeleted: 0 },
              offset,
              limit,
              order: [["id", "DESC"]],
            });
        unitDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        filterModel.filterRowsCount = units.rows.length;
        unitDTO.data = units.rows;
        unitDTO.filterModel = filterModel;
      }
      return unitDTO;
    } catch (error: any) {
      logger.info(
        `Error in unitService : getUnitList - ${(error as Error).message}`
      );
      unitDTO.data = [];
      return unitDTO;
    }
  }
  /**
   * Add or edit a unit
   * @param req RequestModel object containing unit details and authentication info
   * @returns UnitMasterModelDTO containing the created or updated unit and response metadata
   */
  //change this service after confirmation admin
  public async addEditUnit(req: RequestModel): Promise<UnitMasterModelDTO> {
    const unitDTO: UnitMasterModelDTO = new UnitMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const unitId = req?.data?.id; // SSO ID from request
    const t = await sequelize.transaction();
    console.log("unit id", unitId);
    try {
      let unit;

      // 🔎 Find existing unit by SSO ID
      const existingUnit = await Unit.findOne({
        where: { isDeleted: 0, ssoId: unitId },
        transaction: t,
      });

      if (!existingUnit) {
        // ✅ Create new unit
        unit = await Unit.create(
          {
            ssoId: req.data.id,
            name: req.data.name,
            description: req.data.description,
            code: req.data.code,
            companyCode: req.data.companyCode,
            createdBy: req.auth_token.userId,
          },
          { transaction: t }
        );
      } else {
        // ✅ Update existing unit
        unit = await existingUnit.update(
          {
            ssoId: req.data.id, // keep SSO mapping updated
            name: req.data.name,
            description: req.data.description,
            code: req.data.code,
            companyCode: req.data.companyCode,
            updatedBy: req.auth_token.userId,
            updatedOn: new Date(),
          },
          { transaction: t }
        );
      }

      await t.commit();

      unitDTO.data = unit;
      unitDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return unitDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(`Error in unitService : addEditUnit - ${error.message}`);
      unitDTO.data = [];
      unitDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      unitDTO.dataResponse.description = `Error Occurred in unitService : addEditUnit API - ${error.message}`;
      return unitDTO;
    }
  }

  /**
   * Get specific unit
   * @param req RequestModel object containing unit id
   * @returns UnitMasterModelDTO containing the unit details and response metadata
   */
  public async getSpecificUnit(req: RequestModel): Promise<UnitMasterModelDTO> {
    const unitDTO = new UnitMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const unit = await Unit.findOne({
        where: { isDeleted: 0, id: req.data.id },
      });
      if (unit) {
        unitDTO.data = unit; // Always return as object
        unitDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        unitDTO.description = "Success";
      } else {
        unitDTO.data = [];
        unitDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        unitDTO.description = "Unit not found";
      }
      return unitDTO;
    } catch (error: any) {
      logger.info(
        `Error in unitService : getSpecificUnit - ${(error as Error).message}`
      );
      unitDTO.data = [];
      unitDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      unitDTO.dataResponse.description = `Error Occured in unitService : getSpecificUnit API- ${
        error.message as Error
      }`;
      unitDTO.description = "Database error";
      return unitDTO;
    }
  }

  /**
   * Delete a unit
   * @param req RequestModel object containing unit id and authentication info
   * @returns UnitMasterModelDTO containing the deleted unit and response metadata
   */
  //change this service after confirmation admin
  public async deleteUnit(req: RequestModel): Promise<UnitMasterModelDTO> {
    const unitDTO = new UnitMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const unitId = req?.data?.id;
    const t = await sequelize.transaction();
    try {
      const unit = await Unit.findOne({
        where: { isDeleted: 0, ssoId: unitId },
      });
      if (!unit) {
        unitDTO.data = [];
        unitDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        await t.rollback();
        return unitDTO;
      }
      await unit.update(
        {
          isDeleted: 1,
          deletedBy: req.auth_token.userId,
          deletedOn: new Date(),
        },
        { transaction: t }
      );
      await t.commit();
      unitDTO.data = unit;
      unitDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return unitDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error in unitService : deleteUnit - ${(error as Error).message}`
      );
      unitDTO.data = [];
      unitDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      unitDTO.dataResponse.description = `Error Occured in unitService : deleteUnit API- ${
        error.message as Error
      }`;

      return unitDTO;
    }
  }
}

export default new UnitManagement();
