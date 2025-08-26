import { Op } from "sequelize";
import logger from "../logger";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import CommonRequestModel from "../models/common/commonRequestModel";
import {
  UserUnitMapping,
  userUnitMappingDTO,
} from "../models/usermodels/userUnitMapping";

class UserUnitMappingService {
  public async getUserUnitMappingList(
    req: RequestModel,
    authUrl: any
  ): Promise<userUnitMappingDTO> {
    const UserUnitMappingDTO: userUnitMappingDTO = new userUnitMappingDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const filterModel: CommonRequestModel = { ...req.data };
    filterModel.currentPage = Math.max(1, filterModel.currentPage || 1);
    const offset = (filterModel.currentPage - 1) * filterModel.pageSize;
    const limit = filterModel.pageSize;
    try {
      filterModel.totalRows = await UserUnitMapping.count({
        where: { isDeleted: 0 },
      });
      const mappings = await UserUnitMapping.findAndCountAll({
        where: { isDeleted: 0 },
        offset,
        limit,
        order: [["id", "DESC"]],
      });
      filterModel.filterRowsCount = mappings.rows.length;
      UserUnitMappingDTO.filterModel = filterModel;
      UserUnitMappingDTO.data = mappings;
      return UserUnitMappingDTO;
    } catch (error: any) {
      logger.info(
        `Error in getUserUnitMappingList: ${(error as Error).message}`
      );
      UserUnitMappingDTO.data = [];
      UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return UserUnitMappingDTO;
    }
  }

  public async addEditUserUnitMapping(
    req: RequestModel,
    authUrl: any
  ): Promise<userUnitMappingDTO> {
    const UserUnitMappingDTO: userUnitMappingDTO = new userUnitMappingDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const t = await sequelize.transaction();
    try {
      const mappingId = req.data.id;
      if (!mappingId) {
        // Create new mapping
        await UserUnitMapping.create(
          {
            userId: req.data.userId,
            unitId: req.data.unitId,
            createdBy: req.auth_token.userId,
          },
          { transaction: t }
        );
      } else {
        // Update existing mapping
        const mapping = await UserUnitMapping.findOne({
          where: { id: mappingId, isDeleted: 0 },
        });
        if (!mapping) {
          UserUnitMappingDTO.data = [];
          UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          return UserUnitMappingDTO;
        }
        await mapping.update(
          {
            userId: req.data.userId,
            unitId: req.data.unitId,
            updatedBy: req.auth_token.userId,
            updatedOn: new Date(),
          },
          { transaction: t }
        );
      }
      await t.commit();
      return UserUnitMappingDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error in addEditUserUnitMapping: ${(error as Error).message}`
      );
      UserUnitMappingDTO.data = [];
      UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      UserUnitMappingDTO.dataResponse.description = `Error Occured in userUnitMappingService : addEditUserUnitMapping API- ${
        error.message as Error
      }`;
      return UserUnitMappingDTO;
    }
  }

  public async getSpecificUserUnitMapping(
    req: RequestModel,
    authUrl: any
  ): Promise<userUnitMappingDTO> {
    const UserUnitMappingDTO: userUnitMappingDTO = new userUnitMappingDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const mapping = await UserUnitMapping.findOne({
        where: { id: req.data.id, isDeleted: 0 },
      });
      if (!mapping) {
        UserUnitMappingDTO.data = [];
        UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return UserUnitMappingDTO;
      }
      UserUnitMappingDTO.data = mapping;
      return UserUnitMappingDTO;
    } catch (error: any) {
      logger.info(
        `Error in getSpecificUserUnitMapping: ${(error as Error).message}`
      );
      UserUnitMappingDTO.data = [];
      UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      UserUnitMappingDTO.dataResponse.description = `Error Occured in userUnitMappingService : getSpecificUserUnitMapping API- ${
        error.message as Error
      }`;
      return UserUnitMappingDTO;
    }
  }

  public async deleteUserUnitMapping(
    req: RequestModel,
    authUrl: any
  ): Promise<userUnitMappingDTO> {
    const UserUnitMappingDTO: userUnitMappingDTO = new userUnitMappingDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const mapping = await UserUnitMapping.findOne({
        where: { id: req.data.id, isDeleted: 0 },
      });
      if (!mapping) {
        UserUnitMappingDTO.data = [];
        UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return UserUnitMappingDTO;
      }
      await mapping.update({
        isDeleted: 1,
        deletedBy: req.auth_token.userId,
        deletedOn: new Date(),
      });
      UserUnitMappingDTO.data = mapping;
      // notification function call for delete
      return UserUnitMappingDTO;
    } catch (error: any) {
      logger.info(
        `Error in deleteUserUnitMapping: ${(error as Error).message}`
      );
      UserUnitMappingDTO.data = [];
      UserUnitMappingDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      UserUnitMappingDTO.dataResponse.description = `Error Occured in userUnitMappingService : deleteUserUnitMapping API- ${
        error.message as Error
      }`;
      return UserUnitMappingDTO;
    }
  }
}

export default new UserUnitMappingService();
