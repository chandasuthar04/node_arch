import ConfigGroup from "./configModels/configGroup";
import ConfigParam from "./configModels/configParam";
import DepartmentMaster from "./configModels/departmentMaster";
import DesignationMaster from "./configModels/designationMaster";
import { MenuHierarchy } from "./configModels/menuHierarchy";
import { Unit } from "./configModels/unit";
import UserUnitMapping from "./configModels/userUnitMapping";
import Privileges from "./rolemodels/privilegesMaster";
import { RoleMaster } from "./rolemodels/rolemaster";
import RolePrivileges from "./rolemodels/rolePrivilegesMapping";
import { UserMaster } from "./usermodels/userMaster";
import { UserModuleRoles } from "./usermodels/userModuleRoles";
import UserRoleMapping from "./usermodels/userRole";

const addAssociationOnce = (
  model: any,
  assocName: string,
  createFn: () => void
) => {
  if (!model.associations[assocName]) {
    createFn();
  }
};

const setupAssociations = () => {
  // UserMaster <-> RoleMaster (Many-to-Many through UserModuleRoles)
  addAssociationOnce(UserMaster, "userModuleRoles", () => {
    UserMaster.hasMany(UserModuleRoles, {
      foreignKey: "userId",
      as: "userModuleRoles",
    });
  });

  // RoleMaster <-> Privileges (Many-to-Many)
  addAssociationOnce(RoleMaster, "rolePrivileges", () => {
    RoleMaster.belongsToMany(Privileges, {
      through: RolePrivileges,
      foreignKey: "roleId",
      otherKey: "privilegeId",
      as: "rolePrivileges",
    });
  });

  addAssociationOnce(Privileges, "privileges", () => {
    Privileges.belongsToMany(RoleMaster, {
      through: RolePrivileges,
      foreignKey: "privilegeId",
      otherKey: "roleId",
      as: "privileges",
    });
  });

  // MenuHierarchy -> Privileges (One-to-Many)
  addAssociationOnce(MenuHierarchy, "privileges", () => {
    MenuHierarchy.hasMany(Privileges, {
      foreignKey: "menuId",
      as: "privileges",
    });
  });

  addAssociationOnce(Privileges, "menuprivileges", () => {
    Privileges.belongsTo(MenuHierarchy, {
      foreignKey: "menuId",
      as: "menuprivileges",
    });
  });

  // UserMaster -> DepartmentMaster
  addAssociationOnce(UserMaster, "department", () => {
    UserMaster.belongsTo(DepartmentMaster, {
      foreignKey: "department_id",
      as: "department",
    });
  });

  // UserMaster <-> Unit (Many-to-Many through UserUnitMapping)
  addAssociationOnce(UserMaster, "userunits", () => {
    UserMaster.belongsToMany(Unit, {
      through: UserUnitMapping,
      foreignKey: "user_id",
      otherKey: "unit_id",
      as: "userunits",
    });
  });

  addAssociationOnce(Unit, "unitusers", () => {
    Unit.belongsToMany(UserMaster, {
      through: UserUnitMapping,
      foreignKey: "unit_id",
      otherKey: "user_id",
      as: "unitusers",
    });
  });

  // UserMaster -> UserUnitMapping (One-to-Many)
  addAssociationOnce(UserMaster, "userUnits", () => {
    UserMaster.hasMany(UserUnitMapping, {
      foreignKey: "user_id",
      as: "userUnits",
    });
  });

  addAssociationOnce(UserUnitMapping, "user", () => {
    UserUnitMapping.belongsTo(UserMaster, {
      foreignKey: "user_id",
      as: "user",
    });
  });

  addAssociationOnce(UserMaster, "designation", () => {
    UserMaster.belongsTo(DesignationMaster, {
      foreignKey: "designation_id",
      as: "designation",
    });
  });

  addAssociationOnce(DesignationMaster, "users", () => {
    DesignationMaster.hasMany(UserMaster, {
      foreignKey: "designation_id",
      as: "users",
    });
  });

  // UserUnitMapping -> Unit
  addAssociationOnce(UserUnitMapping, "unit", () => {
    UserUnitMapping.belongsTo(Unit, {
      foreignKey: "unit_id",
      as: "unit",
    });
  });

  addAssociationOnce(UserRoleMapping, "user", () => {
    UserRoleMapping.belongsTo(UserMaster, {
      foreignKey: "userId",
      as: "user",
    });
  });

  addAssociationOnce(UserRoleMapping, "role", () => {
    UserRoleMapping.belongsTo(RoleMaster, {
      foreignKey: "roleId",
      as: "role",
    });
  });

  addAssociationOnce(UserMaster, "userRoles", () => {
    UserMaster.hasMany(UserRoleMapping, {
      foreignKey: "userId",
      as: "userRoles",
    });
  });

  addAssociationOnce(UserModuleRoles, "user", () => {
    UserModuleRoles.belongsTo(UserMaster, {
      foreignKey: "userId",
      as: "user",
    });
  });

  addAssociationOnce(ConfigGroup, "params", () => {
    ConfigGroup.hasMany(ConfigParam, {
      foreignKey: "groupId",
      as: "params",
    });
  });

  addAssociationOnce(ConfigParam, "group", () => {
    ConfigParam.belongsTo(ConfigGroup, {
      foreignKey: "groupId",
      as: "group",
    });
  });
};

addAssociationOnce(UserMaster, "role", () => {
  UserMaster.belongsTo(RoleMaster, {
    foreignKey: "roleId",
    as: "role",
  });
});

export default setupAssociations;
