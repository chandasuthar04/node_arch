import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";
import CommonRequestModel from "../common/commonRequestModel";

export class UnitMasterModelDTO extends BaseResponse {
  public filterModel: CommonRequestModel | undefined;
  public description?: string;
}
export class Unit extends Model {
  public id!: number;
  public ssoId!: number;
  public name!: string;
  public description!: string;
  public code!: string;
  public companyCode!: string;
  public createdOn!: Date;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

Unit.init(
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
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    code: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    companyCode: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      field: "company_code",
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
    modelName: "Unit",
    tableName: "unit",
    timestamps: false,
  }
);
