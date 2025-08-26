import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class MenuHierarchylDTO extends BaseResponse {}
export class MenuHierarchy extends Model {
  public id!: number;
  public name!: string;
  public dispName!: string;
  public parentId!: number;
  public entityUrl!: string;
  public description!: string;
  public isActive!: number;
  public orgId!: number;
  public displayOrder!: number;
  public iconName!: string;
  public createdOn!: Date | null;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

MenuHierarchy.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "name",
    },
    dispName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "disp_name",
    },
    parentId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "parent_id",
    },
    entityUrl: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: "entity_url",
    },
    description: {
      type: DataTypes.STRING(1000),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      field: "is_active",
    },
    orgId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "org_id",
    },
    iconName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "icon_name",
    },
    displayOrder: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "display_order",
    },
    createdOn: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "created_on",
    },
    createdBy: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "created_by",
    },
    updatedOn: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "updated_on",
    },
    updatedBy: {
      type: DataTypes.BIGINT,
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
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "deleted_by",
    },
  },
  {
    sequelize,
    modelName: "MenuHierarchy",
    tableName: "menuhierarchy",
    timestamps: false,
  }
);
