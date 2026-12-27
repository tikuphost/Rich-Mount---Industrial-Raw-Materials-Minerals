-- =====================================================================
-- RICHMOUNT MINERALS - Hostinger Production Database Schema & Seed Data
-- Production Domain: https://minerals.richexim.com/
-- Compatible with MySQL 8.0+ / MariaDB 10.3+ / Hostinger Shared Hosting
-- Character Set: utf8mb4 | Collation: utf8mb4_unicode_ci
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Table: site_settings
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_name` VARCHAR(255) NOT NULL DEFAULT 'RICH-MOUNT METALLIC & ALLIED EXPORTERS PRIVATE LIMITED',
  `short_name` VARCHAR(100) NOT NULL DEFAULT 'Rich-Mount Metallic & Allied',
  `license` VARCHAR(255) NOT NULL DEFAULT 'Government of India–Licensed Manufacturer and Trader',
  `year_established` VARCHAR(10) NOT NULL DEFAULT '2020',
  `gst` VARCHAR(50) NOT NULL DEFAULT '32AAKCR5112R1Z2',
  `website` VARCHAR(255) NOT NULL DEFAULT 'minerals.richexim.com',
  `email` VARCHAR(100) NOT NULL DEFAULT 'info@richexim.com',
  `customer_care` VARCHAR(50) NOT NULL DEFAULT '+91 8105233700',
  `whats_app` VARCHAR(50) NOT NULL DEFAULT '+91 8105233700',
  `emergency_contact` VARCHAR(50) NOT NULL DEFAULT '+91 8971482255',
  `registered_office_address` TEXT NOT NULL,
  `registered_office_map_url` TEXT NOT NULL,
  `biomass_facility_address` TEXT NOT NULL,
  `biomass_facility_map_url` TEXT NOT NULL,
  `business_hours` VARCHAR(255) NOT NULL DEFAULT 'Monday to Saturday, 8:00 AM – 5:00 PM',
  `weekly_holiday` VARCHAR(100) NOT NULL DEFAULT 'Sunday',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2. Table: logo_config
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `logo_config` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `source_type` ENUM('preset', 'upload', 'url', 'svg') NOT NULL DEFAULT 'preset',
  `preset_id` VARCHAR(50) NOT NULL DEFAULT 'mountain',
  `image_url` MEDIUMTEXT NULL,
  `dark_image_url` MEDIUMTEXT NULL,
  `svg_code` MEDIUMTEXT NULL,
  `height` INT UNSIGNED NOT NULL DEFAULT 48,
  `brand_name` VARCHAR(100) NOT NULL DEFAULT 'RICH-MOUNT',
  `brand_subline` VARCHAR(200) NOT NULL DEFAULT 'METALLIC & ALLIED EXPORTERS',
  `show_text` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3. Table: products
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `category` ENUM('ores', 'minerals', 'scrap', 'allied') NOT NULL DEFAULT 'ores',
  `tagline` TEXT NOT NULL,
  `badge` VARCHAR(50) NULL,
  `image` TEXT NOT NULL,
  `standard_origin` VARCHAR(255) NULL,
  `min_order` VARCHAR(100) NULL,
  `packing_options` JSON NOT NULL,
  `supplied_items` JSON NOT NULL,
  `specs` JSON NOT NULL,
  `applications` JSON NOT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_category` (`category`),
  INDEX `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. Table: blog_posts
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `blog_posts` (
  `id` VARCHAR(100) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `author` VARCHAR(100) NOT NULL DEFAULT 'Rich-Mount Technical Desk',
  `author_role` VARCHAR(100) NOT NULL DEFAULT 'Senior Metallurgist',
  `published_date` VARCHAR(50) NOT NULL,
  `read_time` VARCHAR(50) NOT NULL DEFAULT '5 min read',
  `image` TEXT NOT NULL,
  `excerpt` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `tags` JSON NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_slug` (`slug`),
  INDEX `idx_category` (`category`),
  INDEX `idx_is_published` (`is_published`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. Table: enquiries (RFQs)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` VARCHAR(100) NOT NULL,
  `product` VARCHAR(255) NOT NULL,
  `required_grade` VARCHAR(255) NULL,
  `chemical_spec` TEXT NULL,
  `size` VARCHAR(100) NULL,
  `quantity` VARCHAR(100) NOT NULL,
  `monthly_requirement` VARCHAR(100) NULL,
  `destination_port` VARCHAR(255) NOT NULL,
  `shipment_terms` ENUM('FOB', 'CFR', 'CIF') NOT NULL DEFAULT 'CIF',
  `packing_requirement` VARCHAR(255) NULL,
  `inspection_requirement` VARCHAR(255) NULL,
  `payment_terms` VARCHAR(255) NULL,
  `buyer_name` VARCHAR(255) NOT NULL,
  `company_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `notes` TEXT NULL,
  `status` ENUM('New', 'Under Review', 'Commercial Offer Sent', 'Closed') NOT NULL DEFAULT 'New',
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_status` (`status`),
  INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. Table: admins
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'admin',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_login` TIMESTAMP NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_username` (`username`),
  UNIQUE KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. Table: smtp_config
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `smtp_config` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `host` VARCHAR(255) NOT NULL DEFAULT 'smtp.hostinger.com',
  `port` INT NOT NULL DEFAULT 465,
  `encryption` VARCHAR(10) NOT NULL DEFAULT 'ssl',
  `username` VARCHAR(255) NULL,
  `password` VARCHAR(255) NULL,
  `from_email` VARCHAR(255) NOT NULL DEFAULT 'info@richexim.com',
  `from_name` VARCHAR(255) NOT NULL DEFAULT 'Rich-Mount Minerals Export Desk',
  `notification_email` VARCHAR(255) NOT NULL DEFAULT 'info@richexim.com',
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA
-- =====================================================================

-- 1. Seed site_settings
INSERT INTO `site_settings` (`id`, `company_name`, `short_name`, `license`, `year_established`, `gst`, `website`, `email`, `customer_care`, `whats_app`, `emergency_contact`, `registered_office_address`, `registered_office_map_url`, `biomass_facility_address`, `biomass_facility_map_url`, `business_hours`, `weekly_holiday`)
VALUES (
  1,
  'RICH-MOUNT METALLIC & ALLIED EXPORTERS PRIVATE LIMITED',
  'Rich-Mount Metallic & Allied',
  'Government of India–Licensed Manufacturer and Trader',
  '2020',
  '32AAKCR5112R1Z2',
  'minerals.richexim.com',
  'info@richexim.com',
  '+91 8105233700',
  '+91 8105233700',
  '+91 8971482255',
  'Richmount House, House No. 4/36, Thankipally Road, Kadakarapally PO, Alleppey District – 688529, Kerala, India',
  'https://maps.google.com/?q=9.709812,76.297684',
  'Survey 90, Plot 30, Hanganwadi Industrial Area, Hanganwadi Village, Harihar Taluk, Davenagere District – 577601, Karnataka, India',
  'https://maps.google.com/?q=4%C2%B029%2722.6%22N+75%C2%B047%2709.6%22E',
  'Monday to Saturday, 8:00 AM – 5:00 PM',
  'Sunday'
) ON DUPLICATE KEY UPDATE `id`=1;

-- 2. Seed logo_config
INSERT INTO `logo_config` (`id`, `source_type`, `preset_id`, `image_url`, `dark_image_url`, `svg_code`, `height`, `brand_name`, `brand_subline`, `show_text`)
VALUES (
  1,
  'preset',
  'mountain',
  NULL,
  NULL,
  NULL,
  48,
  'RICH-MOUNT',
  'METALLIC & ALLIED EXPORTERS',
  1
) ON DUPLICATE KEY UPDATE `id`=1;

-- 3. Seed smtp_config
INSERT INTO `smtp_config` (`id`, `host`, `port`, `encryption`, `username`, `password`, `from_email`, `from_name`, `notification_email`, `is_enabled`)
VALUES (
  1,
  'smtp.hostinger.com',
  465,
  'ssl',
  'info@richexim.com',
  '',
  'info@richexim.com',
  'Rich-Mount Minerals Export Desk',
  'info@richexim.com',
  0
) ON DUPLICATE KEY UPDATE `id`=1;

-- 4. Seed products
INSERT INTO `products` (`id`, `name`, `category`, `tagline`, `badge`, `image`, `standard_origin`, `min_order`, `packing_options`, `supplied_items`, `specs`, `applications`, `is_featured`, `sort_order`)
VALUES
(
  'iron-ore',
  'Iron Ore & Its Products',
  'ores',
  'Lumps • Fines • Pellet Iron • DRI Pellets • Beneficiated Ore',
  'Core Export',
  '/assets/images/hero-iron-ore-quarry.jpg',
  'India (Bellary, Odisha, Barbil, Goa)',
  '5,000 MT (Containerized) / 25,000–60,000 MT (Vessel)',
  '["Bulk in vessel holds (Handysize / Supramax)", "20ft Containerized (FCL with protective liners)", "1.5 MT Heavy-duty Jumbo Bags"]',
  '["Iron Ore Lumps (5-18mm / 10-30mm)", "Iron Ore Fines (-10mm)", "Pellet Iron (DR & BF Grade)", "DRI Pellets", "Beneficiated Iron Ore", "High-grade Iron Ore (64-67%+ Fe)", "Medium & Low-grade Iron Ore"]',
  '[{"parameter": "Fe (Total Iron)", "requirement": "55% – 67%+ (Tailored to buyer contract)"}, {"parameter": "Fe₂O₃", "requirement": "Reported where applicable"}, {"parameter": "SiO₂ (Silica)", "requirement": "1.5% – 5.0% max (Buyer specified)"}, {"parameter": "Al₂O₃ (Alumina)", "requirement": "1.2% – 3.5% max (Buyer specified)"}, {"parameter": "P (Phosphorus)", "requirement": "0.03% – 0.08% max"}, {"parameter": "S (Sulphur)", "requirement": "0.02% – 0.05% max"}, {"parameter": "Moisture (Free H₂O)", "requirement": "5.0% – 8.0% max (dry basis settlement)"}, {"parameter": "LOI (Loss on Ignition)", "requirement": "Reported as per laboratory analysis"}, {"parameter": "Size / Sizing", "requirement": "Lump (10–30mm / 5–18mm) / Fines (0–10mm)"}, {"parameter": "Oversize / Undersize", "requirement": "Controlled as per contract (typically ≤5%)"}]',
  '["Integrated steel plants & Blast furnaces (BF)", "Sponge iron & Direct Reduced Iron (DRI) rotary kilns", "Pelletizing and Sintering plants", "Foundries and electric arc furnaces", "Ferroalloy industries"]',
  1,
  1
),
(
  'quartz-ore',
  'Quartz Ore / Quartz & Silica',
  'minerals',
  'High-Purity Quartz Lumps • Quartzite • Silica Sand • Quartz Powder',
  'High Purity 99.5%+',
  '/assets/images/mineral-high-purity-quartz.jpg',
  'India (Rajasthan, Andhra Pradesh, Gujarat)',
  '500 MT (Containerized) / 5,000 MT (Breakbulk)',
  '["1.0 MT – 1.4 MT UV-stabilized Jumbo Bags with polyethylene liner", "50 kg HDPE Bags on pallets", "Bulk breakbulk in vessel holds"]',
  '["Quartz Lumps (A & B Grade)", "High-Purity Quartz (HPQ 99.8%+)", "Quartzite", "Quartz Sand & Silica Sand", "Quartz Grit & Micronized Powder", "Low-Iron Quartz", "Glass-grade Quartz"]',
  '[{"parameter": "SiO₂ (Silicon Dioxide)", "requirement": "95.0% – 99.9%+ (Application dependent)"}, {"parameter": "Fe₂O₃ (Ferric Oxide)", "requirement": "0.01% – 0.05% max (Critical for glass & solar crucibles)"}, {"parameter": "Al₂O₃ (Alumina)", "requirement": "0.05% – 0.50% max"}, {"parameter": "CaO & MgO", "requirement": "0.01% – 0.08% max"}, {"parameter": "TiO₂", "requirement": "< 0.02% max"}, {"parameter": "Whiteness / Brightness", "requirement": "88% – 96%+ (Engineered stone & ceramic grade)"}, {"parameter": "Moisture Content", "requirement": "< 0.5% max (Kiln dried available)"}, {"parameter": "Particle Size Distribution", "requirement": "Lumps (20–100mm) / Sand (30–80 mesh) / Powder (100–500 mesh)"}]',
  '["Photovoltaic solar crucible & semiconductor fused silica", "Specialty float glass, optical & container glass manufacturing", "Engineered stone, quartz surfaces & premium ceramic tiles", "Ferro-silicon & Silicon metal smelters", "Refractory castables, foundry molds & resin sand casting", "High-performance paints, epoxy flooring & construction chemicals"]',
  1,
  2
),
(
  'manganese-ore',
  'Manganese Ore & Concentrates',
  'ores',
  'Lumps • Fines • High-Grade Concentrate (Mn 28% – 48%+)',
  'Metallurgical Grade',
  '/assets/images/mineral-manganese-chrome-ore.jpg',
  'India (Madhya Pradesh, Maharashtra, Odisha) & Global imports',
  '1,000 MT (Containerized) / 10,000 MT (Vessel)',
  '["Bulk in vessel holds", "1.25 MT Jumbo bags in 20ft FCL", "Loose bulk inside 20ft containers"]',
  '["Manganese Ore Lumps (10-75mm)", "Manganese Ore Fines (-10mm)", "High-grade Manganese Ore (Mn 44-48%+)", "Medium-grade Manganese Ore (Mn 36-40%)", "Low-grade Manganese Ore (Mn 28-32%)", "Manganese Concentrate"]',
  '[{"parameter": "Mn (Manganese Content)", "requirement": "28% – 48%+ (Commercial contract basis)"}, {"parameter": "Fe (Iron)", "requirement": "4.0% – 9.0% (Application dependent)"}, {"parameter": "Mn / Fe Ratio", "requirement": "5:1 – 7.5:1 (Optimized for Silico-Mn & Ferro-Mn)"}, {"parameter": "SiO₂", "requirement": "4.0% – 12.0% max"}, {"parameter": "Al₂O₃", "requirement": "2.5% – 6.0% max"}, {"parameter": "P (Phosphorus)", "requirement": "0.08% – 0.15% max (Critical for low-P ferroalloys)"}, {"parameter": "S (Sulphur)", "requirement": "0.02% – 0.05% max"}, {"parameter": "Moisture", "requirement": "4.0% – 8.0% max"}]',
  '["Ferro Manganese (FeMn) & Silico Manganese (SiMn) smelting", "Steelmaking desulphurization and deoxidation", "Lithium manganese oxide battery precursors (EV cells)", "Dry-cell battery cathode active mass", "Foundries and high-strength wear-resistant steel alloys", "Welding flux formulation and manganese chemicals"]',
  1,
  3
),
(
  'mill-scale',
  'Steel Mill Scale',
  'scrap',
  'Hot Rolling Mill Scale • Iron Oxide Fines • High Fe 68%–72%',
  'Recycling & Cement',
  '/assets/images/industrial-mill-scale-steel.jpg',
  'India (Primary Steel Rolling Mills, Maharashtra, Gujarat, Karnataka)',
  '500 MT (Containerized) / 5,000 MT (Breakbulk)',
  '["20ft Containerized FCL (27–28 MT per container with bulkhead & liner)", "Bulk vessel holds (Breakbulk)", "1.5 MT Jumbo bags"]',
  '["Steel Mill Scale Lumps & Flakes", "Hot Rolling Mill Scale", "Screened Mill Scale Fines (0-10mm)", "Iron Oxide Mill Scale", "Processed Low-Oil Mill Scale"]',
  '[{"parameter": "Total Fe (Iron Content)", "requirement": "68.0% – 72.0%+ (Prime commercial parameter)"}, {"parameter": "FeO (Wüstite)", "requirement": "45.0% – 60.0% (Rapid dissolution in slag)"}, {"parameter": "Fe₂O₃ (Hematite)", "requirement": "15.0% – 30.0%"}, {"parameter": "Metallic Fe", "requirement": "Reported where applicable (0.5% – 2.0%)"}, {"parameter": "SiO₂ + Al₂O₃", "requirement": "1.0% – 3.0% max combined"}, {"parameter": "Oil & Grease Contamination", "requirement": "< 0.3% max (Screened / clean rolling scale)"}, {"parameter": "Moisture Content", "requirement": "< 3.0% max (Covered storage)"}, {"parameter": "Foreign Matter / Deleterious", "requirement": "Strictly controlled (Nil extraneous debris)"}]',
  '["Portland cement manufacturing (Essential iron corrective raw mix)", "Sintering and pelletizing plants (High Fe recovery)", "Ferroalloy smelting & Ferro-silicon production", "Iron oxide pigment, ferrites & battery chemicals", "Counterweights, heavy concrete aggregate & ballast"]',
  1,
  4
),
(
  'limestone',
  'Limestone & Industrial Calcium Carbonate',
  'minerals',
  'High-Calcium Limestone • Flux Grade • Cement Grade • Aggregates',
  'Flux & Clinker',
  '/assets/images/product-limestone-dolomite.jpg',
  'India (Rajasthan, Andhra Pradesh, Gujarat) & UAE/Oman port transshipment',
  '1,000 MT (Containerized) / 25,000–50,000 MT (Vessel)',
  '["Bulk in vessel holds (Supramax/Handymax)", "1.25 MT Jumbo bags in 20ft containers", "Bulk loaded in 20ft FCL"]',
  '["Limestone Lumps (20-80mm)", "Limestone Chips & Aggregate", "Quicklime & Hydrated Lime feedstock", "High-Calcium Limestone", "Low-Silica Limestone", "Steel Grade Flux Limestone", "Cement Grade Limestone"]',
  '[{"parameter": "CaO (Calcium Oxide)", "requirement": "50.0% – 54.5%+ (CaCO₃ 90% – 97%+)"}, {"parameter": "SiO₂ (Silica)", "requirement": "0.8% – 3.5% max (Steel flux < 1.5%)"}, {"parameter": "MgO (Magnesium Oxide)", "requirement": "0.5% – 3.0% max"}, {"parameter": "Al₂O₃ + Fe₂O₃", "requirement": "< 1.5% max combined"}, {"parameter": "S (Sulphur)", "requirement": "< 0.05% max"}, {"parameter": "P (Phosphorus)", "requirement": "< 0.02% max"}, {"parameter": "LOI (Loss on Ignition)", "requirement": "41.0% – 43.5%"}, {"parameter": "Moisture", "requirement": "< 1.0% max"}]',
  '["Steelmaking Blast Furnaces & BOF converters (Primary purifying flux)", "Clinker & Portland cement manufacturing raw mix", "Thermal power plant flue gas desulphurization (FGD)", "Glass melting, ceramic frits & sanitaryware", "Paper filler, calcium carbonate coating & plastics", "Agricultural soil pH neutralization and water treatment"]',
  1,
  5
),
(
  'biomass-fuel',
  'Biomass Fuel & White Coal Briquettes',
  'allied',
  'Biomass Briquettes • Biomass Pellets • Agro-waste Energy',
  'Renewable Energy',
  '/assets/images/industrial-biomass-pellets.jpg',
  'Manufactured at our facility in Davenagere, Karnataka, India',
  '25 MT (1 FCL Container) / 500 MT (Domestic monthly contract)',
  '["50 kg HDPE / PP woven bags", "1.0 MT Jumbo bags on wooden pallets", "Loose bulk inside 20ft containerized box (25–27 MT per FCL)"]',
  '["Sawdust Biomass Briquettes (90mm diameter)", "Groundnut Shell Briquettes", "Coffee Husk & Agro-waste Briquettes", "Biomass Wood Pellets (6mm / 8mm ENplus grade)", "White Coal High-Calorie Bio-fuel"]',
  '[{"parameter": "Gross Calorific Value (GCV)", "requirement": "3,800 – 4,850+ kcal/kg"}, {"parameter": "Net Calorific Value (NCV)", "requirement": "3,500 – 4,400 kcal/kg"}, {"parameter": "Moisture Content", "requirement": "6.0% – 10.0% max (Kiln compressed)"}, {"parameter": "Ash Content", "requirement": "2.0% – 8.0% max (Low bottom clinker)"}, {"parameter": "Volatile Matter", "requirement": "65% – 75%"}, {"parameter": "Fixed Carbon", "requirement": "16% – 22%"}, {"parameter": "Sulphur (S)", "requirement": "< 0.05% (Non-polluting, zero SOx emissions)"}, {"parameter": "Bulk Density", "requirement": "1,000 – 1,200 kg/m³ (High compaction ratio)"}]',
  '["Industrial steam boilers & thermic fluid heaters", "Textile dyeing, spinning & processing mills", "Food processing, pharmaceutical & chemical plants", "Steel re-rolling, smelting furnaces & brick kilns", "Co-firing in thermal power plants (Decarbonization mandate)", "Replacement for high-emission imported thermal coal & furnace oil"]',
  1,
  6
),
(
  'industrial-scrap',
  'Foundry & Industrial Metal Scrap',
  'scrap',
  'HMS 1/2 • Shredded Steel • Cast Iron Foundry Scrap • Mill Scrap',
  'ISRI Compliant',
  '/assets/images/product-metal-scrap-yard.jpg',
  'India, UAE, Middle East & Verified Global Industrial Yards',
  '100 MT (4 Containers) / 1,000 MT (Contract lot)',
  '["20ft Heavy-payload Containerized FCL (25–28 MT per container)", "Breakbulk in chartered vessel holds"]',
  '["Heavy Melting Steel (HMS 1 - ISRI 200-202, thickness ≥6mm)", "Heavy Melting Steel (HMS 2 - ISRI 203-206, thickness ≥3mm)", "Shredded Steel Scrap (ISRI 210/211)", "Clean Cast Iron Scrap (ISRI 252-260)", "End Cuts, Billets & Heavy Structural Scrap", "Plate & Structural (P&S) Scrap"]',
  '[{"parameter": "ISRI Classification", "requirement": "ISRI 200-206 / 210 / 211 / 252 strictly verified"}, {"parameter": "Thickness", "requirement": "HMS 1: ≥6mm / HMS 2: ≥3mm to <6mm"}, {"parameter": "Length / Dimensions", "requirement": "Standard max 1.5m x 0.5m x 0.5m (Furnace charging size)"}, {"parameter": "Impurities / Deleterious", "requirement": "≤ 1.0% max non-ferrous, dirt, rubber, slag"}, {"parameter": "Radiation Screening", "requirement": "100% Radiation Free (0.00 μSv/h certified dosimeter test)"}, {"parameter": "Explosive / Hollow War Material", "requirement": "Guaranteed strictly NIL hollow items or war scrap"}, {"parameter": "Yield / Recovery Rate", "requirement": "92% – 96%+ in Electric Arc / Induction Furnaces"}]',
  '["Electric Arc Furnace (EAF) steel mills", "Induction furnace billets & ingot casting units", "Automotive, municipal & machinery iron foundries", "Re-rolling mills for structural TMT steel manufacturing", "Alloy steel and ductile iron pipe manufacturers"]',
  1,
  7
)
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 5. Seed blog_posts
INSERT INTO `blog_posts` (`id`, `title`, `slug`, `category`, `author`, `author_role`, `published_date`, `read_time`, `image`, `excerpt`, `content`, `is_published`, `tags`)
VALUES
(
  'blog-1',
  'Platts 62% Fe Benchmark Trends & Iron Ore Export Dynamics (2026-2027)',
  'platts-62-fe-benchmark-trends-iron-ore-export-dynamics',
  'Ores & Metallurgy',
  'Rich-Mount Technical Desk',
  'Senior Metallurgical Analyst',
  'Sep 14, 2026',
  '6 min read',
  '/assets/images/hero-steel-metallurgy.jpg',
  'An in-depth analysis of global iron ore lumps and fines pricing, maritime freight fluctuations, and green steel decarbonization demand driving DR-grade pellets.',
  '### Global Iron Ore Market Dynamics (2026–2027)\n\nAs steelmakers worldwide accelerate their transition toward lower-carbon footprint operations, the procurement specifications for iron ore lumps, fines, and pellets have undergone substantial qualitative shifts.\n\n#### 1. The Flight to Quality: Fe Content & Penalty Elements\nModern Blast Furnace (BF) and Direct Reduced Iron (DRI) operators are penalizing impurities more severely than ever before:\n- **Silica (SiO₂) & Alumina (Al₂O₃):** Excess gangue increases slag volume and coking consumption by approximately 25-30 kg per metric ton of hot metal per 1% increment.\n- **Phosphorus (P):** With automotive and specialized linepipe grades requiring sub-0.015% P in finished steel, ore lots with phosphorus under 0.05% command solid premiums.\n- **Moisture Control:** Given ocean freight volatility, shipping excess moisture translates into wasted deadweight.\n\n#### 2. DR-Grade Pellets & The Green Steel Imperative\nElectric Arc Furnace (EAF) steelmaking via DRI routes requires iron ore pellets with total Fe content ≥67.0%, acid gangue (SiO₂ + Al₂O₃) ≤2.0%, and compression strength exceeding 250 daN/pellet.\n\n#### 3. Sourcing Logistics & Supply Assurance\nThrough our established processing networks across Bellary-Hospet, Barbil, and Goa, Rich-Mount Metallic & Allied Exporters delivers tailored sizing (10-30mm calibrated lumps, -10mm fines) backed by third-party inspection certificates from SGS and Intertek.',
  1,
  '["Iron Ore", "Steelmaking", "Platts 62%", "DRI Pellets", "Export Economics"]'
),
(
  'blog-2',
  'High-Purity Quartz in Semiconductor & Solar Photovoltaic Crucible Manufacturing',
  'high-purity-quartz-semiconductor-solar-crucible-manufacturing',
  'Industrial Minerals',
  'Technical Materials Division',
  'Chief Mineralogist',
  'Sep 10, 2026',
  '7 min read',
  '/assets/images/mineral-high-purity-quartz.jpg',
  'Evaluating the chemical thresholds, trace transition metal thresholds, and thermal shock resistance of quartz lumps and sand for high-tech industrial applications.',
  '### The Strategic Value of High-Purity Quartz (HPQ)\n\nSilicon dioxide (SiO₂) in its highest purity state is indispensable to the clean energy and semiconductor revolutions. Czochralski (CZ) crystal pulling crucibles for solar ingots require quartz with total impurity levels measured in parts per million (ppm).\n\n#### Key Technical Parameters for Crucible Grade Quartz:\n1. **Ultra-Low Iron Content (Fe₂O₃ < 0.01% / < 20 ppm):** Trace iron degrades optical transparency and causes thermal failure.\n2. **Alumina (Al₂O₃ < 50 ppm):** Critical for preventing devitrification during continuous high-temperature casting at 1,450°C.\n3. **Alkali Metals (Na, K, Li < 5 ppm):** Alkali ions cause crystal lattice distortion in monocrystalline silicon ingots.\n\n#### Engineered Stone & Ceramic Applications\nBeyond semiconductors, quartz surfaces and engineered stone require whiteness values exceeding 92% with precise particle packing curves (30–80 mesh grit through 400 mesh flour). Rich-Mount supplies both raw lumps and graded powders with verified chemical consistency.',
  1,
  '["Quartz", "Solar Photovoltaic", "Semiconductor", "Silica Sand", "HPQ"]'
),
(
  'blog-3',
  'Steel Mill Scale Recycling: Enhancing Fe Yield in Sintering & Portland Cement Plants',
  'steel-mill-scale-recycling-sintering-cement-plants',
  'Industrial Recycling',
  'Metallurgical Recycling Desk',
  'Operations Director',
  'Aug 28, 2026',
  '5 min read',
  '/assets/images/industrial-mill-scale-steel.jpg',
  'Why hot rolling mill scale with Total Fe 68%–72% is the most cost-effective corrective iron source for cement clinker raw mix and ferroalloy sintering beds.',
  '### Industrial Circular Economy: The Value of Rolling Mill Scale\n\nSteel mill scale—the dense iron oxide layer (predominantly Wüstite FeO, Magnetite Fe₃O₄, and Hematite Fe₂O₃) that flakes off hot slabs, billets, and coils—is one of the richest metallurgical secondary raw materials.\n\n#### Applications Across Key Industries:\n- **Cement Clinker Production:** Portland cement requires 2–5% Fe₂O₃ in the raw meal to act as a fluxing agent during calcination. Screened mill scale (Fe 69%+) melts at lower temperatures than raw hematite, reducing kiln electrical consumption.\n- **Pellet & Sinter Plants:** Directly blended with iron ore fines to boost blend Fe grade by 1.5–2.0%.\n- **Ferro-Silicon Production:** Used as the primary iron carrier in electric submerged arc furnaces.\n\n#### Quality Criteria We Maintain:\nRich-Mount ensures oil and grease content remains strictly below 0.3%, preventing hazardous volatile combustion in clinker preheaters.',
  1,
  '["Mill Scale", "Cement Manufacturing", "Iron Oxide", "Circular Economy", "Foundry"]'
),
(
  'blog-4',
  'Bulk Mineral Export Logistics: Navigating Port Berth Drafts, Inspection Protocols & Letter of Credit Compliance',
  'bulk-mineral-export-logistics-port-drafts-inspection-lc-compliance',
  'Global Trade',
  'Trade Finance & Operations',
  'VP Global Logistics',
  'Aug 15, 2026',
  '8 min read',
  '/assets/images/hero-maritime-export-port.jpg',
  'Comprehensive guidance on securing third-party inspection (SGS, Intertek, Bureau Veritas), managing letter of credit conditions, and mitigating moisture risk in bulk vessel charters.',
  '### Risk Mitigation in Bulk Mineral Export\n\nCross-border commodity procurement demands stringent verification before cargo leaves port berths. At Rich-Mount Metallic & Allied Exporters, our export operations adhere to international trade standard operating procedures.\n\n#### 1. Independent Third-Party Inspection\nNever rely solely on mill test certificates. For high-volume iron ore, manganese, and quartz shipments, independent inspection agencies (SGS, Intertek, Bureau Veritas) conduct:\n- Draft survey at loading and discharge ports for precise weight determination.\n- Incremental sampling during vessel conveyor loading as per ISO 3082 standards.\n- Laboratory Certificate of Analysis (COA) specifying moisture, Fe, SiO₂, and trace impurities.\n\n#### 2. CIF vs. FOB Trade Terms\n- **FOB (Free on Board):** Buyer assumes maritime chartering freight risk. Ideal for large trading houses with dedicated vessel fleets.\n- **CIF / CFR (Cost, Insurance & Freight):** Seller coordinates ocean freight, bunker adjustment factors (BAF), and Institute Cargo Clauses (A) insurance covering 110% of invoice value.\n\n#### 3. Complete Export Documentation Dossier\nEvery commercial shipment includes Commercial Invoice, Certificate of Origin, Bill of Lading, Weight Certificate, Fumigation Certificate, Non-Hazardous Declaration, and Radiation Screening certificates.',
  1,
  '["Export", "SGS Inspection", "Incoterms", "Maritime Logistics", "Trade Finance"]'
)
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 6. Seed sample enquiries
INSERT INTO `enquiries` (`id`, `product`, `required_grade`, `chemical_spec`, `size`, `quantity`, `monthly_requirement`, `destination_port`, `shipment_terms`, `packing_requirement`, `inspection_requirement`, `payment_terms`, `buyer_name`, `company_name`, `email`, `phone`, `notes`, `status`, `created_at`)
VALUES
(
  'RFQ-2026-8941',
  'Iron Ore Lumps (10-30mm)',
  'Fe 64.5% Basis (63.5% reject)',
  'Fe: 64.5%, SiO2: 2.8% max, Al2O3: 2.2% max, P: 0.05%, Moisture: 6% max',
  '10 - 30 mm (min 88%)',
  '55,000 MT',
  'Recurring (1 Supramax per month for 12 months)',
  'Qingdao Port, China',
  'CFR',
  'Bulk in Vessel holds',
  'SGS Inspection at Loading Port',
  '100% Irrevocable LC at sight from Top 25 Prime Bank',
  'David Chen',
  'Apex Steel & Metallurgy Ltd',
  'd.chen@apexsteel-metals.com',
  '+86 21 5889 4432',
  'Please quote CFR Qingdao with laycan within 30 days. Need moisture guarantee.',
  'Under Review',
  '2026-09-18 14:20:00'
),
(
  'RFQ-2026-8940',
  'High-Purity Quartz Lumps',
  'SiO2 99.7% min, Fe2O3 < 0.02%',
  'SiO2: 99.8%, Fe2O3: 0.015%, Al2O3: 0.08%, Whiteness: 92%+',
  '20 - 60 mm Lumps',
  '1,200 MT',
  '200 MT monthly contract',
  'Jebel Ali Port, UAE',
  'CIF',
  '1.25 MT UV-resistant Jumbo Bags with inner polyethylene liner',
  'Bureau Veritas Quality & Packing Certificate',
  '30% Advance TT, 70% against BL and COA copy',
  'Tariq Al-Mansoor',
  'Gulf Engineered Stone & Ceramics PJSC',
  'tariq@gulfstone-ceramics.ae',
  '+971 4 883 9021',
  'Sample required before dispatch. Whiteness is critical for artificial marble slabs.',
  'Commercial Offer Sent',
  '2026-09-17 09:45:00'
),
(
  'RFQ-2026-8939',
  'Steel Mill Scale',
  'Total Fe 69% min, FeO 50% min',
  'Total Fe: 70.2%, FeO: 52%, Oil: <0.3%, Moisture: <2.5%',
  '0 - 10 mm screened fines',
  '2,500 MT',
  'Spot cargo trial',
  'Chittagong Port, Bangladesh',
  'CFR',
  '20ft Containerized (27 MT per container, bulk stuffed with liner)',
  'SGS Weight & Chemical Analysis',
  'LC at sight 90 days',
  'Mohammed Kabir',
  'Dhaka Cement Industries Ltd',
  'm.kabir@dhakacement.bd',
  '+880 1711 498231',
  'Urgent procurement for clinker production raw mix.',
  'New',
  '2026-09-15 16:30:00'
)
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);
