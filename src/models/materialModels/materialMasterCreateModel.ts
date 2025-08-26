import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";

export class MaterialMasterCreate extends Model {
  public ID!: number;
  public PART_NUMBER!: string;
  public MATERIAL_DESCRIPTION!: string;
  public INDUSTRY_SECTOR!: string;
  public MATERIAL_TYPE!: string;
  public PLANT!: string;
  public STORAGE_LOCATION!: string;
  public SALES_ORG!: string;
  public DISTRIBUTION_CHANNEL!: string;
  public BASE_UNIT!: string;
  public MATERIAL_GROUP!: string;
  public EXTERNAL_MATERIAL_GROUP!: string;
  public OLD_MATERIAL_GROUP!: string;
  public DIVISION!: string;
  public GROSS_WEIGHT!: number;
  public NET_WEIGHT!: number;
  public WEIGHT_UNIT!: string;
  public SIZE_DIMENSION!: string;
  public MATERIAL_GROUP_PACKAGING!: string;
  public DOCUMENT_NUMBER!: string;
  public DOCUMENT_TYPE!: string;
  public DOCUMENT_VERSION!: string;
  public PAGE_NUMBER_OF_DOCUMENT!: number;
  public DOCUMENT_CHANGE_NUMBER!: string;
  public PAGE_FORMAT_OF_DOCUMENT!: string;
  public NUMBER_OF_SHEETS!: number;
  public SALES_UNIT!: string;
  public DELIVERING_PLANT!: string;
  public TAX_CLASSIFICATION_1!: string;
  public TAX_CLASSIFICATION_2!: string;
  public TAX_CLASSIFICATION_3!: string;
  public TAX_CLASSIFICATION_4!: string;
  public TAX_CLASSIFICATION_5!: string;
  public TAX_CLASSIFICATION_6!: string;
  public PROD_HIER!: string;
  public MATERIAL_STATISTICS_GROUP!: string;
  public MATERIAL_PRICE_GROUP!: string;
  public ACCOUNT_ASSIGNMENT_GROUP!: string;
  public GEN_ITEM_CATEGORY_GROUP!: string;
  public MATERIAL_GROUP_1!: string;
  public MATERIAL_GROUP_2!: string;
  public MATERIAL_GROUP_3!: string;
  public MATERIAL_GROUP_4!: string;
  public MATERIAL_GROUP_5!: string;
  public ITEM_CATEGORY_GROUP!: string;
  public TRANSPORTATION_GROUP!: string;
  public LOADING_GROUP!: string;
  public MRP_TYPE!: string;
  public REORDER_POINT!: number;
  public PLANNING_TIME_FENCE!: number;
  public MRP_GROUP!: string;
  public MRP_CONTROLLER!: string;
  public LOT_SIZING_PROCEDURE!: string;
  public MINIMUM_LOT_SIZE!: number;
  public ASSEMBLY_SCRAP_PERCENT!: string;
  public PROCUREMENT_TYPE!: string;
  public SPECIAL_PROCUREMENT_TYPE!: string;
  public BACKFLUSH_INDICATOR!: string;
  public ISSUE_STORAGE_LOCATION!: string;
  public INHOUSE_PRODUCTION_TIME!: number;
  public GOODS_RECEIPT_PROCESSING_TIME!: number;
  public SCHEDULING_MARGIN_KEY!: string;
  public PLANNED_DELIVERY_TIME!: number;
  public PPC_PLANNING_CALENDAR!: string;
  public PERIOD_INDICATOR!: string;
  public PLANNING_STRATEGY_GROUP!: string;
  public CONSUMPTION_MODE!: string;
  public CONSUMPTION_PERIOD_FORWARD!: number;
  public CONSUMPTION_PERIOD_BACKWARD!: number;
  public CHECKING_GROUP!: string;
  public ALTERNATIVE_BOM_SELECTION!: string;
  public DEPENDENT_REQUIREMENTS_IND!: string;
  public FORECAST_MODEL!: string;
  public PRODUCTION_SUPERVISOR!: string;
  public MINIMUM_REMAINING_SHELF_LIFE!: string;
  public TOTAL_SHELF_LIFE!: string;
  public PRODUCTION_SCHEDULING_PROFILE!: string;
  public STORAGE_BIN!: string;
  public BATCH_MANAGEMENT_INDICATOR!: string;
  public PROFIT_CENTER!: string;
  public QMIN_PROCUREMENT_ACTIVE!: string;
  public QM_CONTROL_KEY!: string;
  public CERTIFICATE_TYPE!: string;
  public INSPECTION_TYPE!: string;
  public VALUATION_CLASS!: string;
  public VALUATION_CATEGORY!: string;
  public PRICE_CONTROL_INDICATOR!: string;
  public PRICE_UNIT!: number;
  public MOVING_AVERAGE_PRICE!: number;
  public STANDARD_PRICE!: number;
  public MATERIAL_PRICE_DETERMINATION!: string;
  public DO_NOT_COST!: string;
  public MATERIAL_IS_COSTED!: string;
  public ORIGIN_GROUP!: string;
  public MATERIAL_RELATED_ORIGIN!: string;
  public COSTING_OVERHEAD_GROUP!: string;
  public VARIANCE_KEY!: string;
  public ALTERNATIVE_UNIT_1!: string;
  public NUMERATOR_1!: number;
  public DENOMINATOR_1!: number;
  public ALTERNATIVE_UNIT_2!: string;
  public NUMERATOR_2!: number;
  public DENOMINATOR_2!: number;
  public ALTERNATIVE_UNIT_3!: string;
  public NUMERATOR_3!: number;
  public DENOMINATOR_3!: number;
  public ALTERNATIVE_UNIT_4!: string;
  public NUMERATOR_4!: number;
  public DENOMINATOR_4!: number;
  public ALTERNATIVE_UNIT_5!: string;
  public NUMERATOR_5!: number;
  public DENOMINATOR_5!: number;
  public ALTERNATIVE_UNIT_6!: string;
  public NUMERATOR_6!: number;
  public DENOMINATOR_6!: number;
  public BASIC_MATERIAL!: string;
  public PRODUCTION_UNIT!: string;
  public CLASS_TYPE!: string;
  public CLASS_NUMBER!: string;
  public PURCHASE_ORDER_UNIT!: string;
  public MAXIMUM_STOCK_LEVEL!: number;
  public ROUNDING_VALUE!: number;
  public SERIAL_NUMBER_PROFILE!: string;
  public MANUFACTURER_PART_NUMBER!: string;
  public TAX_CLASS_6!: string;
  public TAX_CLASS_7!: string;
  public TAX_CLASS_8!: string;
  public TAX_CLASS_9!: string;
  public Z_COUNTER!: string;
  public PURCHASE_VALUE_KEY!: string;
  public CONTROL_CODE!: string;
  public PRICING_REFERENCE_MATERIAL!: string;
  public INDUSTRY_STANDARD_DESCRIPTION!: string;
  public IND_STANDARD_DESCRIPTION!: string;
  public LONG_MATERIAL_DESCRIPTION!: string;
  public SAFETY_STOCK!: number;
  public VALUATION_TYPE!: string;
  public HSN_CODE!: string;
}

MaterialMasterCreate.init(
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
    MATERIAL_DESCRIPTION: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "material_description",
    },
    INDUSTRY_SECTOR: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "industry_sector",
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
    BASE_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "base_unit",
    },
    MATERIAL_GROUP: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "material_group",
    },
    EXTERNAL_MATERIAL_GROUP: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "external_material_group",
    },
    OLD_MATERIAL_GROUP: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "old_material_group",
    },
    DIVISION: { type: DataTypes.TEXT, allowNull: true, field: "division" },
    GROSS_WEIGHT: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "gross_weight",
    },
    NET_WEIGHT: { type: DataTypes.FLOAT, allowNull: true, field: "net_weight" },
    WEIGHT_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "weight_unit",
    },
    SIZE_DIMENSION: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "size_dimension",
    },
    MATERIAL_GROUP_PACKAGING: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "material_group_packaging",
    },
    DOCUMENT_NUMBER: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "document_number",
    },
    DOCUMENT_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "document_type",
    },
    DOCUMENT_VERSION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "document_version",
    },
    PAGE_NUMBER_OF_DOCUMENT: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "page_number_of_document",
    },
    DOCUMENT_CHANGE_NUMBER: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "document_change_number",
    },
    PAGE_FORMAT_OF_DOCUMENT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "page_format_of_document",
    },
    NUMBER_OF_SHEETS: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "number_of_sheets",
    },
    SALES_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "sales_unit",
    },
    DELIVERING_PLANT: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "delivering_plant",
    },
    TAX_CLASSIFICATION_1: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_1",
    },
    TAX_CLASSIFICATION_2: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_2",
    },
    TAX_CLASSIFICATION_3: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_3",
    },
    TAX_CLASSIFICATION_4: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_4",
    },
    TAX_CLASSIFICATION_5: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_5",
    },
    TAX_CLASSIFICATION_6: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_classification_6",
    },
    PROD_HIER: { type: DataTypes.TEXT, allowNull: true, field: "prod_hier" },
    MATERIAL_STATISTICS_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_statistics_group",
    },
    MATERIAL_PRICE_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_price_group",
    },
    ACCOUNT_ASSIGNMENT_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "account_assignment_group",
    },
    GEN_ITEM_CATEGORY_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "gen_item_category_group",
    },
    MATERIAL_GROUP_1: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_group_1",
    },
    MATERIAL_GROUP_2: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_group_2",
    },
    MATERIAL_GROUP_3: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_group_3",
    },
    MATERIAL_GROUP_4: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_group_4",
    },
    MATERIAL_GROUP_5: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_group_5",
    },
    ITEM_CATEGORY_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "item_category_group",
    },
    TRANSPORTATION_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "transportation_group",
    },
    LOADING_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "loading_group",
    },
    MRP_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "mrp_type",
    },
    REORDER_POINT: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "reorder_point",
    },
    PLANNING_TIME_FENCE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "planning_time_fence",
    },
    MRP_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "mrp_group",
    },
    MRP_CONTROLLER: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "mrp_controller",
    },
    LOT_SIZING_PROCEDURE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "lot_sizing_procedure",
    },
    MINIMUM_LOT_SIZE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "minimum_lot_size",
    },
    ASSEMBLY_SCRAP_PERCENT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "assembly_scrap_percent",
    },
    PROCUREMENT_TYPE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "procurement_type",
    },
    SPECIAL_PROCUREMENT_TYPE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "special_procurement_type",
    },
    BACKFLUSH_INDICATOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "backflush_indicator",
    },
    ISSUE_STORAGE_LOCATION: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "issue_storage_location",
    },
    INHOUSE_PRODUCTION_TIME: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "inhouse_production_time",
    },
    GOODS_RECEIPT_PROCESSING_TIME: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "goods_receipt_processing_time",
    },
    SCHEDULING_MARGIN_KEY: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "scheduling_margin_key",
    },
    PLANNED_DELIVERY_TIME: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "planned_delivery_time",
    },
    PPC_PLANNING_CALENDAR: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "ppc_planning_calendar",
    },
    PERIOD_INDICATOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "period_indicator",
    },
    PLANNING_STRATEGY_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "planning_strategy_group",
    },
    CONSUMPTION_MODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "consumption_mode",
    },
    CONSUMPTION_PERIOD_FORWARD: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "consumption_period_forward",
    },
    CONSUMPTION_PERIOD_BACKWARD: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "consumption_period_backward",
    },
    CHECKING_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "checking_group",
    },
    ALTERNATIVE_BOM_SELECTION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_bom_selection",
    },
    DEPENDENT_REQUIREMENTS_IND: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "dependent_requirements_ind",
    },
    FORECAST_MODEL: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "forecast_model",
    },
    PRODUCTION_SUPERVISOR: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "production_supervisor",
    },
    MINIMUM_REMAINING_SHELF_LIFE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "minimum_remaining_shelf_life",
    },
    TOTAL_SHELF_LIFE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "total_shelf_life",
    },
    PRODUCTION_SCHEDULING_PROFILE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "production_scheduling_profile",
    },
    STORAGE_BIN: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "storage_bin",
    },
    BATCH_MANAGEMENT_INDICATOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "batch_management_indicator",
    },
    PROFIT_CENTER: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "profit_center",
    },
    QMIN_PROCUREMENT_ACTIVE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "qmin_procurement_active",
    },
    QM_CONTROL_KEY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "qm_control_key",
    },
    CERTIFICATE_TYPE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "certificate_type",
    },
    INSPECTION_TYPE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "inspection_type",
    },
    VALUATION_CLASS: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "valuation_class",
    },
    VALUATION_CATEGORY: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "valuation_category",
    },
    PRICE_CONTROL_INDICATOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "price_control_indicator",
    },
    PRICE_UNIT: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "price_unit",
    },
    MOVING_AVERAGE_PRICE: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "moving_average_price",
    },
    STANDARD_PRICE: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "standard_price",
    },
    MATERIAL_PRICE_DETERMINATION: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_price_determination",
    },
    DO_NOT_COST: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "do_not_cost",
    },
    MATERIAL_IS_COSTED: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_is_costed",
    },
    ORIGIN_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "origin_group",
    },
    MATERIAL_RELATED_ORIGIN: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "material_related_origin",
    },
    COSTING_OVERHEAD_GROUP: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "costing_overhead_group",
    },
    VARIANCE_KEY: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "variance_key",
    },
    ALTERNATIVE_UNIT_1: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_1",
    },
    NUMERATOR_1: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_1",
    },
    DENOMINATOR_1: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_1",
    },
    ALTERNATIVE_UNIT_2: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_2",
    },
    NUMERATOR_2: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_2",
    },
    DENOMINATOR_2: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_2",
    },
    ALTERNATIVE_UNIT_3: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_3",
    },
    NUMERATOR_3: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_3",
    },
    DENOMINATOR_3: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_3",
    },
    ALTERNATIVE_UNIT_4: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_4",
    },
    NUMERATOR_4: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_4",
    },
    DENOMINATOR_4: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_4",
    },
    ALTERNATIVE_UNIT_5: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_5",
    },
    NUMERATOR_5: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_5",
    },
    DENOMINATOR_5: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_5",
    },
    ALTERNATIVE_UNIT_6: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "alternative_unit_6",
    },
    NUMERATOR_6: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_6",
    },
    DENOMINATOR_6: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_6",
    },
    BASIC_MATERIAL: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "basic_material",
    },
    PRODUCTION_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "production_unit",
    },
    CLASS_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "class_type",
    },
    CLASS_NUMBER: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "class_number",
    },
    PURCHASE_ORDER_UNIT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "purchase_order_unit",
    },
    MAXIMUM_STOCK_LEVEL: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "maximum_stock_level",
    },
    ROUNDING_VALUE: {
      type: DataTypes.FLOAT,
      allowNull: true,
      field: "rounding_value",
    },
    SERIAL_NUMBER_PROFILE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "serial_number_profile",
    },
    MANUFACTURER_PART_NUMBER: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "manufacturer_part_number",
    },
    TAX_CLASS_6: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_class_6",
    },
    TAX_CLASS_7: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_class_7",
    },
    TAX_CLASS_8: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_class_8",
    },
    TAX_CLASS_9: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "tax_class_9",
    },
    Z_COUNTER: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "z_counter",
    },
    PURCHASE_VALUE_KEY: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "purchase_value_key",
    },
    CONTROL_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "control_code",
    },
    PRICING_REFERENCE_MATERIAL: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "pricing_reference_material",
    },
    INDUSTRY_STANDARD_DESCRIPTION: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "industry_standard_description",
    },
    IND_STANDARD_DESCRIPTION: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "ind_standard_description",
    },
    LONG_MATERIAL_DESCRIPTION: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "long_material_description",
    },
    SAFETY_STOCK: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "safety_stock",
    },
    VALUATION_TYPE: {
      type: DataTypes.STRING(30),
      allowNull: true,
      field: "valuation_type",
    },
    HSN_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "hsn_code",
    },
  },
  {
    sequelize,
    modelName: "MaterialMasterCreate",
    tableName: "material_master_create",
    timestamps: false,
  }
);

export default MaterialMasterCreate;
