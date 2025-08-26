module.exports = {
  up: `CREATE TABLE IF NOT EXISTS material_master (
    id BIGINT NOT NULL AUTO_INCREMENT,
    part_number VARCHAR(50),
    material_type VARCHAR(50),
    plant VARCHAR(20),
    storage_location VARCHAR(30),
    sales_org VARCHAR(20),
    distribution_channel VARCHAR(20),
    material_description VARCHAR(255),
    base_unit VARCHAR(10),
    material_group VARCHAR(30),
    external_material_group VARCHAR(30),
    profit_center VARCHAR(30),
    hsn_code VARCHAR(20),
    long_material_description VARCHAR(1000),
    valuation_type VARCHAR(30),
    PRIMARY KEY (id)
  );`,

  down: `DROP TABLE IF EXISTS material_master`,
};