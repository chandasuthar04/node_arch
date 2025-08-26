import RequestModel from "../models/common/requestModel";
import CommonRequestModel from "../models/common/commonRequestModel";
import CommonUtils from "../utils/common";
import { eReturnCodes } from "../enums/commonEnums";
import { Op } from "sequelize";
import logger from "../logger";
import { sequelize } from "../database/db";
import {
  UserMaster,
  UserMasterModelDTO,
} from "../models/usermodels/userMaster";
import UserUnitMapping from "../models/configModels/userUnitMapping";
import { Unit } from "../models/configModels/unit";
import EncryptUtils from "../utils/encrypt";
import { TEmailOptions } from "../types/common";
const CryptoJS = require("crypto-js");
import xlsx from "xlsx";
import DepartmentMaster from "../models/configModels/departmentMaster";
import DesignationMaster from "../models/configModels/designationMaster";

class EmployeeService {
  /**
   * Retrieves all Host Employees with optional pagination and search.
   * Filters based on the 'hostemployee' role from RoleMaster.
   *
   * @param req - RequestModel containing pagination and search info
   * @returns UserMasterModelDTO with list of host employees and filter model metadata
   */
  public async getAllHostEmployees(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      // Pagination setup
      const filterModel: CommonRequestModel = { ...req.data };
      filterModel.currentPage = filterModel.currentPage || 1;
      filterModel.pageSize = filterModel.pageSize || 10;
      let offset: number | undefined = undefined;
      let limit: number | undefined = undefined;
      if (filterModel.pageSize !== -1) {
        offset = (filterModel.currentPage - 1) * filterModel.pageSize;
        limit = filterModel.pageSize;
      }

      // Base where clause
      const baseWhere: any = { isDeleted: 0 };

      // Count total entries for pagination
      filterModel.totalRows = await UserMaster.count({ where: baseWhere });

      let whereClause = { ...baseWhere };

      // Add search filters
      if (filterModel.searchText) {
        whereClause = {
          ...baseWhere,
          [Op.or]: [
            { fullName: { [Op.like]: `%${filterModel.searchText}%` } },
            { emailId: { [Op.like]: `%${filterModel.searchText}%` } },
            { mobileNo: { [Op.like]: `%${filterModel.searchText}%` } },
            { department_id: { [Op.like]: `%${filterModel.searchText}%` } },
            //{ unit: { [Op.like]: `%${filterModel.searchText}%` } },
          ],
        };
      }

      // Fetch paginated results

      const hostEmployees = await UserMaster.findAndCountAll({
        where: whereClause,
        attributes: [
          "id",
          "userType",
          "fullName",
          "emailId",
          "mobileNo",
          "isMaster",
          "designation_id",
          "department_id",
        ],
        include: [
          {
            model: DepartmentMaster,
            as: "department",
            attributes: ["name"], // department name
            required: false,
          },
          {
            model: DesignationMaster,
            as: "designation",
            attributes: ["name"], // department name
            required: false,
          },
          {
            model: UserUnitMapping,
            as: "userUnits",
            attributes: ["unit_id"],
            include: [
              {
                model: Unit,
                as: "unit",
                attributes: ["name"], // 👈 fetch unit name
                required: false,
              },
            ],
          },
        ],
        ...(offset !== undefined ? { offset } : {}),
        ...(limit !== undefined ? { limit } : {}),
      });
      userMasterDTO.data = hostEmployees.rows.map((user: any) => ({
        id: user.id,
        userType: user.userType,
        fullName: user.fullName,
        name: user.fullName,
        emailId: user.emailId,
        mobileNo: Number(user.mobileNo),
        isMaster: user.isMaster,
        departmentName: user.department.name ?? "",
        designationName: user.designation.name ?? "",
        units: user.userUnits?.map((u: any) => u.unit?.name) ?? [],
      }));

      filterModel.filterRowsCount = hostEmployees.rows.length;
      userMasterDTO.filterModel = filterModel;
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return userMasterDTO;
    } catch (error: any) {
      logger.error(
        `Error in hostEmployeeService.getAllHostEmployees: ${error.message}`
      );

      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Exception occurred in getAllHostEmployees: ${error.message}`;

      return userMasterDTO;
    }
  }

  public async addEditHostEmployee(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const hostEmployeeId = req.data.id;
    const t = await sequelize.transaction(); // 🔄 Transaction Start
    try {
      if (!hostEmployeeId) {
        // 🔐 Audit + Notification
        const password = CommonUtils.generateRandomPasswordForNewHost(10);
        const secretKey = process.env.PASSWORD_SECRET_KEY || "MySecretKey123!";
        const encryptedPassword = CommonUtils.encrypt(password || "");

        const newUser = await UserMaster.create(
          {
            empCode: req.data.empCode,
            fullName: req.data.fullName,
            emailId: req.data.emailId,
            mobileNo: req.data.mobileNo,
            password: encryptedPassword,
            gender: req.data.gender,
            createdBy: req.auth_token.userId,
            designation_id: req.data.designation,
            department_id: req.data.department,
          },
          { transaction: t }
        );

        if (Array.isArray(req.data.unit) && req.data.unit.length > 0) {
          const unitMappings = req.data.unit.map((unitId: number) => ({
            userId: newUser.id,
            unitId: unitId,
            createdBy: req.auth_token.userId,
          }));
          await UserUnitMapping.bulkCreate(unitMappings, { transaction: t });
        }

        const emailPurposeForMeetingSceduling: TEmailOptions = {
          tempPass: password,
          receiverEmail: req.data.emailId,
          emailPurpose: "accountNewPassword",
        };

        CommonUtils.initializeEmail(emailPurposeForMeetingSceduling);

        await t.commit(); // ✅ Commit

        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userMasterDTO.dataResponse.description =
          "Host employee created successfully";
      } else if (hostEmployeeId > 0) {
        // 🔁 Update
        const existingUser = await UserMaster.findOne({
          where: { id: hostEmployeeId, isDeleted: 0 },
        });

        if (!existingUser) {
          userMasterDTO.data = [];
          userMasterDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          userMasterDTO.dataResponse.description = "User not found for update.";
          return userMasterDTO;
        }

        await existingUser.update(
          {
            empCode: req.data.empCode,
            fullName: req.data.fullName,
            emailId: req.data.emailId,
            mobileNo: req.data.mobileNo,
            password: req.data.password,
            gender: req.data.gender,
            designation_id: req.data.designation,
            updatedBy: req.auth_token.userId,
            department_id: req.data.department,
            updatedOn: new Date(),
          },
          { transaction: t }
        );

        if (Array.isArray(req.data.unit)) {
          await UserUnitMapping.destroy({
            where: { userId: hostEmployeeId },
            transaction: t,
          });
          if (req.data.unit.length > 0) {
            const newMappings = req.data.unit.map((unit: number) => ({
              userId: hostEmployeeId,
              unitId: unit,
              createdBy: req.auth_token.userId,
            }));
            await UserUnitMapping.bulkCreate(newMappings, { transaction: t });
          }
        }

        await t.commit(); // ✅ Commit

        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        userMasterDTO.dataResponse.description =
          "Host employee updated successfully";
      }

      return userMasterDTO;
    } catch (error: any) {
      await t.rollback(); // ❌ Rollback
      logger.info(
        `Error in hostEmployee : addEditHostEmployee - ${error.message}`
      );
      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Error Occured in hostEmployeeService : addEditHostEmployee API - ${error.message}`;
      return userMasterDTO;
    }
  }

  public async deleteHostEmployee(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const hostEmployeeId = req.data.id;
    const t = await sequelize.transaction();
    try {
      const existingUser = await UserMaster.findOne({
        where: { isDeleted: 0, id: req.data.id },
      });
      // const existingUserDetails = await UserDetails.findOne({
      //   where: { isDeleted: 0, userId: req.data.id },
      // });
      const exitsinguserUnitMapping = await UserUnitMapping.destroy({
        where: { isDeleted: 0, userId: req.data.id },
      });

      if (!existingUser) {
        userMasterDTO.data = [];
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        userMasterDTO.dataResponse.description = "User not found for delete.";
        return userMasterDTO;
      }

      await existingUser.update({
        isDeleted: 1,
        deletedOn: new Date(),
        deletedBy: req.auth_token.userId, //AdminId who is deleting the user
      });

      // await existingUserDetails.update({
      //   isDeleted: 1,
      //   deletedOn: new Date(),
      //   deletedBy: req.auth_token.userId, //AdminId who is deleting the user
      // });

      userMasterDTO.data = "User Is Deleted Successfully";
      return userMasterDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in UserService : deleteUser API- ${
          (error as Error).message
        }`
      );
      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description =
        error.message || "Database error in delete user.";
      return userMasterDTO;
    }
  }

  /**
   * Fetches a specific host employee by ID, including their role and associated units.
   *
   * @param req - RequestModel containing the host employee ID in `req.data.id`
   * @returns UserMasterModelDTO with employee data and response status
   */
  public async getSpecificHostEmployee(
    req: RequestModel
  ): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      const { id } = req.data || {}; // 👈 Defensive destructuring

      if (!id) {
        userMasterDTO.data = [];
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        userMasterDTO.dataResponse.description =
          "ID is missing in request data.";
        return userMasterDTO;
      }

      // ✅ Fetch the host employee with their associated role and units
      const hostEmployee = await UserMaster.findOne({
        where: {
          isDeleted: 0,
          id: id,
        },
        include: [
          {
            model: Unit,
            as: "userunits",
            attributes: ["id", "name", "description", "code"],
            through: { attributes: [] },
            required: false,
          },
        ],
      });

      if (hostEmployee) {
        userMasterDTO.data = hostEmployee;
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      } else {
        userMasterDTO.data = [];
        userMasterDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        userMasterDTO.dataResponse.description = "Host employee not found.";
      }

      return userMasterDTO;
    } catch (error: any) {
      logger.error(
        `Error in hostEmployeeService.getSpecificHostEmployee: ${error.message}`
      );

      userMasterDTO.data = [];
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Exception occurred while fetching host employee: ${error.message}`;

      return userMasterDTO;
    }
  }

  // ==========================
  // 📤 Upload Host Employee Excel
  // ==========================
  // This method processes an uploaded Excel file, extracts host employee data,
  // creates user entries, maps them to roles, departments, and units,
  // and sends out credentials via email.
  //use to upload through excel
  public async UploadHostEmployeeExcel(req: any): Promise<UserMasterModelDTO> {
    const userMasterDTO: UserMasterModelDTO = new UserMasterModelDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const file = req.file; // Excel file from multer middleware

    if (!file) {
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_NOT_FOUND
      );
      userMasterDTO.dataResponse.description = "No Excel file uploaded.";
      return userMasterDTO;
    }

    try {
      // ✅ Read from buffer
      const workbook = xlsx.read(file.buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData: any[] = xlsx.utils.sheet_to_json(worksheet);
      const t = await sequelize.transaction();
      try {
        const createdBy = req.auth_token?.userId || 0;

        for (const entry of jsonData) {
          const EmpCode = entry["Employee Code"];
          const fullName = entry["Name"];
          const emailId = entry["Email"];
          const mobileNo = entry["Mobile Number"];
          const gender = entry["Gender"];
          const departmentName = entry["Department"];
          const designationName = entry["Designation"];
          const unitName = entry["Unit"];
          const units = unitName
            .split(",") // Split by comma
            .map((u: string) => u.trim()) // Trim whitespace from each unit
            .filter((u: string) => u); // Remove empty strings if any

          // // === Validate required fields ===
          if (!fullName || !emailId || !mobileNo) {
            throw new Error("Missing required host employee fields");
          }
          const password = CommonUtils.generateRandomPasswordForNewHost(10);
          const secretKey =
            process.env.PASSWORD_SECRET_KEY || "MySecretKey123!"; // should be from env
          const encryptedPassword = CommonUtils.encrypt(password || "");

          const departmentId = await DepartmentMaster.findOne({
            where: {
              name: departmentName,
            },
            attributes: ["id"],
          });
          const designationId = await DesignationMaster.findOne({
            where: {
              name: designationName,
            },
            attributes: ["id"],
          });

          const newUser = await UserMaster.create({
            empCode: EmpCode,
            fullName: fullName,
            emailId: emailId,
            mobileNo: mobileNo,
            gender: gender,
            password: encryptedPassword,
            createdBy: req.body.auth_token.userId,
            designation_id: designationId?.dataValues.id,
            department_id: departmentId?.dataValues.id,
          });

          const unitArray = await Promise.all(
            units.map(async (unit: string) => {
              const unitData = await Unit.findOne({
                where: { name: unit },
              });

              if (!unitData) throw new Error(`Unit "${unit}" not found`);

              return unitData.id; // or return full unitData if needed
            })
          );
          // // Step 3: Create user-unit mappings
          if (Array.isArray(unitArray) && unitArray.length > 0) {
            const unitMappings = unitArray.map((unit: { id: number }) => ({
              userId: newUser.dataValues.id,
              unitId: unit,
              createdBy: req.body.auth_token.userId,
            }));
            await UserUnitMapping.bulkCreate(unitMappings);
          }

          const emailPurposeForMeetingSceduling: TEmailOptions = {
            tempPass: password,
            receiverEmail: emailId,
            emailPurpose: "accountNewPassword",
          };

          // CommonUtils.initializeEmail(emailPurposeForMeetingSceduling);
        }

        await t.commit();

        userMasterDTO.dataResponse.description =
          "Host Employees imported and created successfully.";
      } catch (err) {
        await t.rollback();
        throw err;
      }
    } catch (error: any) {
      logger.info(
        `Error in hostEmployee : UploadHostEmployeeExcel - ${error.message}`
      );
      userMasterDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      userMasterDTO.dataResponse.description = `Error: ${error.message}`;
    }

    return userMasterDTO;
  }
}

export default new EmployeeService();
