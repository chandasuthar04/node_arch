import { Op } from "sequelize";
import logger from "../logger";
import CommonUtils from "../utils/common";
import { sequelize } from "../database/db";
import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import GateMaster, { GateMasterDTO } from "../models/gateModels/gateModels";

class GateManagement {
  /**
   * Get gate list
   * @param req RequestModel object containing filter, pagination, and search details
   * @returns GateMasterDTO containing the list of gates and filter metadata
   */
  public async getGateList(req: RequestModel): Promise<GateMasterDTO> {
    const gateDTO: GateMasterDTO = new GateMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    const filterModel: any = { ...req.data };
    filterModel.currentPage = filterModel.currentPage || 1;
    filterModel.pageSize = filterModel.pageSize || 10;
    const offset = (filterModel.currentPage - 1) * filterModel.pageSize;
    const limit = filterModel.pageSize;

    try {
      let queryOptions: any = {
        where: { isdeleted: 0 },
        order: [["id", "DESC"]],
      };
      if (filterModel.searchText) {
        queryOptions.where.name = { [Op.like]: `%${filterModel.searchText}%` };
      }
      if (filterModel.pageSize !== -1) {
        queryOptions.offset = offset;
        queryOptions.limit = limit;
      }
      const gates = await GateMaster.findAndCountAll(queryOptions);
      gateDTO.data = gates.rows;
      filterModel.totalRows = gates.count;
      filterModel.filterRowsCount = gates.rows.length;
      gateDTO.filterModel = filterModel;
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return gateDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in GateService : getGateList API- ${
          (error as Error).message
        }`
      );
      gateDTO.data = [];
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gateDTO;
    }
  }

  /**
   * Add or edit gate
   * @param req RequestModel object containing gate details for add/edit
   * @returns GateMasterDTO containing the added/edited gate and response metadata
   */
  public async addEditGate(req: RequestModel): Promise<GateMasterDTO> {
    const gateDTO: GateMasterDTO = new GateMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const data = req.data;
    const t = await sequelize.transaction();
    try {
      let gate;
      if (!data.id) {
        gate = await GateMaster.create(
          {
            name: data.name,
            code: data.code,
            description: data.description,
            createdby: req.auth_token?.userId,
            createdon: new Date(),
            isdeleted: 0,
          },
          { transaction: t }
        );
      } else {
        gate = await GateMaster.findOne({
          where: { id: data.id, isdeleted: 0 },
          transaction: t,
        });
        if (!gate) {
          gateDTO.data = [];
          gateDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          await t.rollback();
          return gateDTO;
        }
        await gate.update(
          {
            name: data.name,
            code: data.code,
            description: data.description,
            updatedby: req.auth_token?.userId,
            updatedon: new Date(),
          },
          { transaction: t }
        );
      }
      await t.commit();
      gateDTO.data = gate;
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return gateDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error Occured in GateService : addEditGate API- ${
          (error as Error).message
        }`
      );
      gateDTO.data = [];
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gateDTO;
    }
  }

  /**
   * Get specific gate
   * @param req RequestModel object containing gate id
   * @returns GateMasterDTO containing the specific gate and response metadata
   */

  public async getSpecificGate(req: RequestModel): Promise<GateMasterDTO> {
    const gateDTO: GateMasterDTO = new GateMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const gate = await GateMaster.findOne({
        where: { id: req.data.id, isdeleted: 0 },
      });
      if (!gate) {
        gateDTO.data = [];
        gateDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return gateDTO;
      }
      gateDTO.data = gate;
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return gateDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in GateService : getSpecificGate API- ${
          (error as Error).message
        }`
      );
      gateDTO.data = [];
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gateDTO;
    }
  }

  /**
   * Delete gate
   * @param req RequestModel object containing gate id to delete
   * @returns GateMasterDTO containing the deleted gate and response metadata
   */
  public async deleteGate(req: RequestModel): Promise<GateMasterDTO> {
    const gateDTO: GateMasterDTO = new GateMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const t = await sequelize.transaction();
    try {
      const gate = await GateMaster.findOne({
        where: { id: req.data.id, isdeleted: 0 },
        transaction: t,
      });
      if (!gate) {
        gateDTO.data = [];
        gateDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        await t.rollback();
        return gateDTO;
      }
      await gate.update(
        {
          isdeleted: 1,
          deletedby: req.auth_token?.userId,
          deletedon: new Date(),
        },
        { transaction: t }
      );
      await t.commit();
      gateDTO.data = gate;
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return gateDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error Occured in GateService : deleteGate API- ${
          (error as Error).message
        }`
      );
      gateDTO.data = [];
      gateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return gateDTO;
    }
  }
}

export default new GateManagement();
