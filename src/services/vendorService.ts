import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import VendorMaster from "../models/vendorModels/vendorModel";
import { Op } from "sequelize";

class VendorManagement {
  /**
   * @description Add or Edit Vendor
   * @param {RequestModel} req - Request data
   * @returns {Promise<any>} - DTO containing Vendor data
   */
  public async addEditVendor(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    const t = await sequelize.transaction();
    try {
      let vendor;
      if (req.data.ID) {
        const [affectedRows] = await VendorMaster.update(req.data, {
          where: { id: req.data.ID },
          transaction: t,
        });
        if (affectedRows > 0) {
          vendor = await VendorMaster.findByPk(req.data.ID, { transaction: t });
        } else {
          vendor = [];
        }
      } else {
        vendor = await VendorMaster.create(req.data, { transaction: t });
      }
      await t.commit();
      dto.data = vendor;
      return dto;
    } catch (error: any) {
      await t.rollback();
      dto.data = [];
      return dto;
    }
  }

  /**
   * @description Get Vendor List with pagination and optional search
   * @param {RequestModel} req - Request data containing pagination and search
   * @returns {Promise<any>} - DTO containing Vendor list
   */
  public async getVendorList(req: RequestModel): Promise<any> {
    const dto: any = CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS);
    try {
      const filterModel = req.data?.filterModel || {};
      const { currentPage = 1, pageSize = 10, searchText = "" } = filterModel;

      const offset = (currentPage - 1) * pageSize;
      const where: any = {};

      if (searchText) {
        where.VENDOR_NAME = { [Op.like]: `%${searchText}%` };
      }

      const { rows, count } = await VendorMaster.findAndCountAll({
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

export default new VendorManagement();
