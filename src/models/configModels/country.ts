import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class CountryDTO extends BaseResponse { }

export class Country extends Model {
  public id!: bigint;
  public countryCode!: number;
  public name!: string;
  public shortName!: string;
  public createdOn!: Date;
  public createdBy!: number;
  public updatedOn!: Date | null;
  public updatedBy!: number;
  public isDeleted!: number;
  public deletedOn!: Date | null;
  public deletedBy!: number;
}

Country.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    countryCode: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "country_code"
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    shortName: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "short_name"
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
    modelName: "Country",
    tableName: "country",
    timestamps: false,
  }
);

export default Country;
