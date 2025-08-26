import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

class PrivilegesMaster extends Model {
  public id!: bigint;
  public name!: string;
  public privilegeUniqueId!: string;
  public menuId!: number;
  public createdOn!: Date;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

PrivilegesMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
    },
    privilegeUniqueId: {
      type: DataTypes.STRING(255),
      field: "privilege_unique_id"
    },
    menuId: {
      type: DataTypes.INTEGER,
      field: "menu_id"
    },
    createdOn: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "created_on"
    },
    createdBy: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "created_by"
    },
    updatedOn: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "updated_on"
    },
    updatedBy: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "updated_by"
    },
    isDeleted: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: "is_deleted"
    },
    deletedOn: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "deleted_on"
    },
    deletedBy: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "deleted_by"
    },
  },
  {
    sequelize,
    modelName: "PrivilegesMaster",
    tableName: "privileges_master",
    timestamps: false,
  }
);
export default PrivilegesMaster;
