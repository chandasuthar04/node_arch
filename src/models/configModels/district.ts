import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class DistrictDTO extends BaseResponse { }


export class District extends Model {
  public id!: bigint;
  public stateId!: number;
  public countryId!: number;
  public name!: string;
  public createdOn!: Date;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

District.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    stateId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "state_id"
    },
    countryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "country_id"
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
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
    modelName: "District",
    tableName: "district",
    timestamps: false,
  }
);

export default District;
