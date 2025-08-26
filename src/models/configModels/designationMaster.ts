import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class DesignationMasterDTO extends BaseResponse {}

export class DesignationMaster extends Model {
  public id!: bigint;
  public ssoId!: number;
  public name!: string;
  public code!: string | null;
  public description!: string | null;
  public createdOn!: Date;
  public createdBy!: bigint | null;
  public updatedOn!: Date | null;
  public updatedBy!: bigint | null;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: bigint | null;
}

DesignationMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
     ssoId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "sso_id",
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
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
    modelName: "DesignationMaster",
    tableName: "designation_master",
    timestamps: false,
  }
);

export default DesignationMaster;
