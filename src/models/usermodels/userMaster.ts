import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";
import CommonRequestModel from "../common/commonRequestModel";

export class UserMasterModelDTO extends BaseResponse {
  public filterModel: CommonRequestModel | undefined;
}

export class UserMaster extends Model {
  public id!: number; // DB: user_id
  public userType!: number;
  public fullName!: string;
  // public empCode?: string;
  public emailId!: string;
  public mobileNo!: string;
  public password!: string;
  public gender?: string;
  public empCode?: string;
  public previousPassword?: string;
  // unitName?: string;
  public isMaster!: number;
  public createdOn?: Date;
  public createdBy?: number;
  public updatedOn?: Date;
  public updatedBy?: number;
  public isDeleted!: number;
  public deletedOn?: Date;
  public deletedBy?: number;
  public userToken?: string;
  public tokenExpiry?: Date;
  public designation_id?: number;
  // public roleUniqueId?: string;
  public department_id?: number;
  // public gate_id?: number;
  // public unit_id?: number;
  public fcmToken?: String | null;
  public userModuleRoles?: any; // This will be populated by associations
  public roleId?: number;
  public ssoId?: number;
}

UserMaster.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    userType: {
      type: DataTypes.SMALLINT,
      defaultValue: 0,
      field: "user_type",
    },
    roleId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "roleId",
    },
    ssoId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "sso_id",
    },
 
    fullName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: "full_name",
    },
    empCode: {
      type: DataTypes.STRING(512),
      allowNull: true,
      field: "emp_code",
    },
    fcmToken: {
      type: DataTypes.STRING(512),
      allowNull: true,
      defaultValue: null,
      field: "fcmToken",
    },
    designation_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "designation_id",
    },
    department_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: "department_id",
    },
    emailId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: "email_id",
      unique: true,
    },
    mobileNo: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "mobile_number",
      unique: true,
    },
    password: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    gender: {
      type: DataTypes.STRING(11),
      allowNull: true,
      field: "gender",
    },
    previousPassword: {
      type: DataTypes.STRING(200),
      field: "previous_password",
    },
    // designationName: {
    //   type: DataTypes.STRING,
    //   allowNull: true,
    //   field: "designation_name"  // maps to SQL column
    // },

    isMaster: {
      type: DataTypes.SMALLINT,
      allowNull: true,
      defaultValue: 0,
      field: "is_master",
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
    userToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "user_token",
    },
    tokenExpiry: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "token_expiry",
    },
  },
  {
    sequelize,
    modelName: "UserMaster",
    tableName: "user_master",
    timestamps: false,
  }
);
