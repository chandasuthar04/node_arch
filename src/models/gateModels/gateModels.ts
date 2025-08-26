import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class GateMasterDTO extends BaseResponse {
 public  filterModel?:any
}

export class GateMaster extends Model {
  public id!: bigint;
  public name!: string;
  public code!: string;
  public description!: string;
  public createdon!: Date;
  public createdby!: number;
  public updatedon!: Date | null;
  public updatedby!: number;
  public isdeleted!: number;
  public deletedon!: Date | null;
  public deletedby!: number;
}

GateMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "id",
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "name",
    },
    code: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "code",
    },
    description: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      field: "description",
    },   
    createdon: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "created_on"
    },
    createdby: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "created_by"
    },
    updatedon: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "updated_on"
    },
    updatedby: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "updated_by"
    },
    isdeleted: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      field: "is_deleted",
    },
    deletedon: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "deleted_on"
    },
    deletedby: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: "deleted_by"
    },
  },
  {
    sequelize,
    modelName: "GateMaster",
    tableName: "gate_master",
    timestamps: false,
  }
);

export default GateMaster;
