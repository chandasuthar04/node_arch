import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";
import CommonRequestModel from "../common/commonRequestModel";

export class UserModuleRolesDTO extends BaseResponse {
  public filterModel: CommonRequestModel | undefined;
}

export class UserModuleRoles extends Model {
  public id!: number;
  public userId!: number;
  public moduleId!: number;
  public roleId!: number;
  public createdOn?: Date;
  public createdBy?: number;
  public updatedOn?: Date;
  public updatedBy?: number;
  public isDeleted!: number;
  public deletedOn?: Date;
  public deletedBy?: number;
}

UserModuleRoles.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "user_id",
    },
    moduleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "module_id",
    },
    createdOn: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "created_on",
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "created_by",
    },
    updatedOn: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "updated_on",
    },
    updatedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "updated_by",
    },
    isDeleted: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: "is_deleted",
    },
    deletedOn: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "deleted_on",
    },
    deletedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "deleted_by",
    },
  },
  {
    sequelize,
    modelName: "UserModuleRoles",
    tableName: "user_module_roles",
    timestamps: false,
  }
);
