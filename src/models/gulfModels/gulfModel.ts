import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../database/db";
import BaseResponse from "../common/baseResponse";

export class GulfMaterialDTO extends BaseResponse {
  public filterModel?: any;
}

export class GulfMaterialMaster extends Model {
  public ID!: number;
  public MATERIAL!: string;
  public INDUSTRY_SECTOR!: string;
  public MATERIAL_TYPE!: string;
  public PLANT!: string;
  public STORAGE_LOCATION!: string;
  public VALUATION_TYPE!: string;
  public SALES_ORGANIZATION!: string;
  public DISTRIBUTION_CHANNEL!: string;
  public MATERIAL_DESCRIPTION_SHORT!: string;
  public MATERIAL_DESCRIPTION_LONG!: string;
  public BASE_UNIT!: string;
  public MATERIAL_GROUP!: string;
  public EXTERNAL_MATERIAL_GROUP!: string;
  public OLD_MATERIAL_CODE!: string;
  public DIVISION!: string;
  public GROSS_WEIGHT!: number;
  public NET_WEIGHT!: number;
  public WEIGHT_UNIT!: string;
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
  public TAX_CLASSIFICATION_MATERIAL_1!: string;
  public TAX_CLASSIFICATION_MATERIAL_2!: string;
  public TAX_CLASSIFICATION_MATERIAL_3!: string;
  public TAX_CLASSIFICATION_MATERIAL_4!: string;
  public TAX_CLASSIFICATION_MATERIAL_5!: string;
  public TAX_CLASSIFICATION_MATERIAL_6!: string;
  public PRODUCT_HIERARCHY!: string;
  public MATERIAL_STATISTICS_GROUP!: string;
  public MATERIAL_PRICE_GROUP!: string;
  public ACCOUNT_ASSIGNMENT_GROUP!: string;
  public ITEM_CATEGORY_GROUP!: string;
  public MATERIAL_GROUP_1!: string;
  public MATERIAL_GROUP_2!: string;
  public MATERIAL_GROUP_3!: string;
  public MATERIAL_GROUP_4!: string;
  public MATERIAL_GROUP_5!: string;
  public TRANSPORTATION_GROUP!: string;
  public LOADING_GROUP!: string;
  public MRP_TYPE!: string;
  public REORDER_POINT!: number;
  public PLANNING_TIME_FENCE!: number;
  public MRP_GROUP!: string;
  public MRP_CONTROLLER!: string;
  public LOT_SIZING_PROCEDURE!: string;
  public MINIMUM_LOT_SIZE!: number;
  public ASSEMBLY_SCRAP_PERCENT!: number;
  public PROCUREMENT_TYPE!: string;
  public SPECIAL_PROCUREMENT_TYPE!: string;
  public BACKFLUSH_INDICATOR!: string;
  public ISSUE_STORAGE_LOCATION!: string;
  public IN_HOUSE_PRODUCTION_TIME!: number;
  public GOODS_RECEIPT_PROCESSING_TIME!: number;
  public SCHEDULING_MARGIN_KEY!: string;
  public PLANNED_DELIVERY_TIME_DAYS!: number;
  public PPC_PLANNING_CALENDAR!: string;
  public PERIOD_INDICATOR!: string;
  public PLANNING_STRATEGY_GROUP!: string;
  public CONSUMPTION_MODE!: string;
  public CONSUMPTION_PERIOD_FORWARD!: number;
  public CONSUMPTION_PERIOD_BACKWARD!: number;
  public AVAILABILITY_CHECK_GROUP!: string;
  public ALTERNATIVE_BOM_SELECTION!: string;
  public DEPENDENT_REQUIREMENTS_IND!: string;
  public FORECAST_MODEL!: string;
  public PRODUCTION_SUPERVISOR!: string;
  public MINIMUM_REMAINING_SHELF_LIFE!: number;
  public TOTAL_SHELF_LIFE!: number;
  public PRODUCTION_SCHEDULING_PROFILE!: string;
  public STORAGE_BIN!: string;
  public BATCH_MANAGEMENT_INDICATOR!: string;
  public PROFIT_CENTER!: string;
  public QM_PROCUREMENT_ACTIVE!: string;
  public QM_CONTROL_KEY!: string;
  public CERTIFICATE_TYPE!: string;
  public VALUATION_CLASS!: string;
  public VALUATION_CAT!: string;
  public PRICE_CONTROL_INDICATOR!: string;
  public PRICE_UNIT!: string;
  public MOVING_AVERAGE_PRICE!: number;
  public STANDARD_PRICE!: number;
  public MATERIAL_PRICE_DETERMINATION!: string;
  public DO_NOT_COST!: string;
  public COSTED_WITH_QUANTITY_STRUCTURE!: string;
  public ORIGIN_GROUP!: string;
  public MATERIAL_RELATED_ORIGIN!: string;
  public COSTING_OVERHEAD_GROUP!: string;
  public VARIANCE_KEY!: string;
  public ALTERNATIVE_UNIT_1!: string;
  public NUMERATOR_CONVERSION_1!: number;
  public DENOMINATOR_CONVERSION_1!: number;
  public ALTERNATIVE_UNIT_2!: string;
  public NUMERATOR_CONVERSION_2!: number;
  public DENOMINATOR_CONVERSION_2!: number;
  public ALTERNATIVE_UNIT_3!: string;
  public NUMERATOR_CONVERSION_3!: number;
  public DENOMINATOR_CONVERSION_3!: number;
  public ALTERNATIVE_UNIT_4!: string;
  public NUMERATOR_CONVERSION_4!: number;
  public DENOMINATOR_CONVERSION_4!: number;
  public ALTERNATIVE_UNIT_5!: string;
  public NUMERATOR_CONVERSION_5!: number;
  public DENOMINATOR_CONVERSION_5!: number;
  public BASIC_MATERIAL!: string;
  public INSPECTION_TYPE!: string;
  public PRODUCTION_UNIT!: string;
  public CLASS_TYPE!: string;
  public CLASS_NUMBER!: string;
  public PURCHASE_ORDER_UNIT!: string;
  public MAXIMUM_STOCK_LEVEL!: number;
  public ROUNDING_VALUE_PO_QTY!: number;
  public SERIAL_NUMBER_PROFILE!: string;
  public MANUFACTURER_PART_NUMBER!: string;
  public TAXCLASS_7!: string;
  public TAXCLASS_8!: string;
  public TAXCLASS_9!: string;
  public ZCOUNTER!: number;
  public PURCHASE_VALUE_KEY!: string;
  public CONTROL_CODE!: string;
  public PRICING_REFERENCE_MATERIAL!: string;
  public INDUSTRY_STANDARD_DESCRIPTION!: string;
  public FABRIC_WIDTH!: number;
  public FINISH_EPI!: number;
  public FINISH_PPI!: number;
  public FABRIC_PDFD!: string;
  public FABRIC_SUSH!: string;
  public WEIGHT_PER_METER!: number;
  public VLOSS_PERCENT!: number;
  public FABRIC_CATEGORY!: string;
  public FABRIC_GROUP!: string;
  public RUNNING_FLAG!: string;
  public FABRIC_TYPE!: string;
  public FRCK_CONV_FLAG!: string;
  public CONTENTS!: string;
  public MATDESC!: string;
  public FABRIC_WIDTHC!: number;
  public COUNTRY_OF_ORIGIN!: string;
  public CRITICAL_PART!: string;
  public ABC_INDICATOR!: string;
  public COSTING_LOT_SIZE!: number;
  public REEDSPACE_001!: number;
  public REED_001!: number;
  public FABRIC_PDFD_001!: string;
  public FABRIC_SUSH_001!: string;
  public WEIGHT_PER_METER_001!: number;
  public GREY_EPI_001!: number;
  public GREY_PPI_001!: number;
  public FABRIC_TYPE_001!: string;
  public FABRIC_TYPE_002!: string;
}

GulfMaterialMaster.init(
  {
    ID: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      field: "id",
    },
    MATERIAL: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "material",
    },
    INDUSTRY_SECTOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "industry_sector",
    },
    MATERIAL_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_type",
    },
    PLANT: { type: DataTypes.STRING(10), allowNull: true, field: "plant" },
    STORAGE_LOCATION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "storage_location",
    },
    VALUATION_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "valuation_type",
    },
    SALES_ORGANIZATION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "sales_organization",
    },
    DISTRIBUTION_CHANNEL: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "distribution_channel",
    },
    MATERIAL_DESCRIPTION_SHORT: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "material_description_short",
    },
    MATERIAL_DESCRIPTION_LONG: {
      type: DataTypes.STRING(1000),
      allowNull: true,
      field: "material_description_long",
    },
    BASE_UNIT: { type: DataTypes.CHAR(3), allowNull: true, field: "base_unit" },
    MATERIAL_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group",
    },
    EXTERNAL_MATERIAL_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "external_material_group",
    },
    OLD_MATERIAL_CODE: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: "old_material_code",
    },
    DIVISION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "division",
    },
    GROSS_WEIGHT: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: true,
      field: "gross_weight",
    },
    NET_WEIGHT: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: true,
      field: "net_weight",
    },
    WEIGHT_UNIT: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "weight_unit",
    },
    MATERIAL_GROUP_PACKAGING: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_packaging",
    },
    DOCUMENT_NUMBER: {
      type: DataTypes.STRING(20),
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
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "sales_unit",
    },
    DELIVERING_PLANT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "delivering_plant",
    },
    TAX_CLASSIFICATION_MATERIAL_1: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_1",
    },
    TAX_CLASSIFICATION_MATERIAL_2: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_2",
    },
    TAX_CLASSIFICATION_MATERIAL_3: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_3",
    },
    TAX_CLASSIFICATION_MATERIAL_4: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_4",
    },
    TAX_CLASSIFICATION_MATERIAL_5: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_5",
    },
    TAX_CLASSIFICATION_MATERIAL_6: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "tax_classification_material_6",
    },
    PRODUCT_HIERARCHY: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "product_hierarchy",
    },
    MATERIAL_STATISTICS_GROUP: {
      type: DataTypes.CHAR(2),
      allowNull: true,
      field: "material_statistics_group",
    },
    MATERIAL_PRICE_GROUP: {
      type: DataTypes.CHAR(2),
      allowNull: true,
      field: "material_price_group",
    },
    ACCOUNT_ASSIGNMENT_GROUP: {
      type: DataTypes.CHAR(2),
      allowNull: true,
      field: "account_assignment_group",
    },
    ITEM_CATEGORY_GROUP: {
      type: DataTypes.CHAR(2),
      allowNull: true,
      field: "item_category_group",
    },
    MATERIAL_GROUP_1: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_1",
    },
    MATERIAL_GROUP_2: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_2",
    },
    MATERIAL_GROUP_3: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_3",
    },
    MATERIAL_GROUP_4: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_4",
    },
    MATERIAL_GROUP_5: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_group_5",
    },
    TRANSPORTATION_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "transportation_group",
    },
    LOADING_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "loading_group",
    },
    MRP_TYPE: { type: DataTypes.CHAR(2), allowNull: true, field: "mrp_type" },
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
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "mrp_group",
    },
    MRP_CONTROLLER: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "mrp_controller",
    },
    LOT_SIZING_PROCEDURE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "lot_sizing_procedure",
    },
    MINIMUM_LOT_SIZE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "minimum_lot_size",
    },
    ASSEMBLY_SCRAP_PERCENT: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      field: "assembly_scrap_percent",
    },
    PROCUREMENT_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "procurement_type",
    },
    SPECIAL_PROCUREMENT_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "special_procurement_type",
    },
    BACKFLUSH_INDICATOR: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "backflush_indicator",
    },
    ISSUE_STORAGE_LOCATION: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "issue_storage_location",
    },
    IN_HOUSE_PRODUCTION_TIME: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "in_house_production_time",
    },
    GOODS_RECEIPT_PROCESSING_TIME: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "goods_receipt_processing_time",
    },
    SCHEDULING_MARGIN_KEY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "scheduling_margin_key",
    },
    PLANNED_DELIVERY_TIME_DAYS: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "planned_delivery_time_days",
    },
    PPC_PLANNING_CALENDAR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "ppc_planning_calendar",
    },
    PERIOD_INDICATOR: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "period_indicator",
    },
    PLANNING_STRATEGY_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "planning_strategy_group",
    },
    CONSUMPTION_MODE: {
      type: DataTypes.CHAR(1),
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
    AVAILABILITY_CHECK_GROUP: {
      type: DataTypes.CHAR(2),
      allowNull: true,
      field: "availability_check_group",
    },
    ALTERNATIVE_BOM_SELECTION: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "alternative_bom_selection",
    },
    DEPENDENT_REQUIREMENTS_IND: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "dependent_requirements_ind",
    },
    FORECAST_MODEL: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "forecast_model",
    },
    PRODUCTION_SUPERVISOR: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "production_supervisor",
    },
    MINIMUM_REMAINING_SHELF_LIFE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "minimum_remaining_shelf_life",
    },
    TOTAL_SHELF_LIFE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "total_shelf_life",
    },
    PRODUCTION_SCHEDULING_PROFILE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "production_scheduling_profile",
    },
    STORAGE_BIN: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "storage_bin",
    },
    BATCH_MANAGEMENT_INDICATOR: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "batch_management_indicator",
    },
    PROFIT_CENTER: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "profit_center",
    },
    QM_PROCUREMENT_ACTIVE: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "qm_procurement_active",
    },
    QM_CONTROL_KEY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "qm_control_key",
    },
    CERTIFICATE_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "certificate_type",
    },
    VALUATION_CLASS: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "valuation_class",
    },
    VALUATION_CAT: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "valuation_cat",
    },
    PRICE_CONTROL_INDICATOR: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "price_control_indicator",
    },
    PRICE_UNIT: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "price_unit",
    },
    MOVING_AVERAGE_PRICE: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: true,
      field: "moving_average_price",
    },
    STANDARD_PRICE: {
      type: DataTypes.DECIMAL(15, 3),
      allowNull: true,
      field: "standard_price",
    },
    MATERIAL_PRICE_DETERMINATION: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "material_price_determination",
    },
    DO_NOT_COST: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "do_not_cost",
    },
    COSTED_WITH_QUANTITY_STRUCTURE: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "costed_with_quantity_structure",
    },
    ORIGIN_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "origin_group",
    },
    MATERIAL_RELATED_ORIGIN: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "material_related_origin",
    },
    COSTING_OVERHEAD_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "costing_overhead_group",
    },
    VARIANCE_KEY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "variance_key",
    },
    ALTERNATIVE_UNIT_1: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "alternative_unit_1",
    },
    NUMERATOR_CONVERSION_1: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_conversion_1",
    },
    DENOMINATOR_CONVERSION_1: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_conversion_1",
    },
    ALTERNATIVE_UNIT_2: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "alternative_unit_2",
    },
    NUMERATOR_CONVERSION_2: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_conversion_2",
    },
    DENOMINATOR_CONVERSION_2: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_conversion_2",
    },
    ALTERNATIVE_UNIT_3: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "alternative_unit_3",
    },
    NUMERATOR_CONVERSION_3: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_conversion_3",
    },
    DENOMINATOR_CONVERSION_3: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_conversion_3",
    },
    ALTERNATIVE_UNIT_4: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "alternative_unit_4",
    },
    NUMERATOR_CONVERSION_4: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_conversion_4",
    },
    DENOMINATOR_CONVERSION_4: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_conversion_4",
    },
    ALTERNATIVE_UNIT_5: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "alternative_unit_5",
    },
    NUMERATOR_CONVERSION_5: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "numerator_conversion_5",
    },
    DENOMINATOR_CONVERSION_5: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "denominator_conversion_5",
    },
    BASIC_MATERIAL: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "basic_material",
    },
    INSPECTION_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "inspection_type",
    },
    PRODUCTION_UNIT: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "production_unit",
    },
    CLASS_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "class_type",
    },
    CLASS_NUMBER: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "class_number",
    },
    PURCHASE_ORDER_UNIT: {
      type: DataTypes.CHAR(3),
      allowNull: true,
      field: "purchase_order_unit",
    },
    MAXIMUM_STOCK_LEVEL: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "maximum_stock_level",
    },
    ROUNDING_VALUE_PO_QTY: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "rounding_value_po_qty",
    },
    SERIAL_NUMBER_PROFILE: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "serial_number_profile",
    },
    MANUFACTURER_PART_NUMBER: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "manufacturer_part_number",
    },
    TAXCLASS_7: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "taxclass_7",
    },
    TAXCLASS_8: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "taxclass_8",
    },
    TAXCLASS_9: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "taxclass_9",
    },
    ZCOUNTER: { type: DataTypes.INTEGER, allowNull: true, field: "zcounter" },
    PURCHASE_VALUE_KEY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "purchase_value_key",
    },
    CONTROL_CODE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "control_code",
    },
    PRICING_REFERENCE_MATERIAL: {
      type: DataTypes.STRING(18),
      allowNull: true,
      field: "pricing_reference_material",
    },
    INDUSTRY_STANDARD_DESCRIPTION: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "industry_standard_description",
    },
    FABRIC_WIDTH: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      field: "fabric_width",
    },
    FINISH_EPI: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "finish_epi",
    },
    FINISH_PPI: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "finish_ppi",
    },
    FABRIC_PDFD: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_pdfd",
    },
    FABRIC_SUSH: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_sush",
    },
    WEIGHT_PER_METER: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      field: "weight_per_meter",
    },
    VLOSS_PERCENT: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      field: "vloss_percent",
    },
    FABRIC_CATEGORY: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_category",
    },
    FABRIC_GROUP: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_group",
    },
    RUNNING_FLAG: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "running_flag",
    },
    FABRIC_TYPE: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_type",
    },
    FRCK_CONV_FLAG: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "frck_conv_flag",
    },
    CONTENTS: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: "contents",
    },
    MATDESC: { type: DataTypes.STRING(255), allowNull: true, field: "matdesc" },
    FABRIC_WIDTHC: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      field: "fabric_widthc",
    },
    COUNTRY_OF_ORIGIN: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "country_of_origin",
    },
    CRITICAL_PART: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "critical_part",
    },
    ABC_INDICATOR: {
      type: DataTypes.CHAR(1),
      allowNull: true,
      field: "abc_indicator",
    },
    COSTING_LOT_SIZE: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "costing_lot_size",
    },
    REEDSPACE_001: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      field: "reedspace_001",
    },
    REED_001: { type: DataTypes.INTEGER, allowNull: true, field: "reed_001" },
    FABRIC_PDFD_001: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_pdfd_001",
    },
    FABRIC_SUSH_001: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_sush_001",
    },
    WEIGHT_PER_METER_001: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      field: "weight_per_meter_001",
    },
    GREY_EPI_001: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "grey_epi_001",
    },
    GREY_PPI_001: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "grey_ppi_001",
    },
    FABRIC_TYPE_001: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_type_001",
    },
    FABRIC_TYPE_002: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: "fabric_type_002",
    },
  },
  {
    sequelize,
    modelName: "GulfMaterialMaster",
    tableName: "gulf_master",
    timestamps: false,
  }
);

export default GulfMaterialMaster;
