import logger from "../logger";
const { Op } = require("sequelize");
import { col, fn, QueryTypes, where } from "sequelize";
import CommonUtils from "../utils/common";
const db = require("../database/dbAccess");
import { sequelize } from "../database/db";
import { eReturnCodes } from "../enums/commonEnums";
import RequestModel from "../models/common/requestModel";
import { TMenuHierarchy, TPrivilege } from "../types/common";
import State, { StateDTO } from "../models/configModels/state";
import { Country, CountryDTO } from "../models/configModels/country";
import District, { DistrictDTO } from "../models/configModels/district";
import {
  MenuHierarchy,
  MenuHierarchylDTO,
} from "../models/configModels/menuHierarchy";
import CommonRequestModel from "../models/common/commonRequestModel";
import { RoleMaster } from "../models/rolemodels/rolemaster";
import PrivilegesMaster from "../models/rolemodels/privilegesMaster";
import DesignationMaster, {
  DesignationMasterDTO,
} from "../models/configModels/designationMaster";
import DepartmentMaster, {
  DepartmentMasterDTO,
} from "../models/configModels/departmentMaster";
import { Unit, UnitMasterModelDTO } from "../models/configModels/unit";
import ConfigGroup, {
  ConfigGroupDTO,
} from "../models/configModels/configGroup";
import ConfigParam, {
  ConfigParamDTO,
} from "../models/configModels/configParam";
import { UserMaster } from "../models/usermodels/userMaster";

class ConfigManagement {
  public async getDistrict(req: RequestModel): Promise<DistrictDTO> {
    const districtDTO: DistrictDTO = new DistrictDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );

    try {
      const filter = { ...req.data };

      const district: District[] = await District.findAll({
        where: { stateId: filter.stateId },
      });

      districtDTO.data = district;
      districtDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return districtDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : getDistrict API- ${
          (error as Error).message
        }`
      );
      return districtDTO;
    }
  }

  public async getState(req: RequestModel): Promise<StateDTO> {
    const stateDTO: StateDTO = new StateDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );

    try {
      const filter = { ...req.data };

      const state: State[] = await State.findAll({
        where: { countryId: filter.countryId },
      });

      stateDTO.data = state;
      stateDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return stateDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : getState API- ${
          (error as Error).message
        }`
      );
      return stateDTO;
    }
  }

  public async getCountry(req: RequestModel): Promise<CountryDTO> {
    const countryDTO: CountryDTO = new CountryDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );

    try {
      const filter = { ...req.data };

      const country: Country[] = await Country.findAll({
        where: { countryCode: filter.countryCode },
      });

      if (country.length == 0) {
        countryDTO.data = [];
        countryDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return countryDTO;
      }

      countryDTO.data = country;
      countryDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return countryDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : getCountry API- ${
          (error as Error).message
        }`
      );
      return countryDTO;
    }
  }

  public async getMenuHierarchy(req: RequestModel): Promise<MenuHierarchylDTO> {
    const menuDTO: MenuHierarchylDTO = new MenuHierarchylDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const userId = req?.auth_token?.userId;
    const userDetails = await UserMaster.findOne({
      where: {
        id: userId,
      },
      attributes: ["roleId"],
    });
    const roleId = userDetails?.dataValues?.roleId;

    const { renderMenuRoleWise } = req.data;
    try {
      if (renderMenuRoleWise) {
        const role = await RoleMaster.findOne({
          where: {
            id: roleId,
          },
          attributes: ["id", "name"],
          include: [
            {
              model: PrivilegesMaster,
              as: "rolePrivileges",
              through: {
                attributes: [], // exclude attributes from the join table
              },
            },
          ],
        });

        // Extract rolePrivileges as an array of objects
        const rolePrivilegesArray =
          role?.dataValues?.rolePrivileges.map((x: any) => ({
            id: x.id,
            name: x.name,
            menuId: x.menuId,
            privilegeUniqueId: x.privilegeUniqueId,
          })) || [];
        const idArray = role?.dataValues?.rolePrivileges
          .map((x: any) => x.menuId) // Extract menuId values
          .filter((id: any) => id !== null); // Remove null values

        const uniqueMenuIds = [...new Set(idArray)];

        const menus: MenuHierarchy[] = await MenuHierarchy.findAll({
          where: {
            id: {
              [Op.in]: uniqueMenuIds, // Use Sequelize Op.in for array matching
            },
          },
          order: ["id"],
        });

        let tempMenus: TMenuHierarchy[] = menus.map((menu: MenuHierarchy) => ({
          id: menu.id,
          name: menu.name,
          dispName: menu.dispName,
          parentId: menu.parentId,
          entityUrl: menu.entityUrl,
          description: menu.description,
          isActive: menu.isActive,
          orgId: menu.orgId,
          iconName: menu.iconName,
          displayOrder: menu.displayOrder,
          children: [],
          privileges: [],
        }));

        for (const element of tempMenus) {
          element.privileges = rolePrivilegesArray.filter(
            (x: TPrivilege) => x.menuId == element.id
          );
        }

        tempMenus.sort((a, b) => a.parentId - b.parentId);
        let menuFinalList: TMenuHierarchy[] = [];
        tempMenus.forEach((element: TMenuHierarchy) => {
          if (element.parentId == 0) menuFinalList.push(element);
          else {
            this.findAndAddChildren(menuFinalList, element);
          }
        });

        //This function will remove the menu of inward an outward for those who dont have mapping in userdepartmentmapping

        menuDTO.data = menuFinalList.sort((a, b) => a.parentId - b.parentId);
      } else {
        const menus: MenuHierarchy[] = await MenuHierarchy.findAll({
          where: {
            isDeleted: 0,
          },
          order: ["id"],
        });

        // Map the menu items to the TMenuHierarchy type
        let tempMenus: TMenuHierarchy[] = menus.map((menu: MenuHierarchy) => ({
          id: menu.id,
          name: menu.name,
          dispName: menu.dispName,
          parentId: menu.parentId,
          entityUrl: menu.entityUrl,
          description: menu.description,
          isActive: menu.isActive,
          orgId: menu.orgId,
          iconName: menu.iconName,
          displayOrder: menu.displayOrder,
          children: [],
          privileges: [],
        }));

        // Retrieve the list of privileges from the database
        const results: TPrivilege[] = await sequelize.query(
          "SELECT id, name, privilege_unique_id as privilegeUniqueId, menu_id as menuId FROM privileges_master",
          {
            type: QueryTypes.SELECT,
          }
        );

        /*
         * Loop thorugh the menu item and privileges
         * add associated privileges to the menu items
         */
        for (const element of tempMenus) {
          element.privileges = results.filter(
            (x: TPrivilege) => x.menuId == element.id
          );
        }

        tempMenus.sort((a, b) => a.parentId - b.parentId);

        // Create a new array to store the menu items
        let menuFinalList: TMenuHierarchy[] = [];
        // Loop through the menu items and add them to the final list
        tempMenus.forEach((element: TMenuHierarchy) => {
          if (element.parentId == 0) menuFinalList.push(element);
          else {
            // Add the menu items to the final list by finding the parent and adding the children
            this.findAndAddChildren(menuFinalList, element);
          }
        });

        // Sort the final list by parent id
        menuFinalList.sort((a, b) => a.parentId - b.parentId);
        menuDTO.data = menuFinalList.sort((a, b) => a.parentId - b.parentId);

        // Assign sorted menu list to the menuDTO data
        menuDTO.data = menuFinalList;
      }
      return menuDTO;
    } catch (error) {
      logger.info(
        `Error Occured in ConfigService : getMenuHierarchy API- ${
          (error as Error).message
        }`
      );
      menuDTO.data = [];
      menuDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );

      return menuDTO;
    }
  }

  public findAndAddChildren(
    menuFinalList: TMenuHierarchy[],
    element: TMenuHierarchy
  ) {
    menuFinalList.forEach((menu: TMenuHierarchy) => {
      if (menu.children.length > 0 && menu.id != element.parentId)
        this.findAndAddChildren(menu.children, element);
      else {
        if (menu.id == element.parentId) {
          menu.children?.push(element);
          menu.children.sort((a, b) => a.displayOrder - b.displayOrder);
        }
      }
    });
    return;
  }

  //Add/Edit roles
  public async addMenuHierarchy(req: RequestModel): Promise<MenuHierarchylDTO> {
    // Initialize DTO object
    const menuDTO: MenuHierarchylDTO = new MenuHierarchylDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    try {
      const payload: TMenuHierarchy[] = req.data;

      await addChildNode(payload);

      //menuDTO.data = menus;

      menuDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return menuDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : addMenuHierarchy API- ${
          (error as Error).message
        }`
      );
      menuDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return menuDTO;
    }
  }

  // Designation master services
  public async getDesignationMaster(
    req: RequestModel
  ): Promise<DesignationMasterDTO> {
    const designationDTO: DesignationMasterDTO = new DesignationMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );
    try {
      const designations: DesignationMaster[] = await DesignationMaster.findAll(
        {
          where: { isDeleted: 0 },
        }
      );
      if (designations.length == 0) {
        designationDTO.data = [];
        designationDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        return designationDTO;
      }
      designationDTO.data = designations;
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return designationDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : getDesignationMaster API- ${
          (error as Error).message
        }`
      );
      return designationDTO;
    }
  }

  //change this service after confirmation admin
  public async addEditDesignationMaster(
    req: RequestModel
  ): Promise<DesignationMasterDTO> {
    const designationDTO: DesignationMasterDTO = new DesignationMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const designationId = req?.data?.id; // SSO ID
    const t = await sequelize.transaction();

    try {
      let designation;

      const existingDesignation = await DesignationMaster.findOne({
        where: { isDeleted: 0, ssoId: designationId },
        // transaction: t,
      });

      if (!existingDesignation) {
        // Create new designation
        designation = await DesignationMaster.create(
          {
            ssoId: req.data.id,
            name: req.data.name,
            description: req.data.description,
            code: req.data.code,
            createdBy: req.auth_token.userId,
          },
          { transaction: t }
        );
      } else {
        // Update existing designation
        designation = await existingDesignation.update(
          {
            ssoId: req.data.id,
            name: req.data.name,
            description: req.data.description,
            code: req.data.code,
            updatedBy: req.auth_token.userId,
            updatedOn: new Date(),
          },
          { transaction: t }
        );
      }

      await t.commit();

      designationDTO.data = designation;
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return designationDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error in designationService : addEditDesignationMaster - ${error.message}`
      );
      designationDTO.data = [];
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      designationDTO.dataResponse.description = `Error Occurred in designationService : addEditDesignationMaster API - ${error.message}`;
      return designationDTO;
    }
  }

  
  public async deleteDesignation(
    req: RequestModel
  ): Promise<DesignationMasterDTO> {
    const designationDTO = new DesignationMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const desigId = req?.data?.id;
    const t = await sequelize.transaction();
    try {
      const designation = await DesignationMaster.findOne({
        where: { isDeleted: 0, ssoId: desigId },
      });
      if (!designation) {
        designationDTO.data = [];
        designationDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        await t.rollback();
        return designationDTO;
      }
      await designation.update(
        {
          isDeleted: 1,
          deletedBy: req.auth_token.userId,
          deletedOn: new Date(),
        },
        { transaction: t }
      );

      await t.commit();
      designationDTO.data = designation;
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return designationDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error in configService : deleteDepartment - ${
          (error as Error).message
        }`
      );
      designationDTO.data = [];
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      designationDTO.dataResponse.description = `Error Occured in configService : deleteDepartment API- ${
        error.message as Error
      }`;

      return designationDTO;
    }
  }

  public async getSpecificDesignation(
    req: RequestModel
  ): Promise<DesignationMasterDTO> {
    const designationDTO = new DesignationMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const designation = await DesignationMaster.findOne({
        where: { isDeleted: 0, id: req.data.id },
      });
      if (designation) {
        designationDTO.data = designation; // Always return as object
        designationDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        designationDTO.dataResponse.description = "Success";
      } else {
        designationDTO.data = [];
        designationDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        designationDTO.dataResponse.description = "Designation not found";
      }
      return designationDTO;
    } catch (error: any) {
      logger.info(
        `Error in API : getSpecificUnit - ${(error as Error).message}`
      );
      designationDTO.data = [];
      designationDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      designationDTO.dataResponse.description = `Error Occured in API : getSpecificUnit API- ${
        error.message as Error
      }`;
      designationDTO.dataResponse.description = "Database error";
      return designationDTO;
    }
  }

  // Department master services
  public async getDepartmentMaster(
    req: RequestModel
  ): Promise<DepartmentMasterDTO> {
    const departmentDTO: DepartmentMasterDTO = new DepartmentMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND)
    );
    try {
      const departments: DepartmentMaster[] = await DepartmentMaster.findAll({
        where: { isDeleted: 0 },
      });
      if (departments.length == 0) {
        departmentDTO.data = [];
        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return departmentDTO;
      }
      departmentDTO.data = departments;
      departmentDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );
      return departmentDTO;
    } catch (error: any) {
      logger.info(
        `Error Occured in configService : getDepartmentMaster API- ${
          (error as Error).message
        }`
      );
      return departmentDTO;
    }
  }

  public async addEditDepartmentMaster(
    req: RequestModel
  ): Promise<DepartmentMasterDTO> {
    const departmentDTO = new DepartmentMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    // const departmentId = req?.data?.id;
    try {
      const departmentId = req.data.id; // assuming this comes from request
      let existingDepartment = await DepartmentMaster.findOne({
        where: { isDeleted: 0, ssoId: departmentId },
      });

      if (!existingDepartment) {
        // Create new department
        const newUnit = await DepartmentMaster.create({
          ssoId: req.data.id,
          name: req.data.name,
          description: req.data.description,
          code: req.data.code,
          createdBy: req.auth_token.userId,
        });

        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        departmentDTO.data = newUnit;
      } else {
        // Update existing department
        if (!departmentId) {
          departmentDTO.data = [];
          return departmentDTO;
        }

        const updatedDepartment = await existingDepartment.update({
          ssoId: req.data.id,
          name: req.data.name,
          description: req.data.description,
          code: req.data.code,
          updatedBy: req.auth_token.userId,
          updatedOn: new Date(),
        });

        departmentDTO.data = updatedDepartment;
        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
      }

      return departmentDTO;
    } catch (error: any) {
      // await t.rollback();
      console.info(
        `Error in unitService : addEditDepartment - ${error as Error}`
      );
      departmentDTO.data = [];
      return departmentDTO;
    }
  }

    public async deleteDepartment(
    req: RequestModel
  ): Promise<DepartmentMasterDTO> {
    const departmentDTO = new DepartmentMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR)
    );
    const depId = req?.data?.id;
    const t = await sequelize.transaction();
    try {
      const department = await DepartmentMaster.findOne({
        where: { isDeleted: 0, ssoId: depId },
      });
      if (!department) {
        departmentDTO.data = [];
        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        await t.rollback();
        return departmentDTO;
      }
      await department.update(
        {
          isDeleted: 1,
          deletedBy: req.auth_token.userId,
          deletedOn: new Date(),
        },
        { transaction: t }
      );

      await t.commit();
      departmentDTO.data = department;
      departmentDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_SUCCESS
      );

      return departmentDTO;
    } catch (error: any) {
      await t.rollback();
      logger.info(
        `Error in configService : deleteDepartment - ${
          (error as Error).message
        }`
      );
      departmentDTO.data = [];
      departmentDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      departmentDTO.dataResponse.description = `Error Occured in configService : deleteDepartment API- ${
        error.message as Error
      }`;

      return departmentDTO;
    }
  }


  public async getSpecificDepartment(
    req: RequestModel
  ): Promise<DepartmentMasterDTO> {
    const departmentDTO = new DepartmentMasterDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const department = await DesignationMaster.findOne({
        where: { isDeleted: 0, id: req.data.id },
      });
      if (department) {
        departmentDTO.data = department; // Always return as object
        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_SUCCESS
        );
        departmentDTO.dataResponse.description = "Success";
      } else {
        departmentDTO.data = [];
        departmentDTO.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        departmentDTO.dataResponse.description = "Department not found";
      }
      return departmentDTO;
    } catch (error: any) {
      logger.info(
        `Error in API : getSpecificDepartment - ${(error as Error).message}`
      );
      departmentDTO.data = [];
      departmentDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      departmentDTO.dataResponse.description = `Error Occured in API : getSpecificDepartment API- ${
        error.message as Error
      }`;
      departmentDTO.dataResponse.description = "Database error";
      return departmentDTO;
    }
  }

  public async addEditConfigGroup(req: RequestModel): Promise<ConfigGroupDTO> {
    const configGroupDTO: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    let { id, ...data } = req.data;

    // Extract data from the request and insert it into the database
    try {
      if (!id) {
        // Return the DTO with a success response
        const newData = await ConfigGroup.create(data);
        configGroupDTO.data = newData;
      } else {
        const existing = await ConfigGroup.findOne({
          where: { isdeleted: 0, id: id },
        });

        if (!existing) {
          configGroupDTO.data = [];
          configGroupDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          return configGroupDTO;
        }

        await existing.update({
          name: req.data.name,
          description: req.data.description,
          groupUniqueId: req.data.groupUniqueId,
        });

        configGroupDTO.data = "One row updated successfully";
      }

      return configGroupDTO;
    } catch (error: any) {
      logger.info(error.message);
      configGroupDTO.data = [];
      configGroupDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return configGroupDTO;
    }
  }

  /**
   * Creates a new configuration parameter in the database.
   * @param req - Request object containing configuration parameter data.
   * @returns Promise of ConfigParamDTO indicating success or error response.
   */
  public async addEditConfigParam(req: RequestModel): Promise<ConfigParamDTO> {
    // Initialize a new DTO with a success response code
    const configParamDTO: ConfigParamDTO = new ConfigParamDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const { id } = req.data;
    try {
      // Extract data from the request and insert it into the database
      if (!id) {
        const existingGroup = await ConfigGroup.findOne({
          where: { isdeleted: 0, id: req.data.groupId },
        });

        if (!existingGroup) {
          configParamDTO.data = [];
          configParamDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          return configParamDTO;
        }

        const newData = await ConfigParam.create({
          name: req.data.name,
          description: req.data.description,
          groupId: req.data.groupId,
          paramUniqueId: req.data.paramUniqueId,
          controlId: req.data.controlId,
          refGroupId: req.data.refGroupId,
        });

        configParamDTO.data = newData;
      } else {
        const existing = await ConfigParam.findOne({
          where: { isdeleted: 0, id: id },
        });

        if (!existing) {
          configParamDTO.data = [];
          configParamDTO.dataResponse = CommonUtils.getDataResponse(
            eReturnCodes.R_NOT_FOUND
          );
          return configParamDTO;
        }

        await existing.update({
          name: req.data.name,
          description: req.data.description,
          groupId: req.data.groupId,
          paramUniqueId: req.data.paramUniqueId,
          controlId: req.data.controlId,
          refGroupId: req.data.refGroupId,
        });

        configParamDTO.data = "One row updated successfully";
      }

      return configParamDTO;
      // Return the DTO with a success response
    } catch (error: any) {
      logger.info(error.message);
      configParamDTO.data = [];
      configParamDTO.dataResponse = CommonUtils.getDataResponse(
        eReturnCodes.R_DB_ERROR
      );
      return configParamDTO;
    }
  }

  // get specific config group by id
  public async getSpecificConfigGroup(
    req: RequestModel
  ): Promise<ConfigGroupDTO> {
    const dto: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const specific = await ConfigGroup.findOne({
        where: {
          isdeleted: 0,
          id: req.data.id,
        },
      });

      if (!specific) {
        dto.data = [];
        dto.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return dto;
      }
      dto.data = specific;
      return dto;
    } catch (error: any) {
      logger.info(error.message);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  // get specific config param by id
  public async getSpecificConfigParam(
    req: RequestModel
  ): Promise<ConfigParamDTO> {
    const dto: ConfigParamDTO = new ConfigParamDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const specific = await ConfigParam.findOne({
        where: {
          isdeleted: 0,
          id: req.data.id,
        },
      });

      if (!specific) {
        dto.data = [];
        dto.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return dto;
      }
      dto.data = specific;
      return dto;
    } catch (error: any) {
      logger.info(error.message);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  // delete config group by id
  public async deleteConfigGroup(req: RequestModel): Promise<ConfigGroupDTO> {
    const dto: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const specific = await ConfigGroup.findOne({
        where: {
          isdeleted: 0,
          id: req.data.id,
        },
      });

      if (!specific) {
        dto.data = [];
        dto.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return dto;
      }

      await specific.update({
        isdeleted: 1,
        deletedon: new Date(),
        deletedby: req.auth_token.userId,
      });

      dto.data = "Deleted successfully";
      return dto;
    } catch (error: any) {
      logger.info(error.message);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  /**
   * Retrieves the list of configuration groups from the database.
   * @param req - Request object containing any filter criteria.
   * @returns Promise of ConfigGroupDTO containing the list of configuration groups.
   */
  public async getConfigGroupList(req: RequestModel): Promise<ConfigGroupDTO> {
    const dto: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    const filterModel: CommonRequestModel = { ...req.data },
      offset = (filterModel.currentPage - 1) * filterModel.pageSize,
      limit = filterModel.pageSize;

    try {
      let list;
      if (!req?.data || filterModel?.pageSize < 0) {
        list = await ConfigGroup.findAndCountAll({
          where: { isdeleted: 0 },
          attributes: [
            "id",
            "name",
            "description",
            ["group_unique_id", "groupUniqueId"],
          ],
        });
      } else {
        list = filterModel.searchText
          ? await ConfigGroup.findAndCountAll({
              where: {
                isdeleted: 0,
                [Op.or]: [
                  where(fn("LOWER", col("name")), {
                    [Op.like]: `%${filterModel.searchText.toLowerCase()}%`,
                  }),
                  where(fn("LOWER", col("description")), {
                    [Op.like]: `%${filterModel.searchText.toLowerCase()}%`,
                  }),
                ],
              },
              attributes: [
                "id",
                "name",
                "description",
                ["group_unique_id", "groupUniqueId"],
              ],
              offset,
              limit,
            })
          : await ConfigGroup.findAndCountAll({
              where: { isdeleted: 0 },
              attributes: [
                "id",
                "name",
                "description",
                ["group_unique_id", "groupUniqueId"],
              ],
              offset,
              limit,
            });
      }


      filterModel.totalRows = list.count;
      filterModel.filterRowsCount = list.rows.length;
      dto.filterModel = filterModel;
      dto.data = list;
      return dto;
    } catch (error: any) {
      logger.info(error.message);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  /**
   * Retrieves the list of configuration parameters from the database.
   * @param req - Request object containing any filter criteria.
   * @returns Promise of ConfigParamDTO containing the list of configuration parameters.
   */
  public async getConfigParamList(req: RequestModel): Promise<ConfigParamDTO> {
    const dto: ConfigParamDTO = new ConfigParamDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    // Extract filter model with defaults
    const filterModel: CommonRequestModel = { ...req.data };
    const currentPage =
      filterModel.currentPage && filterModel.currentPage > 0
        ? filterModel.currentPage
        : 1;
    const pageSize =
      filterModel.pageSize && filterModel.pageSize > 0
        ? filterModel.pageSize
        : 10;

    const offset = (currentPage - 1) * pageSize;

    let whereCondition: any = { isdeleted: 0 };

    if (req?.data?.groupUniqueId) {
      whereCondition.groupUniqueId = req.data.groupUniqueId;
    }

    try {
      let list;

      if (req?.data?.groupUniqueId) {
        // Fetch from ConfigParam when groupUniqueId is present
        list = await ConfigParam.findAndCountAll({
          include: [
            {
              model: ConfigGroup,
              as: "group",
              attributes: ["name"],
              where: { isdeleted: 0 },
            },
          ],
          where: { isdeleted: 0 },
          attributes: ["id", "name", "description", "paramUniqueId"],
        });
      } else {

        // Add search filter if provided
        if (filterModel?.searchText) {
          whereCondition[Op.or] = [
            where(fn("LOWER", col("ConfigParam.name")), {
              [Op.like]: `%${filterModel.searchText.toLowerCase()}%`,
            }),
            where(fn("LOWER", col("ConfigParam.description")), {
              [Op.like]: `%${filterModel.searchText.toLowerCase()}%`,
            }),
          ];
        }

        // Build query options
        const options: any = {
          where: whereCondition,
          include: [
            {
              model: ConfigGroup,
              as: "group",
              attributes: ["name"],
              where: { isdeleted: 0 },
            },
          ],
          attributes: [
            "id",
            "name",
            "description",
            "param_unique_id",
            [sequelize.literal("`group`.`name`"), "groupName"],
          ],
        };

        // Apply pagination only if pageSize > 0
        if (pageSize > 0) {
          options.limit = pageSize;
          options.offset = offset;
        }

        list = await ConfigParam.findAndCountAll(options);
      }

      if (!list || list.count === 0) {
        dto.data = list;
        dto.dataResponse.description = "No data found";
        return dto;
      }

      // Update filter details
      filterModel.totalRows = list.count;
      filterModel.filterRowsCount = list.rows.length;
      dto.filterModel = filterModel;
      dto.data = list;

      return dto;
    } catch (error: any) {
      logger.error(`Error in getConfigParamList: ${error.message}`, error);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  // delete config param by id
  public async deleteConfigParam(req: RequestModel): Promise<ConfigGroupDTO> {
    const dto: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );

    try {
      const specific = await ConfigParam.findOne({
        where: {
          isdeleted: 0,
          id: req.data.id,
        },
      });

      if (!specific) {
        dto.data = [];
        dto.dataResponse = CommonUtils.getDataResponse(
          eReturnCodes.R_NOT_FOUND
        );
        return dto;
      }

      await specific.update({
        isdeleted: 1,
        deletedon: new Date(),
        deletedby: req.auth_token.userId,
      });

      dto.data = "Deleted successfully";
      return dto;
    } catch (error: any) {
      logger.info(error.message);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }
  }

  public async getSectionsList(req: RequestModel): Promise<ConfigGroupDTO> {
    const dto: ConfigGroupDTO = new ConfigGroupDTO(
      CommonUtils.getDataResponse(eReturnCodes.R_SUCCESS)
    );
    try {
      const group = await ConfigGroup.findOne({
        where: { isdeleted: 0, name: "Section" },
      });

      const groupUniqueId = group?.groupUniqueId;
      let whereCondition: any = { isdeleted: 0 };

      whereCondition.groupUniqueId = groupUniqueId;

      // Fetch from ConfigParam when groupUniqueId is present
      const list = await ConfigParam.findAll({
        include: [
          {
            model: ConfigGroup,
            as: "group",
            attributes: ["name"],
            where: whereCondition,
          },
        ],
        where: { isdeleted: 0 },
        attributes: ["id", "name", "description"],
      });
      dto.data = list;
    } catch (error: any) {
      logger.error(`Error in getConfigParamList: ${error.message}`, error);
      dto.data = [];
      dto.dataResponse = CommonUtils.getDataResponse(eReturnCodes.R_DB_ERROR);
      return dto;
    }

    return dto;
  }
}

export default new ConfigManagement();
async function addChildNode(menuList: TMenuHierarchy[], parentid = 0) {
  for (const menu of menuList) {
    let element = {
      name: menu.name,
      dispname: menu.dispName,
      parentid: parentid,
      entityurl: menu.entityUrl,
      description: menu.description,
      isactive: menu.isActive,
      orgid: menu.orgId,
      iconname: menu.iconName,
      displayorder: menu.displayOrder,
      isDeleted: 0,
    };
    const result = await MenuHierarchy.create(element);
    if (menu.children.length > 0) await addChildNode(menu.children, result.id);
  }
}
