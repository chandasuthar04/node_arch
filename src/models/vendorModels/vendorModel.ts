import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

export class VendorMaster extends Model {
  public ID!: number;
  public MATERIAL_TYPE!: string;
  public PLANT_COMPANY_CODE!: string;
  public GROUPING!: string;
  public MSME_ENTERPRISES_TYPE!: string;
  public MAJOR_ACTIVITY!: string;
  public UDHYAM_REGISTRATION_NO!: string;
  public VENDOR_NAME!: string;
  public SEARCH_TERM!: string;
  public STREET2!: string;
  public STREET3!: string;
  public STREET_HOUSE_NUMBER!: string;
  public STREET4!: string;
  public CITY!: string;
  public POSTAL_CODE!: string;
  public STATE!: string;
  public COUNTRY!: string;
  public CONTACT_PERSON_NAME!: string;
  public TELEPHONE_NUMBER!: string;
  public MOBILE_NO1!: string;
  public EMAIL_ID1!: string;
  public EMAIL_ID2!: string;
  public GSTIN!: string;
  public PAN!: string;
  public ACCOUNT_HOLDER_NAME!: string;
  public BANK_ADDRESS!: string;
  public BANK_ACCOUNT_NO!: string;
  public IFSC!: string;
}

VendorMaster.init(
  {
    ID: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "id",
    },
    MATERIAL_TYPE: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "material_type",
    },
    PLANT_COMPANY_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "plant_company_code",
    },
    GROUPING: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "grouping",
    },
    MSME_ENTERPRISES_TYPE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "msme_enterprises_type",
    },
    MAJOR_ACTIVITY: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "major_activity",
    },
    UDHYAM_REGISTRATION_NO: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "udhyam_registration_no",
    },
    VENDOR_NAME: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "vendor_name",
    },
    SEARCH_TERM: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "search_term",
    },
    STREET2: { type: DataTypes.STRING(100), allowNull: true, field: "street2" },
    STREET3: { type: DataTypes.STRING(100), allowNull: true, field: "street3" },
    STREET_HOUSE_NUMBER: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "street_house_number",
    },
    STREET4: { type: DataTypes.STRING(100), allowNull: true, field: "street4" },
    CITY: { type: DataTypes.STRING(50), allowNull: true, field: "city" },
    POSTAL_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "postal_code",
    },
    STATE: { type: DataTypes.STRING(50), allowNull: true, field: "state" },
    COUNTRY: { type: DataTypes.STRING(50), allowNull: true, field: "country" },
    CONTACT_PERSON_NAME: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "contact_person_name",
    },
    TELEPHONE_NUMBER: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "telephone_number",
    },
    MOBILE_NO1: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "mobile_no1",
    },
    EMAIL_ID1: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "email_id1",
    },
    EMAIL_ID2: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "email_id2",
    },
    GSTIN: { type: DataTypes.STRING(20), allowNull: true, field: "gstin" },
    PAN: { type: DataTypes.STRING(20), allowNull: true, field: "pan" },
    ACCOUNT_HOLDER_NAME: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "account_holder_name",
    },
    BANK_ADDRESS: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: "bank_address",
    },
    BANK_ACCOUNT_NO: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "bank_account_no",
    },
    IFSC: { type: DataTypes.STRING(20), allowNull: true, field: "ifsc" },
  },
  {
    sequelize,
    modelName: "VendorMaster",
    tableName: "vendor_master",
    timestamps: false,
  }
);

export default VendorMaster;
