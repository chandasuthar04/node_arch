import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import { Op } from "sequelize";
import { MaterialMaster } from "../models/materialModels/materialMasterModel";
import MaterialMasterCreate from "../models/materialModels/materialMasterCreateModel";

class MaterialManagement {
  /**
   * @description Add or Edit Material Master
   * @param {RequestModel} req - Request data
   * @returns {Promise<any>} - DTO containing Material Master data
   */
  public async addEditMaterialMaster(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    const t = await sequelize.transaction();
    try {
      let material;
      if (req.data.ID) {
        const [affectedRows] = await MaterialMaster.update(req.data, {
          where: { id: req.data.ID },
          transaction: t,
        });
        if (affectedRows > 0) {
          material = await MaterialMaster.findByPk(req.data.ID, {
            transaction: t,
          });
        } else {
          material = [];
        }
      } else {
        material = await MaterialMaster.create(req.data, { transaction: t });
      }
      await t.commit();
      dto.data = material;
      return dto;
    } catch (error: any) {
      await t.rollback();
      dto.data = [];
      return dto;
    }
  }

  /**
   * @description Get Material Master List with pagination and optional search
   * @param {RequestModel} req - Request data containing pagination and search
   * @returns {Promise<any>} - DTO containing Material Master list
   */
  public async getMaterialMasterList(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    try {
      const filterModel = req.data?.filterModel || {};
      const { currentPage = 1, pageSize = 10, searchText = "" } = filterModel;

      const offset = (currentPage - 1) * pageSize;
      const where: any = {};

      if (searchText) {
        where.MATERIAL_DESCRIPTION = { [Op.like]: `%${searchText}%` };
      }

      const { rows, count } = await MaterialMaster.findAndCountAll({
        where,
        offset,
        limit: pageSize,
        order: [["ID", "DESC"]],
      });

      dto.data = rows;
      dto.filterModel = {
        currentPage,
        pageSize,
        totalRecords: count,
        searchText,
      };
      return dto;
    } catch (error: any) {
      dto.data = [];
      return dto;
    }
  }

  /**
   * @description Add or Edit Material Master Create
   * @param {RequestModel} req - Request data
   * @returns {Promise<any>} - DTO containing Material Master Create data
   */
  public async addEditMaterialMasterCreate(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    const t = await sequelize.transaction();
    try {
      let material;
      if (req.data.ID) {
        const [affectedRows] = await MaterialMasterCreate.update(req.data, {
          where: { id: req.data.ID },
          transaction: t,
        });
        if (affectedRows > 0) {
          material = await MaterialMasterCreate.findByPk(req.data.ID, {
            transaction: t,
          });
        } else {
          material = [];
        }
      } else {
        material = await MaterialMasterCreate.create(req.data, {
          transaction: t,
        });
      }
      await t.commit();
      dto.data = material;
      return dto;
    } catch (error: any) {
      await t.rollback();
      dto.data = [];
      return dto;
    }
  }

  /**
   * @description Get Material Master Create List with pagination and optional search
   * @param {RequestModel} req - Request data containing pagination and search
   * @returns {Promise<any>} - DTO containing Material Master Create list
   */
  public async getMaterialMasterCreateList(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    try {
      const filterModel = req.data?.filterModel || {};
      const { currentPage = 1, pageSize = 10, searchText = "" } = filterModel;

      const offset = (currentPage - 1) * pageSize;
      const where: any = {};

      if (searchText) {
        where.MATERIAL_DESCRIPTION = { [Op.like]: `%${searchText}%` };
      }

      const { rows, count } = await MaterialMasterCreate.findAndCountAll({
        where,
        offset,
        limit: pageSize,
        order: [["ID", "DESC"]],
      });

      dto.data = rows;
      dto.filterModel = {
        currentPage,
        pageSize,
        totalRecords: count,
        searchText,
      };
      return dto;
    } catch (error: any) {
      dto.data = [];
      return dto;
    }
  }
}

export default new MaterialManagement();
