import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

export class MaterialMaster extends Model {
  public ID!: number;
  public PART_NUMBER!: string;
  public MATERIAL_TYPE!: string;
  public PLANT!: string;
  public STORAGE_LOCATION!: string;
  public SALES_ORG!: string;
  public DISTRIBUTION_CHANNEL!: string;
  public MATERIAL_DESCRIPTION!: string;
  public BASE_UNIT!: string;
  public MATERIAL_GROUP!: string;
  public EXTERNAL_MATERIAL_GROUP!: string;
  public PROFIT_CENTER!: string;
  public HSN_CODE!: string;
  public LONG_MATERIAL_DESCRIPTION!: string;
  public VALUATION_TYPE!: string;
}

MaterialMaster.init(
  {
    ID: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "id",
    },
    PART_NUMBER: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "part_number",
    },
    MATERIAL_TYPE: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "material_type",
    },
    PLANT: { type: DataTypes.STRING(20), allowNull: true, field: "plant" },
    STORAGE_LOCATION: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "storage_location",
    },
    SALES_ORG: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "sales_org",
    },
    DISTRIBUTION_CHANNEL: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "distribution_channel",
    },
    MATERIAL_DESCRIPTION: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "material_description",
    },
    BASE_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "base_unit",
    },
    MATERIAL_GROUP: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "material_group",
    },
    EXTERNAL_MATERIAL_GROUP: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "external_material_group",
    },
    PROFIT_CENTER: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "profit_center",
    },
    HSN_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "hsn_code",
    },
    LONG_MATERIAL_DESCRIPTION: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      field: "long_material_description",
    },
    VALUATION_TYPE: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "valuation_type",
    },
  },
  {
    sequelize,
    modelName: "MaterialMaster",
    tableName: "material_master",
    timestamps: false,
  }
);

export default MaterialMaster;
