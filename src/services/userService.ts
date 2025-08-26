import logger from "../logger";
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
import { sequelize } from "../database/db";
import CommonUtils from "../utils/common";
import { TEmailOptions } from "../types/common";
import { eReturnCodes, eUNIQUE_MODULE_ID } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import { RoleMaster } from "../models/rolemodels/rolemaster";
import CommonRequestModel from "../models/common/commonRequestModel";
import {
  UserMasterModelDTO,
  UserMaster,
} from "../models/usermodels/userMaster";
import { UserModuleRoles } from "../models/usermodels/userModuleRoles";
import PrivilegesMaster from "../models/rolemodels/privilegesMaster";
import setupAssociations from "../models/associations";
import UserRoleMapping, {
  userRoleMappingDTO,
} from "../models/usermodels/userRole";
import DepartmentMaster from "../models/configModels/departmentMaster";
import DesignationMaster from "../models/configModels/designationMaster";
import UserUnitMapping from "../models/configModels/userUnitMapping";
import { Unit } from "../models/configModels/unit";
import RolePrivilegesMapping from "../models/rolemodels/rolePrivilegesMapping";
import { MenuHierarchy } from "../models/configModels/menuHierarchy";
setupAssociations();

class UserManagement {
  /**
   * @description Edit only the roleId of a user
   * @param {RequestModel} req - Request data containing id and roleId
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing the result of the update operation
   */
  public async editUserRoleId(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const id = req.data.id;
    const roleId = req.data.roleId;
    try {
      const existingUser = await UserMaster.findOne({
        where: { id: id, isDeleted: 0 },
      });
      if (!existingUser) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return userDTO;
      }
      const updatedUser = await existingUser.update({
        roleId: roleId,
        updatedBy: req.auth_token?.userId,
        updatedOn: new Date(),
      });
      userDTO.data = { ...updatedUser.toJSON() };
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : editUserRoleId API- ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }
  /**
   * @description Get users list
   * @param {RequestModel} req - Request data
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing list of users
   */
  public async getUsers(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    // Initialize filter model
    const filterModel: CommonRequestModel = { ...req.data };
    let offset: number | undefined = undefined;
    let limit: number | undefined = undefined;
    if (filterModel.pageSize && filterModel.pageSize > 0) {
      offset = (filterModel.currentPage - 1) * filterModel.pageSize;
      limit = filterModel.pageSize;
    }

    try {
      // Get total count of records
      filterModel.totalRows = await UserMaster.count();

      // Get records based on search text
      let queryOptions: any = {
        where: filterModel.searchText
          ? {
              fullName: {
                [Op.like]: filterModel.searchText + "%",
              },
              isDeleted: 0,
            }
          : { isDeleted: 0 },
        include: [
          {
            model: RoleMaster,
            as: "role",
            attributes: ["name"],
            required: false,
          },
        ],
      };
      if (typeof offset === "number" && typeof limit === "number") {
        queryOptions.offset = offset;
        queryOptions.limit = limit;
      }
      const users = await UserMaster.findAndCountAll(queryOptions);
      filterModel.filterRowsCount = users.rows.length;

      userDTO.data = users.rows.map((user: any) => ({
        ...user.toJSON(),
        roleName: user.role?.name || "",
      }));
      userDTO.filterModel = filterModel;
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : getUsers API- ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  /**
   * @description Add or edit user
   * @param {RequestModel} req - Request data
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing user data
   */
  public async addEditUser(
    req: RequestModel,
    authUrl: any
  ): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    console.log("test", req.data);
    

    const t = await sequelize.transaction();
    try {
      const id = req?.data?.userId;

      const existingUser = await UserMaster.findOne({
        where: { ssoId: id, isDeleted: 0 },
      });

      const department = await DepartmentMaster.findOne({
        where: { ssoId: req.data.department_id, isDeleted: 0 },
      });
      if (!department) throw new Error("Invalid department selected.");

      const designation = await DesignationMaster.findOne({
        where: { ssoId: req.data.designation_id, isDeleted: 0 },
      });
      if (!designation) throw new Error("Invalid designation selected.");

      let validUnits: any[] = [];
      if (req.data.userUnits && Array.isArray(req.data.userUnits)) {
        for (const unit of req.data.userUnits) {
          const unitRecord = await Unit.findOne({
            where: { ssoId: unit.unitId, isDeleted: 0 },
            transaction: t,
          });
          if (!unitRecord) {
            throw new Error(`Invalid unit selected (id: ${unit.id}).`);
          }
          validUnits.push(unitRecord);
        }
      }

      let user;

      if (!existingUser) {
        user = await UserMaster.create(
          {
            ssoId: req.data.userId,
            empCode: req.data.empCode,
            userType: req.data.userType,
            fullName: req.data.fullName,
            roleId: req.data.roleId,
            fcmToken: req.data.fcmToken,
            emailId: req.data.emailId,
            mobileNo: req.data.mobileNo,
            password: req.data.password,
            gender: req.data.gender,
            createdBy: req.auth_token.userId,
            designation_id: designation?.dataValues?.id,
            department_id: department?.dataValues?.id,
          },
          { transaction: t }
        );

        for (const unit of validUnits) {
          await UserUnitMapping.create(
            {
              userId: user?.id,
              unitId: unit?.dataValues?.id,
              createdBy: req.auth_token.userId,
            },
            { transaction: t }
          );
        }

        await t.commit();
        userDTO.data = user;
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userDTO.dataResponse.description = "User created successfully.";
      } else {
        await existingUser.update(
          {
            empCode: req.data.empCode,
            userType: req.data.userType,
            fullName: req.data.fullName,
            roleId: req.data.roleId,
            fcmToken: req.data.fcmToken,
            emailId: req.data.emailId,
            mobileNo: req.data.mobileNo,
            password: req.data.password,
            gender: req.data.gender,
            designation_id: designation?.dataValues?.id,
            department_id: department?.dataValues?.id,
            updatedBy: req.auth_token.userId,
            updatedOn: new Date(),
          },
          { transaction: t }
        );

        await UserUnitMapping.destroy({
          where: { userId: existingUser.id },
          transaction: t,
        });
        for (const unit of validUnits) {
          await UserUnitMapping.create(
            {
              userId: existingUser?.id,
              unitId: unit?.dataValues?.id,
              createdBy: req.auth_token.userId,
            },
            { transaction: t }
          );
        }

        await t.commit();
        userDTO.data = existingUser;
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userDTO.dataResponse.description = "User updated successfully.";
      }

      return userDTO;
    } catch (error: any) {
      await t.rollback();
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userDTO.dataResponse.description =
        error.message || "Database error in user.";
      return userDTO;
    }
  }

  /**
   * @description Get user details by id
   * @param {RequestModel} req - Request data
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing user details
   */
  public async getSpecificUserData(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    // If no id is present then take userId from token
    const id = req.data.id ? req.data.id : req.auth_token.userId;

    try {
      // Get details of a particular user with roles + privileges
      const specificUser = await UserMaster.findOne({
        where: { id, isDeleted: 0 },
        include: [
          {
            model: UserModuleRoles,
            as: "userModuleRoles",
          },
          {
            model: DepartmentMaster,
            as: "department",
          },
          {
            model: DesignationMaster,
            as: "designation",
          },
          {
            model: UserUnitMapping,
            as: "userUnits",
            include: [
              {
                model: Unit,
                as: "unit",
              },
            ],
          },
          {
            model: UserRoleMapping,
            as: "userRoles", // you may need to alias this in associations
            include: [
              {
                model: RoleMaster,
                as: "role",
                include: [
                  {
                    model: PrivilegesMaster,
                    as: "rolePrivileges",
                    through: { attributes: [] }, // omit junction fields
                    include: [
                      {
                        model: MenuHierarchy,
                        as: "menuprivileges", // gives privilege → menu
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });

      if (!specificUser) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return userDTO;
      }

      // Shape response if needed (optional)
      userDTO.data = {
        userDetails: specificUser.toJSON(),
      };

      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : getSpecificUserData API- ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  /**
   * @description Retrieves the roles of a user by user ID.
   * @param {number} id - The ID of the user whose roles are to be retrieved.
   * @returns {Promise<UserMasterModelDTO>} - A promise resolving to a UserMasterModelDTO containing user roles data.
   */
  public async getUserRoles(id: number): Promise<UserMasterModelDTO> {
    // Initialize UserMasterModelDTO with a success response
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      // Fetch user roles by user ID with associated roles

      const userRoles = await UserMaster.findByPk(id, {
        include: [
          {
            model: RoleMaster,
            as: "roles",
            through: {
              attributes: [], // Exclude attributes from the join table
            },
          },
        ],
        order: [[{ model: RoleMaster, as: "roles" }, "id", "ASC"]], // Order roles by ID in ascending order
      });

      if (!userRoles) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return userDTO;
      }

      userDTO.data = userRoles;
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : getUserRoles API- ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  /**
   * @description Edits user details based on the provided request data.
   * @param {RequestModel} req - Request data containing user details to be updated.
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing the result of the update operation.
   */
  public async editUserDetails(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      // Find existing user and user details records
      const existingUser = await UserMaster.findOne({
        where: { isDeleted: 0, id: req.data.id },
      });

      if (!existingUser) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return userDTO;
      }

      // Update existing user information
      const updateExistingUser = await existingUser.update({
        userName: req.data.userName,
        displayName: req.data.displayName,
        emailId: req.data.emailId,
        mobileNumber: req.data.mobileNumber,
        updatedOn: new Date(),
        updatedBy: req.auth_token.userId, //AdminId who is updating the user
      });

      userDTO.data = { updateExistingUser };
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : editUserDetails API- ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  /**
   * @description Deletes a user based on the provided request data.
   * @param {RequestModel} req - Request data containing user details to be deleted.
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing the result of the deletion operation.
   */
  public async deleteUser(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      const existingUser = await UserMaster.findOne({
        where: { isDeleted: 0, ssoId: req.data.userId },
      });

      if (!existingUser) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        userDTO.dataResponse.description = "User not found for delete.";
        return userDTO;
      }

      await existingUser.update({
        isDeleted: 1,
        deletedOn: new Date(),
        deletedBy: req.auth_token.userId,
      });

      const userUnits = await UserUnitMapping.findAll({
        where: { userId: existingUser.id, isDeleted: 0 },
      });

      if (userUnits && userUnits.length > 0) {
        for (const unit of userUnits) {
          await unit.update({
            isDeleted: 1,
            deletedOn: new Date(),
            deletedBy: req.auth_token.userId,
          });
        }
      }

      userDTO.data = "User and related unit mappings are deleted successfully";
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : deleteUser API - ${
          (error as Error).message
        }`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userDTO.dataResponse.description =
        error.message || "Database error in delete user.";
      return userDTO;
    }
  }

  /**
   * @description Sign in a user
   * @param {RequestModel} req - Request data containing emailId and password
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing a newly created token
   */
  public async signIn(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const { email, token } = req.data;
    let userToken, decoded;
    try {
      userToken = token.split(" ")[1];
      decoded = jwt.verify(userToken, process.env.JWT_SECRET_KEY);
    } catch (e) {
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_UNAUTHORIZED
      );
      userDTO.dataResponse.description = "Invalid JWT token";
      return userDTO;
    }

    const { emailId, id } = decoded;

    try {
      const specificUser: UserMaster | null = await UserMaster.findOne({
        where: {
          emailId: req.data.emailId,
          ssoId: id,
          isDeleted: 0,
        },
      });
      if (!specificUser) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return userDTO;
      }
      console.log("specificUser", specificUser);

      if (specificUser.roleId == 0) {
        userDTO.data = [];
        userDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_UNAUTHORIZED
        );
        userDTO.dataResponse.description =
          "Please assign a role to the user.Please contact your administrator.";
        return userDTO;
      }

      const payload = decoded;
      const updatedPayload = {
        ...payload,
        id: specificUser.id,
      };

      const newToken = jwt.sign(updatedPayload, process.env.JWT_SECRET_KEY);

      userDTO.data = { token: newToken };
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : signIn API- ${(error as Error).message}`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  /**
   * @description Sign up a new user
   * @param {RequestModel} req - Request data
   * @returns {Promise<UserMasterModelDTO>} - UserMasterModelDTO containing a newly created user
   */
  public async signUp(req: RequestModel): Promise<UserMasterModelDTO> {
    const userDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      // Create a new user
      const newUser: UserMaster | null = await UserMaster.create({
        fullName: req.data.fullName,
        roleId: req.data.roleId,
        emailId: req.data.emailId,
        mobileNumber: req.data.mobileNumber,
        password: req.data.password,
      });
      await UserModuleRoles.create({
        userId: newUser.id,
        roleId: req.data.roleId,
      });

      // Send a welcome email to the user
      const emailPurpose: TEmailOptions = {
        receiverEmail: req.data.emailId,
        password: req.data.password,
        emailPurpose: "SignUp",
      };

      CommonUtils.initializeEmail(emailPurpose);

      userDTO.data = { newUser };
      return userDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : signUp API- ${(error as Error).message}`
      );
      userDTO.data = [];
      userDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return userDTO;
    }
  }

  public async getAccessedUserList(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      const filterModel: CommonRequestModel = { ...req.data };
      filterModel.currentPage = filterModel.currentPage || 1;
      filterModel.pageSize = filterModel.pageSize || 10;

      let queryOptions: any = {};
      if (filterModel.pageSize !== -1) {
        queryOptions.offset =
          (filterModel.currentPage - 1) * filterModel.pageSize;
        queryOptions.limit = filterModel.pageSize;
      }

      const mappingWhere: any = { isDeleted: 0 };
      let userWhere: any = { isDeleted: 0 };

      if (filterModel.searchText) {
        userWhere[Op.or] = [
          { fullName: { [Op.like]: `%${filterModel.searchText}%` } },
          { emailId: { [Op.like]: `%${filterModel.searchText}%` } },
          { mobileNo: { [Op.like]: `%${filterModel.searchText}%` } },
        ];
      }

      // Count only if pagination is used
      if (filterModel.pageSize !== -1) {
        filterModel.totalRows = await UserRoleMapping.count({
          where: mappingWhere,
          include: [
            {
              model: UserMaster,
              as: "user",
              where: userWhere,
              required: true,
            },
          ],
        });
      } else {
        filterModel.totalRows = 0; // or skip counting
      }

      const accessedUsers = await UserRoleMapping.findAll({
        where: mappingWhere,
        include: [
          {
            model: UserMaster,
            as: "user",
            where: userWhere,
            attributes: [
              "id" as "userId",
              "fullName",
              "emailId",
              "mobileNo",
              "userType",
              "isMaster",
              "designation_id",
              "department_id",
            ],
            include: [
              {
                model: DepartmentMaster,
                as: "department",
                attributes: ["name"],
                required: false,
              },
              {
                model: DesignationMaster,
                as: "designation",
                attributes: ["name"],
                required: false,
              },
            ],
            required: true,
          },
          {
            model: RoleMaster,
            as: "role",
            attributes: ["id", "name"],
            where: { isDeleted: 0 },
            required: true,
          },
        ],
        ...queryOptions, // only has offset/limit if not -1
      });

      userMasterDTO.data = accessedUsers.map((mapping: any) => ({
        id: mapping.dataValues?.id,
        userId: mapping.user.id,
        userType: mapping.user.userType,
        fullName: mapping.user.fullName,
        emailId: mapping.user.emailId,
        mobileNo: Number(mapping.user.mobileNo),
        isMaster: mapping.user.isMaster,
        departmentName: mapping.user.department?.name ?? "",
        designationName: mapping.user.designation?.name ?? "",
        roleId: mapping.role.id,
        roleName: mapping.role.name,
      }));

      filterModel.filterRowsCount = accessedUsers.length;
      userMasterDTO.filterModel = filterModel;

      return userMasterDTO;
    } catch (error: any) {
      logger.error(`Error in getAccessedUserList: ${error.message}`);
      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Exception occurred in getAccessedUserList: ${error.message}`;
      return userMasterDTO;
    }
  }

  public async addEditUserRoleAccess(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const roleAccessId = req?.data?.id;

    try {
      if (!roleAccessId) {
        // ✅ Check for duplicate userId (not deleted)
        const existing = await UserRoleMapping.findOne({
          where: { userId: req.data?.userId, isDeleted: 0 },
        });

        if (existing) {
          userMasterDTO.dataResponse.returnCode = eReturnCodes.R_DUPLICATE_DATA;
          userMasterDTO.dataResponse.description =
            "Selected user already have an active role.";
          userMasterDTO.data = [];
          return userMasterDTO;
        }

        // Create new record
        const newRoleAccess = await UserRoleMapping.create({
          userId: req.data?.userId,
          roleId: req.data?.roleId,
          createdBy: req.auth_token.userId,
        });

        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userMasterDTO.data = newRoleAccess;
      } else if (roleAccessId > 0) {
        const existingRoleAccess = await UserRoleMapping.findOne({
          where: { isDeleted: 0, id: roleAccessId },
        });

        if (!existingRoleAccess) {
          userMasterDTO.data = [];
          return userMasterDTO;
        }

        const updatedRoleAccess = await existingRoleAccess.update({
          userId: req.data.userId,
          roleId: req.data.roleId,
          updatedBy: req.auth_token.userId,
          updatedOn: new Date(),
        });

        userMasterDTO.data = updatedRoleAccess;
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      }

      return userMasterDTO;
    } catch (error: any) {
      console.info(
        `Error in userManagement Service : addEditUserRoleAccess - ${
          error as Error
        }`
      );
      userMasterDTO.data = [];
      return userMasterDTO;
    }
  }

  public async getModuleAccessedList(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      const filterModel: CommonRequestModel = { ...req.data };
      filterModel.currentPage = filterModel.currentPage || 1;
      filterModel.pageSize = filterModel.pageSize || 10;

      let queryOptions: any = {};
      if (filterModel.pageSize !== -1) {
        queryOptions.offset =
          (filterModel.currentPage - 1) * filterModel.pageSize;
        queryOptions.limit = filterModel.pageSize;
      }

      const mappingWhere: any = { isDeleted: 0 };
      let userWhere: any = { isDeleted: 0 };

      if (filterModel.searchText) {
        userWhere[Op.or] = [
          { fullName: { [Op.like]: `%${filterModel.searchText}%` } },
          { emailId: { [Op.like]: `%${filterModel.searchText}%` } },
          { mobileNo: { [Op.like]: `%${filterModel.searchText}%` } },
        ];
      }

      // Count only if pagination is used
      if (filterModel.pageSize !== -1) {
        filterModel.totalRows = await UserModuleRoles.count({
          where: mappingWhere,
          include: [
            {
              model: UserMaster,
              as: "user",
              where: userWhere,
              required: true,
            },
          ],
        });
      } else {
        filterModel.totalRows = 0; // or skip counting
      }

      const accessedUsers = await UserModuleRoles.findAll({
        where: mappingWhere,
        include: [
          {
            model: UserMaster,
            as: "user",
            where: userWhere,
            attributes: [
              "id" as "userId",
              "fullName",
              "emailId",
              "mobileNo",
              "userType",
              "isMaster",
              "designation_id",
              "department_id",
            ],
            include: [
              {
                model: DepartmentMaster,
                as: "department",
                attributes: ["name"],
                required: false,
              },
              {
                model: DesignationMaster,
                as: "designation",
                attributes: ["name"],
                required: false,
              },
            ],
            required: true,
          },
        ],
        ...queryOptions, // only has offset/limit if not -1
      });

      userMasterDTO.data = accessedUsers.map((mapping: any) => ({
        id: mapping.dataValues?.id,
        userId: mapping.user.id,
        userType: mapping.user.userType,
        fullName: mapping.user.fullName,
        emailId: mapping.user.emailId,
        mobileNo: Number(mapping.user.mobileNo),
        isMaster: mapping.user.isMaster,
        departmentName: mapping.user.department?.name ?? "",
        designationName: mapping.user.designation?.name ?? "",
        moduleId: mapping.dataValues?.moduleId,
        moduleName:
          mapping.dataValues?.moduleId === eUNIQUE_MODULE_ID.GATE_MANAGEMENT
            ? "Gate Management"
            : mapping.dataValues?.moduleId ===
              eUNIQUE_MODULE_ID.SUPPLIER_MANAGEMENT
            ? "Supplier Management"
            : mapping.dataValues?.moduleId ===
              eUNIQUE_MODULE_ID.IT_TICKET_MANAGEMENT
            ? "IT Ticket Management"
            : "",
      }));
      filterModel.filterRowsCount = accessedUsers.length;
      userMasterDTO.filterModel = filterModel;

      return userMasterDTO;
    } catch (error: any) {
      logger.error(`Error in getModuleAccessedList: ${error.message}`);
      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Exception occurred in getModuleAccessedList: ${error.message}`;
      return userMasterDTO;
    }
  }

  public async addEditUserModuleAccess(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const moduleAccessId = req?.data?.id;

    try {
      if (!moduleAccessId) {
        // ✅ Check for duplicate userId (not deleted)
        const existing = await UserModuleRoles.findOne({
          where: {
            userId: req.data?.userId,
            moduleId: req?.data?.moduleId,
            isDeleted: 0,
          },
        });

        if (existing) {
          userMasterDTO.dataResponse.returnCode = eReturnCodes.R_DUPLICATE_DATA;
          userMasterDTO.dataResponse.description =
            "This user already have access to selected module.";
          userMasterDTO.data = [];
          return userMasterDTO;
        }

        // Create new record
        const newRoleAccess = await UserModuleRoles.create({
          userId: req.data?.userId,
          moduleId: req.data?.moduleId,
          createdBy: req.auth_token.userId,
        });

        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userMasterDTO.data = newRoleAccess;
      } else if (moduleAccessId > 0) {
        const existingModuleAccess = await UserModuleRoles.findOne({
          where: { isDeleted: 0, id: moduleAccessId },
        });

        if (!existingModuleAccess) {
          userMasterDTO.data = [];
          return userMasterDTO;
        }

        const updatedModuleAccess = await existingModuleAccess.update({
          userId: req.data.userId,
          moduleId: req.data.moduleId,
          updatedBy: req.auth_token.userId,
          updatedOn: new Date(),
        });

        userMasterDTO.data = updatedModuleAccess;
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      }
      return userMasterDTO;
    } catch (error: any) {
      console.info(
        `Error in userManagement Service : addEditUserModuleAccess - ${
          error as Error
        }`
      );
      userMasterDTO.data = [];
      return userMasterDTO;
    }
  }
}

export default new UserManagement();
