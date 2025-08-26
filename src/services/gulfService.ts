import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import {
  GulfMaterialDTO,
  GulfMaterialMaster,
} from "../models/gulfModels/gulfModel";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import { Op } from "sequelize";

class GulfManagement {
  /**
   * @description Add or Edit Gulf Material
   * @param {RequestModel} req - Request data
   * @returns {Promise<GulfMaterialDTO>} - GulfMaterialDTO containing Gulf material data
   */
  public async addEditGulf(req: RequestModel): Promise<GulfMaterialDTO> {
    const gulfDTO: GulfMaterialDTO = new GulfMaterialDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const t = await sequelize.transaction();
    try {
      let gulfMaterial;
      if (req.data.ID) {
        const [affectedRows] = await GulfMaterialMaster.update(req.data, {
          where: { ID: req.data.ID },
          transaction: t,
        });
        if (affectedRows > 0) {
          gulfMaterial = await GulfMaterialMaster.findByPk(req.data.ID, {
            transaction: t,
          });
        } else {
          gulfMaterial = [];
        }
      } else {
        gulfMaterial = await GulfMaterialMaster.create(req.data, {
          transaction: t,
        });
      }
      await t.commit();
      gulfDTO.data = gulfMaterial;
      return gulfDTO;
    } catch (error: any) {
      await t.rollback();
      gulfDTO.data = [];
      gulfDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gulfDTO;
    }
  }

  /**
   * @description Get Gulf Material List with pagination and optional search
   * @param {RequestModel} req - Request data containing pagination and search
   * @returns {Promise<GulfMaterialDTO>} - GulfMaterialDTO containing Gulf material list
   */
  public async getGulfList(req: RequestModel): Promise<GulfMaterialDTO> {
    const gulfDTO: GulfMaterialDTO = new GulfMaterialDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const filterModel = req.data?.filterModel || {};
      const { currentPage = 1, pageSize = 10, searchText = "" } = filterModel;

      const offset = (currentPage - 1) * pageSize;
      const where: any = {};

      if (searchText) {
        where.MATERIAL_DESCRIPTION_SHORT = { [Op.like]: `%${searchText}%` };
      }

      const { rows, count } = await GulfMaterialMaster.findAndCountAll({
        where,
        offset,
        limit: pageSize,
        order: [["ID", "DESC"]],
      });

      gulfDTO.data = rows;
      gulfDTO.filterModel = {
        currentPage,
        pageSize,
        totalRecords: count,
        searchText,
      };
      return gulfDTO;
    } catch (error: any) {
      gulfDTO.data = [];
      gulfDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gulfDTO;
    }
  }
}

export default new GulfManagement();
