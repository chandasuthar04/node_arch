import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class StateDTO extends BaseResponse { }


export class State extends Model {
  public id!: bigint;
  public countryId!: number;
  public stateCode!: string;
  public name!: string;
  public createdOn!: Date;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

State.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    countryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "country_id"
    },
    stateCode: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "state_code"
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
    modelName: "State",
    tableName: "state",
    timestamps: false,
  }
);

export default State;
