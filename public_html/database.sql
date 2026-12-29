-- =====================================================================
-- RICHMOUNT MINERALS - Hostinger Production Database Schema & Seed Data
-- Production Domain: https://minerals.richexim.com/
-- Compatible with Hostinger Shared Business Hosting (MySQL 8.0+ / MariaDB 10.3+)
-- Character Set: utf8mb4 | Collation: utf8mb4_unicode_ci
-- NOTE: No CREATE DATABASE or USE statements (Import directly into hPanel DB)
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
-- 3. Table: site_sections (All Website Sections, Content, Images & Toggles)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_sections` (
  `section_key` VARCHAR(64) NOT NULL,
  `section_name` VARCHAR(120) NOT NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `content_json` LONGTEXT NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`section_key`),
  INDEX `idx_section_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. Table: social_links (Social Media Links & Individual Toggles)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `social_links` (
  `id` VARCHAR(100) NOT NULL,
  `platform` VARCHAR(50) NOT NULL DEFAULT 'linkedin',
  `label` VARCHAR(100) NOT NULL,
  `url` TEXT NOT NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_social_sort` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. Table: media_assets (All Built-in & Uploaded Website Images)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `media_assets` (
  `id` VARCHAR(100) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `url` TEXT NOT NULL,
  `category` VARCHAR(80) NOT NULL DEFAULT 'Uploads',
  `mime_type` VARCHAR(80) NULL,
  `file_size` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. Table: products (All Products with Enable/Disable Support)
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
  `packing_options` LONGTEXT NOT NULL,
  `supplied_items` LONGTEXT NOT NULL,
  `specs` LONGTEXT NOT NULL,
  `applications` LONGTEXT NOT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 1,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_category` (`category`),
  INDEX `idx_is_enabled` (`is_enabled`),
  INDEX `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. Table: blog_posts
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
  `tags` LONGTEXT NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_slug` (`slug`),
  INDEX `idx_category` (`category`),
  INDEX `idx_is_published` (`is_published`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 8. Table: enquiries (Buyer RFQs)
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
-- 9. Table: admins (Dashboard Login Credentials)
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
-- 10. Table: smtp_config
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

-- ---------------------------------------------------------------------
-- 11. Table: chat_sessions (Live Trade Desk Chat Conversations)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `chat_sessions` (
  `id` VARCHAR(64) NOT NULL,
  `session_token` VARCHAR(64) NOT NULL,
  `visitor_name` VARCHAR(120) NOT NULL DEFAULT 'Website Visitor',
  `visitor_company` VARCHAR(160) NOT NULL DEFAULT '',
  `visitor_email` VARCHAR(180) NOT NULL DEFAULT '',
  `visitor_phone` VARCHAR(50) NOT NULL DEFAULT '',
  `page_url` VARCHAR(255) NOT NULL DEFAULT '/',
  `status` ENUM('open', 'resolved') NOT NULL DEFAULT 'open',
  `unread_for_admin` INT UNSIGNED NOT NULL DEFAULT 0,
  `unread_for_visitor` INT UNSIGNED NOT NULL DEFAULT 0,
  `last_message` VARCHAR(500) NOT NULL DEFAULT '',
  `last_sender` ENUM('user', 'bot', 'agent') NOT NULL DEFAULT 'user',
  `last_message_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_chat_session_token` (`session_token`),
  INDEX `idx_chat_status` (`status`),
  INDEX `idx_chat_last_message_at` (`last_message_at`),
  INDEX `idx_chat_unread_admin` (`unread_for_admin`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 12. Table: chat_messages (Messages per Live Chat Session)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `chat_messages` (
  `id` VARCHAR(64) NOT NULL,
  `session_id` VARCHAR(64) NOT NULL,
  `sender` ENUM('user', 'bot', 'agent') NOT NULL DEFAULT 'user',
  `sender_name` VARCHAR(120) NULL,
  `message` TEXT NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_chat_msg_session_created` (`session_id`, `created_at`),
  CONSTRAINT `fk_chat_messages_session`
    FOREIGN KEY (`session_id`) REFERENCES `chat_sessions` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA
-- =====================================================================

-- 1. Seed Default Admin Account (Auto-upgrades to bcrypt on first sign-in)
INSERT INTO `admins` (`id`, `username`, `email`, `password_hash`, `role`)
VALUES (
  1,
  'admin',
  'info@richexim.com',
  'sha256$rm2026mineral84f9a2c1$0f6478c1e7a371b24dbf617e150a714f6592662f8128413b6e1e21b3da1fbb15',
  'admin'
) ON DUPLICATE KEY UPDATE `id`=1;

-- 2. Seed site_settings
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

-- 3. Seed logo_config
INSERT INTO `logo_config` (`id`, `source_type`, `preset_id`, `image_url`, `dark_image_url`, `svg_code`, `height`, `brand_name`, `brand_subline`, `show_text`)
VALUES (1, 'upload', 'mountain', '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png', '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png', NULL, 48, 'RICH-MOUNT', 'METALLIC & ALLIED EXPORTERS', 1)
ON DUPLICATE KEY UPDATE `source_type`=VALUES(`source_type`), `image_url`=VALUES(`image_url`), `dark_image_url`=VALUES(`dark_image_url`);

-- 4. Seed smtp_config
INSERT INTO `smtp_config` (`id`, `host`, `port`, `encryption`, `username`, `password`, `from_email`, `from_name`, `notification_email`, `is_enabled`)
VALUES (1, 'smtp.hostinger.com', 465, 'ssl', 'info@richexim.com', '', 'info@richexim.com', 'Rich-Mount Minerals Export Desk', 'info@richexim.com', 0)
ON DUPLICATE KEY UPDATE `id`=1;

-- 5. Seed site_sections (All 15 Website Sections & Visibility Flags)
INSERT INTO `site_sections` (`section_key`, `section_name`, `is_enabled`, `content_json`, `sort_order`)
VALUES
('hero', 'Hero Banner', 1, '{"isEnabled":true,"showBenchmarkOnFirstSlide":true,"showTrustStrip":true,"trustItems":["Government of India Licensed","SGS / Intertek / BV Inspection","Vessel, Bulk & Containerized"],"slides":[{"id":"iron-ore-supply","indexLabel":"01","tabTitle":"Industrial Ores & Minerals","tabSubtitle":"Iron Ore · Manganese · Chrome","kicker":"Global Supply · Sustainable Growth","headline":"Industrial Raw Materials & Minerals","subline":["Reliable Sourcing","Quality-Controlled Supply","Global Export"],"description":"We supply and export industrial minerals, ores, metallurgical raw materials, ferrous and non-ferrous scrap to manufacturers, steel mills, foundries, ferroalloy producers, cement plants, refractory manufacturers, and mineral-processing industries worldwide.","image":"/assets/images/hero-iron-ore-quarry.jpg","imageAlt":"Open-cast iron ore quarry with heavy mining excavator loading haul truck at golden hour","primaryCta":"Request a Technical & Commercial Offer","secondaryCta":"Explore Our Products","secondaryHref":"#products","highlightLabel":"Metallurgical Ore Benchmarks","metrics":[{"label":"Iron Ore Grade","value":"Fe 55–67%+"},{"label":"Sampling Standard","value":"ISO 3082"},{"label":"Parcel Capacity","value":"5K–55K MT"}],"iconKey":"layers","isEnabled":true},{"id":"maritime-export","indexLabel":"02","tabTitle":"Global Maritime Logistics","tabSubtitle":"Vessel Charters · 20ft FCL","kicker":"Indian Gateway Ports · Worldwide Maritime Delivery","headline":"Bulk Vessel Charters & Containerized Export","subline":["Handysize & Supramax Parcels","FOB, CFR & CIF Incoterms","SGS / Intertek Verified"],"description":"Direct mine-mouth to port consolidation across Mangalore, Cochin, Chennai, Haldia, and Mundra—supported by independent marine draft surveys, moisture protection, and full negotiable trade documentation.","image":"/assets/images/hero-maritime-export-port.jpg","imageAlt":"Bulk mineral carrier ship loading industrial ore at maritime export terminal at sunrise","primaryCta":"Request Port Freight Quote","secondaryCta":"Explore Global Trade","secondaryHref":"#global-trade","highlightLabel":"Maritime Dispatch Capabilities","metrics":[{"label":"Export Reach","value":"30+ Nations"},{"label":"20ft FCL Payload","value":"27.5 MT Max"},{"label":"Cargo Insurance","value":"110% ICC-A"}],"iconKey":"ship","isEnabled":true},{"id":"high-purity-quartz","indexLabel":"03","tabTitle":"High-Purity Minerals","tabSubtitle":"Quartz · Limestone · Gypsum","kicker":"Solar PV · Float Glass · Cement & Ceramics","headline":"High-Purity Quartz, Silica & Flux Minerals","subline":["SiO₂ up to 99.9%","Low-Iron < 0.02% Fe₂O₃","Custom Particle Sizing"],"description":"Beneficiated high-purity quartz lumps, washed foundry silica sand, high-calcium calcitic limestone, and natural or FGD gypsum engineered for solar ingot, container glass, refractory, and cement operations.","image":"/assets/images/mineral-high-purity-quartz.jpg","imageAlt":"High-purity white crystalline quartz lumps and processed silica sand yard","primaryCta":"Request Mineral Specification Offer","secondaryCta":"View Mineral Catalog","secondaryHref":"#products","highlightLabel":"Chemical Purity Thresholds","metrics":[{"label":"Quartz Purity","value":"99.9% SiO₂"},{"label":"Iron Limit","value":"< 0.02% Fe₂O₃"},{"label":"Export Packing","value":"1.25 MT FIBC"}],"iconKey":"shield","isEnabled":true},{"id":"steel-metallurgy","indexLabel":"04","tabTitle":"Steelworks & Circular Inputs","tabSubtitle":"Mill Scale · Scrap · Biomass","kicker":"Integrated Steel Plants · Foundries · Clean Boilers","headline":"Furnace-Ready Mill Scale, Scrap & Biomass","subline":["68–72%+ Total Fe Mill Scale","ISRI Certified Metal Scrap","Clean Agro Biomass Fuel"],"description":"High-yield iron oxide mill scale for clinker and sinter enrichment, 100% radiation-screened HMS 1&2 and non-ferrous scrap, plus high-calorific industrial biomass pellets from our Davanagere production facility.","image":"/assets/images/hero-steel-metallurgy.jpg","imageAlt":"Integrated steelworks pouring molten steel ladle beneath overhead heavy bridge cranes","primaryCta":"Consult Our Metallurgical Desk","secondaryCta":"View Quality Protocols","secondaryHref":"#quality","highlightLabel":"Furnace & Safety Verification","metrics":[{"label":"Mill Scale Fe","value":"68–72%+"},{"label":"Radiation Scan","value":"0.00 μSv/h"},{"label":"Biomass GCV","value":"4,800 kcal"}],"iconKey":"flame","isEnabled":true}]}', 1),
('valuePillars', 'Value Pillars', 1, '{"isEnabled":true,"items":[{"id":"vp-1","title":"Wide Product Range","desc":"From ores to industrial minerals","iconKey":"layers","isEnabled":true},{"id":"vp-2","title":"Quality Assured","desc":"As per international standards","iconKey":"shield","isEnabled":true},{"id":"vp-3","title":"Global Supply","desc":"Bulk, containerized & vessel quantities","iconKey":"globe","isEnabled":true},{"id":"vp-4","title":"Reliable Partner","desc":"Long-term business relationships","iconKey":"handshake","isEnabled":true}]}', 2),
('about', 'About Us', 1, '{"isEnabled":true,"eyebrow":"ABOUT US","heading":"Global Supply of Industrial Minerals & Raw Materials","paragraph1":"is a Government of India–licensed manufacturer and trader serving domestic and global markets with industrial raw materials, minerals, metals, and scrap.","paragraph2":"Our sourcing network enables us to offer materials in bulk, containerized, and vessel quantities, subject to availability and buyer specifications. All materials can be supplied against buyer-approved specifications, inspection requirements, and applicable international trade standards.","operationalFootprint":"With primary administrative headquarters in Alleppey, Kerala and heavy biomass manufacturing facilities in Davanagere, Karnataka, Rich-Mount operates integrated logistics connecting mining concessions in Karnataka, Odisha, and Rajasthan directly to major maritime gateway ports including Mangalore, Cochin, Chennai, Haldia, and Mundra.","quoteLine1":"Trusted Materials","quoteLine2":"for a Stronger,","quoteHighlight":"Sustainable World.","image":"/assets/images/hero-maritime-export-port.jpg","brands":["Iron Ore & Ores","Biomass Fuel","Spices Export","FMCG Products"]}', 3),
('industries', 'Key Industries We Serve', 1, '{"isEnabled":true,"eyebrow":"KEY INDUSTRIES WE SERVE","heading":"Engineered Sourcing for Heavy Manufacturing","subtitle":"Tailoring chemical purity, physical sizing, and delivery schedules to the exact operational needs of industrial consumers worldwide.","items":[{"id":"ind-0","name":"Steel Mills","iconKey":"factory","tagline":"Integrated steel plants, mini steel mills, EAF/IF, blast furnaces, DRI sponge iron, sinter & pellet plants","materials":["Iron Ore Lumps & Fines","DRI Pellets","Manganese Ore","Limestone Flux","Mill Scale"],"isEnabled":true},{"id":"ind-1","name":"Foundries","iconKey":"flame","tagline":"Iron & steel foundries, non-ferrous casting, moulding sands, desulfurization fluxes","materials":["Quartz Foundry Sand","High-grade Manganese","Cast Iron Scrap","Lime Flux"],"isEnabled":true},{"id":"ind-2","name":"Ferroalloy Producers","iconKey":"layers","tagline":"High-Carbon Ferro Manganese (HC FeMn), Silico Manganese (SiMn), Charge Chrome & Ferro-Silicon","materials":["Manganese Ore (High Mn/Fe)","Quartzite Lumps","Chrome Ore","Mill Scale"],"isEnabled":true},{"id":"ind-3","name":"Cement Plants","iconKey":"building","tagline":"Raw meal iron corrector, clinker flux, cement retarders, and kiln alternative fuels","materials":["Limestone (High CaO)","Mill Scale (68%+ Total Fe)","Gypsum (FGD/Natural)","Biomass Fuel"],"isEnabled":true},{"id":"ind-4","name":"Refractory Manufacturers","iconKey":"grid","tagline":"High-alumina & silica bricks, magnesite-chrome refractories, monolithic castables","materials":["High-Purity Quartz","Refractory Chrome Ore","Industrial Silica","Calcined Minerals"],"isEnabled":true},{"id":"ind-5","name":"Mineral Processing Industries","iconKey":"cog","tagline":"Beneficiation plants, micronizing facilities, synthetic pigments, and chemical processors","materials":["Quartz Powder & Silica","Manganese Concentrate","Sea Shell Calcium","Biochar"],"isEnabled":true},{"id":"ind-6","name":"Manufacturing Companies","iconKey":"warehouse","tagline":"Glass container manufacturing, ceramics, solar PV ingot crucibles, paints, and biomass boilers","materials":["Low-Iron Quartz Glass Grade","Biomass Pellets & Briquettes","FMCG & Agro Commodities"],"isEnabled":true}]}', 4),
('products', 'Our Products', 1, '{"isEnabled":true,"eyebrow":"OUR PRODUCTS","heading":"A Complete Range of Industrial Minerals","subtitle":"Sourced according to the technical requirements of the end-use industry against buyer-approved chemical and physical specifications."}', 5),
('statsBanner', 'Stats & CTA Banner', 1, '{"isEnabled":true,"stats":[{"id":"stat-1","label":"Global Reach","value":"30+","sublabel":"Countries Served","iconKey":"globe","isEnabled":true},{"id":"stat-2","label":"Flexible Supply","value":"Bulk, Containerized","sublabel":"& Vessel Quantities","iconKey":"truck","isEnabled":true},{"id":"stat-3","label":"Quality Focus","value":"100%","sublabel":"Compliance Driven","iconKey":"shield","isEnabled":true},{"id":"stat-4","label":"Trusted Partner","value":"Long-term","sublabel":"Business Relationships","iconKey":"users","isEnabled":true}],"ctaEyebrow":"LET\'S WORK TOGETHER","ctaLine1":"Reliable Supply.","ctaHighlight":"Sustainable Growth.","ctaButtonText":"Request a Quote"}', 6),
('quality', 'Quality & QC', 1, '{"isEnabled":true,"eyebrow":"QUALITY ASSURANCE & TECHNICAL VERIFICATION","heading":"Pre-Shipment Quality Control & Trade Documentation","subtitle":"Every shipment undergoes systematic testing, third-party inspection (SGS, Intertek, Bureau Veritas), and comprehensive compliance documentation before vessel dispatch.","mineralsLabImage":"/assets/images/product-chrome-ore.jpg","scrapLabImage":"/assets/images/product-metal-scrap-yard.jpg","showFlowTab":true,"showTestingTab":true,"showDocsTab":true,"steps":[{"step":"01","title":"Source Identification","desc":"Screening qualified mines, beneficiation plants, and certified processing hubs."},{"step":"02","title":"Supplier Verification","desc":"Auditing statutory mining leases, GST compliance, and production capacity."},{"step":"03","title":"Sample Collection","desc":"Representative sampling as per ISO 3082 standards across stockpiles."},{"step":"04","title":"Laboratory Testing","desc":"XRF spectrometry, moisture titration, and physical sieve distribution tests."},{"step":"05","title":"Buyer Spec Matching","desc":"Cross-verifying empirical test results against the buyer’s technical contract."},{"step":"06","title":"Commercial Offer","desc":"Issuing transparent FOB, CFR, or CIF pricing with defined payment terms."},{"step":"07","title":"Pre-Shipment Inspection","desc":"Engagement of SGS, Intertek, or Bureau Veritas for independent verification."},{"step":"08","title":"Loading Supervision","desc":"Continuous tally, hatch inspection, and container stuffing monitoring."},{"step":"09","title":"Documentation","desc":"Issuance of COA, CoO, draft survey, weight slips, and custom clearances."},{"step":"10","title":"Global Shipment","desc":"Tracking vessel departures and courier delivery of original negotiable trade documents."}],"docs":[{"id":"1","title":"Commercial Invoice & Packing List","desc":"Legally compliant international export invoice detailing commodity HS codes, net/gross weights, and itemization."},{"id":"2","title":"Certificate of Origin (CoO)","desc":"Government / Chamber of Commerce certified document for preferential customs duty treatment."},{"id":"3","title":"Certificate of Analysis (COA)","desc":"Comprehensive chemical composition breakdown, tested against ISO and ASTM laboratory standards."},{"id":"4","title":"Material Test Certificate (MTC) / Lab Report","desc":"Batch-specific testing report showing mechanical strength, sieve analysis, and moisture content."},{"id":"5","title":"Weight Certificate & Draft Survey Report","desc":"Certified weighbridge records or marine draft survey verification at loading berth."},{"id":"6","title":"Third-Party Inspection Certificate (SGS / Intertek / BV)","desc":"Independent surveyor confirmation of specification compliance, cargo condition, and quantity."},{"id":"7","title":"Photos & Loading Evidence Dossier","desc":"High-resolution photographic records of cargo, container stuffing, hatch sealing, and vessel holds."},{"id":"8","title":"Fumigation Certificate","desc":"Government-authorized quarantine fumigation for timber pallets and agricultural cargo."},{"id":"9","title":"Phytosanitary Certificate","desc":"Export plant health certification for spices, biomass, and agro commodities."},{"id":"10","title":"Material Safety Data Sheet (MSDS / SDS)","desc":"Safety classification, handling guidelines, storage requirements, and non-flammability statements."},{"id":"11","title":"Radiation Screening Inspection","desc":"Strict radioactive dosimeter test report (0.00 μSv/h) mandated for scrap metal and mineral shipments."},{"id":"12","title":"Non-Hazardous Declaration","desc":"Official steamship line declaration confirming non-IMO, non-DG cargo status for smooth port handling."},{"id":"13","title":"Export Documentation & Shipping Bill","desc":"Indian Customs ICEGATE clearance and shipping bill documentation."},{"id":"14","title":"Ocean Bill of Lading (Clean on Board B/L)","desc":"Negotiable maritime document issued by premier container liners and shipowners."},{"id":"15","title":"Marine Cargo Insurance Policy","desc":"All-risk coverage under Institute Cargo Clauses (A) up to 110% of CIF transaction value."}]}', 7),
('globalTrade', 'Global Trade', 1, '{"isEnabled":true,"eyebrow":"GLOBAL MARITIME TRADE & EXPORT LOGISTICS","heading":"Worldwide Maritime Corridors & Trade Execution","subtitle":"Connecting Indian mineral belts and processing plants directly to steel mills, glassworks, and cement ports across 30+ countries via bulk vessel charters and heavy-duty containerized shipping.","gatewayPortsCount":"5","buyerCountriesCount":"30+","maxParcelCapacity":"55K MT","bulkVesselImage":"/assets/images/hero-maritime-export-port.jpg","containerFreightImage":"/assets/images/product-metal-scrap-yard.jpg","exportMatrix":[{"label":"Origin","value":"India (Mine-mouth / Processing Hubs) & Approved International Sourcing"},{"label":"Supply Modes","value":"Bulk Vessel (Handysize / Supramax) • Breakbulk • 20ft Containerized (FCL)"},{"label":"Trade Terms","value":"FOB (Indian Ports) • CFR • CIF (Destination Ports Worldwide)"},{"label":"Packing Formats","value":"Loose Bulk in Ship Holds • 1.0–1.4 MT Jumbo Bags • 50 kg HDPE Bags • Buyer Custom"},{"label":"Quantity Flexibility","value":"Trial Shipments (500–1,000 MT) • Spot Cargoes • Monthly Long-term Supply Contracts"},{"label":"Inspection Protocol","value":"SGS / Intertek / Bureau Veritas / Mine-site Laboratory Inspection Available"},{"label":"Payment Terms","value":"Irrevocable Letter of Credit (LC at sight) • TT (Telegraphic Transfer) as agreed"}]}', 8),
('whyUs', 'Why Buy From Us', 1, '{"isEnabled":true,"eyebrow":"WHY BUY FROM US","heading":"Built for Industrial Reliability & Trust","subtitle":"Why steel plants, foundries, and cement conglomerates choose Rich-Mount Metallic & Allied Exporters as their long-term supply partner.","items":[{"id":"wu-1","title":"Industrial-Grade Sourcing","desc":"Materials are sourced strictly according to the technical requirements and furnace thermodynamics of the end-use industry.","iconKey":"target","isEnabled":true},{"id":"wu-2","title":"Specification-Based Supply","desc":"We work against the buyer’s required chemical, physical, and size specifications rather than offering generic commodity grades.","iconKey":"sliders","isEnabled":true},{"id":"wu-3","title":"Quality Verification","desc":"Independent third-party inspection (SGS, Intertek, Bureau Veritas) and laboratory testing can be arranged for qualifying transactions.","iconKey":"check","isEnabled":true},{"id":"wu-4","title":"Consistent Supply Programs","desc":"For suitable commodities and approved sources, we develop recurring monthly supply contracts and guaranteed laycan schedules.","iconKey":"repeat","isEnabled":true},{"id":"wu-5","title":"Export Documentation","desc":"We handle complete documentation required for international commodity shipments including COA, Certificate of Origin, and B/L.","iconKey":"file","isEnabled":true},{"id":"wu-6","title":"Competitive Procurement","desc":"Our sourcing network enables us to consolidate material directly from primary producers, processors, and industrial generators.","iconKey":"trending","isEnabled":true}]}', 9),
('blog', 'Market Blog', 1, '{"isEnabled":true,"eyebrow":"MARKET REPORTS & TECHNICAL INSIGHTS","heading":"Industrial Minerals & Export Whitepapers","subtitle":"Metallurgical insights, export logistics guides, and raw material grading standards authored by Rich-Mount specialists."}', 10),
('rfq', 'Request a Quote (RFQ)', 1, '{"isEnabled":true,"eyebrow":"COMMERCIAL DESK","heading":"Request a Technical & Commercial Offer","subtitle":"Submit your specific chemical thresholds, quantity, destination port, and delivery schedule. Our technical team responds within 24 business hours."}', 11),
('contact', 'Contact & Facilities', 1, '{"isEnabled":true,"eyebrow":"CONNECT WITH OUR GLOBAL EXPORT DESK","heading":"Registered Offices & Production Facilities","subtitle":"Reach our administrative headquarters in Alleppey, Kerala, our production facility in Kottayam, Kerala, or our biomass production unit in Davanagere, Karnataka.","headOfficeImage":"/assets/images/hero-maritime-export-port.jpg","biomassFacilityImage":"/assets/images/industrial-biomass-pellets.jpg","keralaFacility":{"isEnabled":true,"name":"RICHMOUNT KOTTAYAM","badge":"Production Facility II · Kottayam, Kerala","unitTitle":"Kerala Industrial Processing & Production Unit","address":"RICHMOUNT KOTTAYAM, Kottayam District, Kerala, India","state":"Kerala, India","gpsLabel":"9.642009, 76.496506","mapUrl":"https://maps.google.com/?q=9.642009,76.496506","image":"/assets/images/mineral-high-purity-quartz.jpg"}}', 12),
('socialMedia', 'Social Media Links', 1, '{"isEnabled":true,"showInTopBar":false,"showInFooter":true}', 13),
('footer', 'Footer', 1, '{"isEnabled":true,"sloganEyebrow":"INDUSTRIAL RAW MATERIALS • MINERALS • METALS • SCRAP • SPICES • BIOMASS FUEL • FMCG","sloganHeading":"Reliable Sourcing. Verified Quality. Global Supply.","motto":"Minerals for a Better Tomorrow","showMotto":true}', 14),
('chatWidget', 'Trade Desk Chat Widget', 1, '{"isEnabled":true,"title":"Rich-Mount Export Advisor","subtitle":"Direct WhatsApp Available","welcomeMessage":"Welcome to the Rich-Mount & Richexim Export Desk. I can help you with technical specifications (Fe %, SiO₂, Mn %), inspection standards, container stuffing, or shipping incoterms (FOB/CFR/CIF)."}', 15)
ON DUPLICATE KEY UPDATE `section_key`=VALUES(`section_key`);

-- 6. Seed social_links
INSERT INTO `social_links` (`id`, `platform`, `label`, `url`, `is_enabled`, `sort_order`)
VALUES
('social-linkedin', 'linkedin', 'LinkedIn', 'https://www.linkedin.com/company/richexim', 1, 1),
('social-facebook', 'facebook', 'Facebook', 'https://www.facebook.com/richexim', 1, 2),
('social-instagram', 'instagram', 'Instagram', 'https://www.instagram.com/richexim', 1, 3),
('social-twitter', 'twitter', 'X / Twitter', 'https://x.com/richexim', 1, 4),
('social-youtube', 'youtube', 'YouTube', 'https://www.youtube.com/@richexim', 1, 5),
('social-whatsapp', 'whatsapp', 'WhatsApp Export Desk', 'https://wa.me/918105233700', 1, 6)
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 7. Seed media_assets (All 12 Built-in Realistic Website Photographs)
INSERT INTO `media_assets` (`id`, `title`, `url`, `category`, `mime_type`)
VALUES
('img-1', 'Iron Ore Quarry', '/assets/images/hero-iron-ore-quarry.jpg', 'Hero & Ores', 'image/jpeg'),
('img-2', 'Maritime Export Port', '/assets/images/hero-maritime-export-port.jpg', 'Hero & Logistics', 'image/jpeg'),
('img-3', 'Steelworks & Smelting', '/assets/images/hero-steel-metallurgy.jpg', 'Hero & Metallurgy', 'image/jpeg'),
('img-4', 'High-Purity Quartz', '/assets/images/mineral-high-purity-quartz.jpg', 'Minerals', 'image/jpeg'),
('img-5', 'Manganese Ore', '/assets/images/mineral-manganese-chrome-ore.jpg', 'Ores', 'image/jpeg'),
('img-6', 'Chrome Ore Lumps', '/assets/images/product-chrome-ore.jpg', 'Ores', 'image/jpeg'),
('img-7', 'Steel Mill Scale', '/assets/images/industrial-mill-scale-steel.jpg', 'Scrap & Scale', 'image/jpeg'),
('img-8', 'Limestone & Dolomite', '/assets/images/product-limestone-dolomite.jpg', 'Minerals', 'image/jpeg'),
('img-9', 'Natural & FGD Gypsum', '/assets/images/product-gypsum-mineral.jpg', 'Minerals', 'image/jpeg'),
('img-10', 'Biomass Pellets', '/assets/images/industrial-biomass-pellets.jpg', 'Biomass', 'image/jpeg'),
('img-11', 'Metal Scrap Yard', '/assets/images/product-metal-scrap-yard.jpg', 'Scrap & Scale', 'image/jpeg'),
('img-12', 'Spices & Agro Export', '/assets/images/product-spices-export.jpg', 'Allied', 'image/jpeg')
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 8. Seed products (All 11 Industrial Raw Material & Mineral Products)
INSERT INTO `products` (`id`, `name`, `category`, `tagline`, `badge`, `image`, `standard_origin`, `min_order`, `packing_options`, `supplied_items`, `specs`, `applications`, `is_featured`, `is_enabled`, `sort_order`)
VALUES
('iron-ore', 'Iron Ore & Its Products', 'ores', 'Lumps • Fines • Pellet Iron • DRI Pellets • Beneficiated Ore', 'Core Export', '/assets/images/hero-iron-ore-quarry.jpg', 'India (Bellary, Odisha, Barbil, Goa)', '5,000 MT (Vessel) / 500 MT (Containerized)', '["Bulk in Vessel holds","Breakbulk","20ft Containerized (approx. 27 MT/container)"]', '["Iron Ore Lumps (5-18mm / 10-30mm)","Iron Ore Fines (-10mm)","Pellet Iron (DR & BF Grade)","DRI Pellets","Beneficiated Iron Ore","High-grade Iron Ore (64-67%+ Fe)","Medium & Low-grade Iron Ore"]', '[{"parameter":"Fe (Total Iron)","requirement":"55% – 67%+ (Tailored to buyer contract)"},{"parameter":"Fe₂O₃","requirement":"Reported where applicable"},{"parameter":"SiO₂ (Silica)","requirement":"1.5% – 5.0% max (Buyer specified)"},{"parameter":"Al₂O₃ (Alumina)","requirement":"1.2% – 3.5% max (Buyer specified)"},{"parameter":"P (Phosphorus)","requirement":"0.03% – 0.08% max"},{"parameter":"S (Sulphur)","requirement":"0.02% – 0.05% max"},{"parameter":"Moisture (Free H₂O)","requirement":"5.0% – 8.0% max (dry basis settlement)"},{"parameter":"LOI (Loss on Ignition)","requirement":"Reported as per laboratory analysis"},{"parameter":"Size / Sizing","requirement":"Lump (10–30mm / 5–18mm) / Fines (0–10mm)"},{"parameter":"Oversize / Undersize","requirement":"Controlled as per contract (typically ≤5%)"}]', '["Integrated steel plants & Blast furnaces (BF)","Sponge iron & Direct Reduced Iron (DRI) rotary kilns","Pelletizing and Sintering plants","Foundries and electric arc furnaces","Ferroalloy industries"]', 1, 1, 1),
('quartz-ore', 'Quartz Ore / Quartz', 'minerals', 'High-Purity Quartz • Quartzite • Silica Sand • Glass Grade', 'High Purity', '/assets/images/mineral-high-purity-quartz.jpg', 'India (Rajasthan, Andhra Pradesh, Telangana)', '500 MT (Containerized) / 3,000 MT (Bulk)', '["1.0 – 1.4 MT Jumbo Bags (with liner)","50 kg HDPE Bags","Loose Bulk"]', '["Quartz Lumps (Translucent & Milky)","High-Purity Quartz (SiO₂ 99.5%–99.9%)","Quartzite Rock","Quartz Sand & Silica Sand","Quartz Grit & Quartz Powder (100–300 Mesh)","Industrial Silica","Low-Iron Quartz (<0.02% Fe₂O₃)","Glass-grade & Optical Quartz"]', '[{"parameter":"SiO₂","requirement":"Typically 95% – 99.9% (Application dependent)"},{"parameter":"Fe₂O₃","requirement":"< 0.02% for high purity; max 0.05% for glass"},{"parameter":"Al₂O₃","requirement":"0.05% – 0.50% max (Buyer specified)"},{"parameter":"CaO","requirement":"< 0.05% (Buyer specified)"},{"parameter":"MgO","requirement":"< 0.05% (Buyer specified)"},{"parameter":"TiO₂","requirement":"< 0.01% critical for optics/glass"},{"parameter":"Moisture","requirement":"< 0.5% max (Dry basis)"},{"parameter":"LOI","requirement":"< 0.3% max"},{"parameter":"Particle Size","requirement":"0.1–0.6mm (Sand) / 10–50mm (Lumps) / 200 Mesh"},{"parameter":"Whiteness","requirement":"88% – 96%+ (Photometric reflection test)"}]', '["Solar Photovoltaic Ingot & Semiconductor crucible production","Container & Float Glass manufacturing","Ceramic and Porcelain body & glazes","Ferro-silicon and Silicon metal smelting","Engineered quartz stone slabs & tiles","Refractory crucibles and foundry moulding"]', 1, 1, 2),
('manganese-ore', 'Manganese Ore', 'ores', 'Lumps • Fines • High/Medium/Low Grade • Concentrate', 'Smelting Grade', '/assets/images/mineral-manganese-chrome-ore.jpg', 'India (Madhya Pradesh, Maharashtra, Odisha)', '1,000 MT (Container) / 10,000 MT (Vessel)', '["Bulk in Vessel holds","1.25 MT Jumbo bags","20ft Containerized"]', '["Manganese Ore Lumps (10–75mm)","Manganese Ore Fines (0–10mm)","Manganese Beneficiated Concentrate","High-grade Manganese Ore (Mn 44%–48%+)","Medium-grade Manganese Ore (Mn 36%–42%)","Low-grade Siliceous Manganese Ore (Mn 28%–32%)","Manganese-bearing Industrial Minerals"]', '[{"parameter":"Mn (Manganese)","requirement":"28% – 48%+ (Major commercial grade marker)"},{"parameter":"Fe (Iron)","requirement":"4.0% – 8.0% max (Buyer specified)"},{"parameter":"SiO₂ (Silica)","requirement":"6.0% – 14.0% (Application dependent)"},{"parameter":"Al₂O₃ (Alumina)","requirement":"3.0% – 6.0% max"},{"parameter":"P (Phosphorus)","requirement":"0.08% – 0.15% max (Critical for ferroalloys)"},{"parameter":"S (Sulphur)","requirement":"0.01% – 0.03% max"},{"parameter":"Moisture","requirement":"5% – 7% max"},{"parameter":"Mn/Fe Ratio","requirement":"5.5:1 – 7.5:1 (Optimized for ferroalloys)"},{"parameter":"Size","requirement":"Lump (10–75mm) / Fines / Pellet feed"}]', '["High-Carbon Ferro Manganese (HC FeMn) production","Silico Manganese (SiMn) smelting","Steel desulfurization and alloying","Dry cell battery & Lithium-ion precursor raw materials","Welding electrodes and flux formulations"]', 1, 1, 3),
('chrome-ore', 'Chrome Ore', 'ores', 'Lumps • Fines • High Cr:Fe Ratio • Metallurgical Grade', 'Specialty Ore', '/assets/images/product-chrome-ore.jpg', 'India (Sukinda, Odisha) & Global Approved Sources', '500 MT', '["Loose Bulk","1.25 MT Big Bags","Containerized"]', '["Chromite Ore Lumps (10–50mm)","Chromite Fines & Concentrates","High Cr:Fe Ratio Smelting Ore (Cr₂O₃ 42%–52%)","Refractory Grade Chrome Ore","Chemical Grade Chromite"]', '[{"parameter":"Cr₂O₃","requirement":"38% – 52%+ (Commercial evaluation grade)"},{"parameter":"Cr:Fe Ratio","requirement":"2.4:1 to 3.0:1 (Critical for Charge Chrome)"},{"parameter":"SiO₂","requirement":"2.5% – 6.0% max"},{"parameter":"Al₂O₃","requirement":"10.0% – 14.0% typical"},{"parameter":"P (Phosphorus)","requirement":"0.007% – 0.015% max"},{"parameter":"S (Sulphur)","requirement":"0.02% max"},{"parameter":"Physical Sizing","requirement":"Lumps 10–50mm (min 85%) / Fines 0–3mm"}]', '["High Carbon Ferrochrome & Charge Chrome production","Stainless Steel manufacturing","Magnesite-Chrome refractory brick production","Foundry sands for heavy alloy casting","Chromium chemicals (Dichromate, pigments)"]', 1, 1, 4),
('mill-scale', 'Mill Scale', 'scrap', 'Steel Mill Scale • Hot Rolling Scale • High Total Fe', 'Circular Resource', '/assets/images/industrial-mill-scale-steel.jpg', 'Primary Indian Steel Mills & Rolling Facilities', '1,000 MT (Containerized) / 5,000 MT (Bulk Vessel)', '["Bulk Vessel Cargo","20ft Containerized with plastic liner","Jumbo Bags"]', '["Steel Mill Scale from Hot Rolling Mills","Continuous Casting Mill Scale","Mill Scale Fines (-5mm)","Processed / Double-Screened Mill Scale","Iron Oxide Scale for Cement Clinker"]', '[{"parameter":"Total Fe","requirement":"68% – 72%+ (High metallic/oxide concentration)"},{"parameter":"FeO","requirement":"45% – 60% (Crucial for sinter kinetics)"},{"parameter":"Fe₂O₃","requirement":"25% – 35%"},{"parameter":"Metallic Fe","requirement":"1% – 5% where applicable"},{"parameter":"SiO₂","requirement":"0.5% – 2.0% max"},{"parameter":"Al₂O₃","requirement":"0.2% – 1.0% max"},{"parameter":"CaO + MgO","requirement":"0.5% – 1.5% max"},{"parameter":"Oil & Grease","requirement":"< 0.5% max (Controlled for furnace safety)"},{"parameter":"Moisture","requirement":"< 3.0% max"},{"parameter":"Foreign Matter","requirement":"Nil / Strictly magnetically cleaned"},{"parameter":"Particle Size","requirement":"0 – 10mm (90% passing)"}]', '["Cement clinker manufacturing (iron corrector component)","Sinter plant feed in integrated steel works","Pelletizing and DRI sponge iron enrichment","Synthetic iron oxide pigments and ferrites","Ferroalloy furnace charge additive"]', 1, 1, 5),
('limestone', 'Limestone & Dolomite', 'minerals', 'Lumps • Chips • Powder • Calcitic & High-Calcium Grade', 'Industrial Flux', '/assets/images/product-limestone-dolomite.jpg', 'India (Rajasthan, Gujarat, Andhra Pradesh, UAE)', '1,000 MT (Container) / 10,000 MT (Vessel)', '["Loose Bulk in Vessel","1.35 MT Jumbo Bags","Containerized"]', '["Limestone Lumps (20–60mm / 40–80mm)","Limestone Chips (5–20mm)","Limestone Grit & Powder (100–300 Mesh)","Calcitic & High-Calcium Limestone (CaCO₃ > 92%)","Industrial & Chemical Grade Limestone","Cement-grade & Steel-grade Flux Limestone"]', '[{"parameter":"CaCO₃","requirement":"88% – 96%+ (Major commercial parameter)"},{"parameter":"CaO","requirement":"48% – 54%+ (Major flux marker)"},{"parameter":"MgO","requirement":"0.8% – 3.5% max (or tailored for dolomite flux)"},{"parameter":"SiO₂","requirement":"0.5% – 3.0% max"},{"parameter":"Al₂O₃","requirement":"0.2% – 1.0% max"},{"parameter":"Fe₂O₃","requirement":"< 0.3% (Critical for glass & paper grades)"},{"parameter":"Sulphur (S)","requirement":"< 0.05% max"},{"parameter":"Phosphorus (P)","requirement":"< 0.02% max"},{"parameter":"Moisture","requirement":"< 1.5% max"},{"parameter":"LOI","requirement":"42% – 44%"},{"parameter":"Size","requirement":"Lumps 20–80mm / Aggregate 10–20mm / Micronized"}]', '["Blast Furnace & Electric Arc Furnace steelmaking flux","Portland cement raw meal composition","Quicklime (CaO) and Hydrated Lime manufacturing","Flue Gas Desulfurization (FGD) scrubbers in power plants","Glass, ceramics, paints, paper fillers, and agriculture"]', 1, 1, 6),
('gypsum', 'Gypsum (Natural & Chemical FGD)', 'minerals', 'Natural Rock Gypsum • FGD Gypsum • Plaster Grade', 'Construction', '/assets/images/product-gypsum-mineral.jpg', 'India & Oman / Iran approved origins', '2,000 MT', '["Bulk Vessel","1 MT Big Bags","Containerized"]', '["Natural Rock Gypsum (CaSO₄·2H₂O > 85%–92%)","FGD Gypsum (Flue Gas Desulfurization Grade)","Phospho-gypsum for Cement Retarder","Plaster of Paris (POP) Grade Calcined Gypsum","Agricultural Gypsum Soil Conditioner"]', '[{"parameter":"Purity (CaSO₄·2H₂O)","requirement":"85% – 94%+"},{"parameter":"SO₃","requirement":"38% – 44%+"},{"parameter":"CaO","requirement":"28% – 32%"},{"parameter":"SiO₂","requirement":"1.0% – 3.5% max"},{"parameter":"Chlorides (Cl)","requirement":"< 0.02% max"},{"parameter":"Free Moisture","requirement":"1.0% max (Natural) / < 8% (FGD)"},{"parameter":"Size","requirement":"0–50mm Rock / Screened powder"}]', '["Cement set retarder (added at 3–5% during clinker grinding)","Drywall and plasterboard manufacturing","Moulds for ceramic slip casting and dental plaster","Soil saline reclamation in precision agriculture"]', 1, 1, 7),
('biomass-fuel', 'Biomass Fuel & Briquettes', 'allied', 'Wood Chips • Rice Husk Pellets • Biochar • Activated Carbon', 'Clean Energy', '/assets/images/industrial-biomass-pellets.jpg', 'Rich-Mount Facility (Davenagere, Karnataka, India)', '50 MT (Trucks) / 200 MT (Export Container)', '["50kg Woven PP Bags","1 MT Jumbo Bags","Loose Bulk"]', '["Biomass Wood Chips & Sawdust Pellets","Rice Husk Pellets & Briquettes","Groundnut Shell & Coffee Husk Pellets","Palm Kernel Shell (PKS) & Palm Seed Husks","Biochar Carbonized Materials","Activated Charcoal for Water & Gas Filtration","White Coal Industrial Briquettes (90mm / 70mm)"]', '[{"parameter":"Gross Calorific Value (GCV)","requirement":"3,800 – 4,800+ kcal/kg"},{"parameter":"Moisture","requirement":"< 8% – 10% max"},{"parameter":"Ash Content","requirement":"< 3% – 8% (Depending on agro feedstock)"},{"parameter":"Volatile Matter","requirement":"65% – 75%"},{"parameter":"Fixed Carbon","requirement":"15% – 22%"},{"parameter":"Sulphur","requirement":"< 0.05% (Virtually zero SOx emissions)"},{"parameter":"Chlorine","requirement":"< 0.03% (Boiler tube protection)"}]', '["Thermal power plant co-firing & industrial boilers","Cement kiln alternative fuel (TDF/AFR substitution)","Process heating in textile, food, and chemical processing","Activated carbon manufacturing and water filtration","Carbon sequestration and regenerative agriculture"]', 1, 1, 8),
('scrap-metals', 'Ferrous & Non-Ferrous Scrap', 'scrap', 'HMS 1&2 • Shredded 211 • Copper • Aluminium • Brass', 'Recycling', '/assets/images/product-metal-scrap-yard.jpg', 'Domestic Industrial Dismantling & Global Sourced', '100 MT (Containerized)', '["20ft Containerized Loose","Bundled & Baled"]', '["Heavy Melting Steel Scrap (HMS 1 & 2 80:20)","ISRI 210 / 211 Shredded Steel Scrap","Cast Iron Scrap & Steel Turnings","Aluminium Tense, Tabor & Extrusion 6063 Scrap","Copper Millberry (ISRI Berry / Barley 99.9%)","Honey Brass & Mixed Non-Ferrous Scrap"]', '[{"parameter":"Quality Grade","requirement":"ISRI Standard Compliant"},{"parameter":"Metallic Yield","requirement":"92% – 98%+"},{"parameter":"Radiation Inspection","requirement":"0.00 μSv/h (Guaranteed Radiation-Free)"},{"parameter":"Explosives / Arms","requirement":"100% Free from arms, munitions, pressurized tanks"},{"parameter":"Moisture & Oil","requirement":"< 1.0% max"},{"parameter":"Non-metallic Impurities","requirement":"< 1% max"}]', '["Induction furnace and Electric Arc Furnace (EAF) steelmaking","Secondary Aluminium smelting ingots","Copper wire rod extrusion & brass billets","Foundry casting melt charges"]', 0, 1, 9),
('spices-agricultural', 'Spices & Agricultural Commodities', 'allied', 'Direct Farmer Sourcing • Black Pepper • Cardamom • Ginger', 'Direct Farm', '/assets/images/product-spices-export.jpg', 'Kerala & Western Ghats, India', '5 MT (LCL/FCL)', '["25kg Multi-wall Kraft paper bags with PE liner","50kg Jute bags"]', '["Malabar Black Pepper (Garbled / Ungarbled 500–550 GL)","Green Cardamom (Alleppey Green Extra Bold 8mm+)","Cochin Dry Ginger (Bleached & Unbleached)","Turmeric Fingers (High Curcumin > 3.5%–5%)","Clove & Nutmeg Whole","Value-added spice oleoresins and oils"]', '[{"parameter":"Purity","requirement":"99.5% minimum mechanically cleaned"},{"parameter":"Moisture","requirement":"< 11.5% max"},{"parameter":"Aflatoxin","requirement":"< 5 ppb (EU / US FDA standard compliant)"},{"parameter":"Volatile Oil","requirement":"Spices Board of India certified"}]', '["Commercial spice extraction & oleoresins","Food processing and seasoning blends","Pharmaceutical & nutraceutical supplements","Private kitchen gourmet retail"]', 0, 1, 10),
('fmcg-others', 'FMCG Products, Silica Sand & Sea Shells', 'allied', 'Industrial Silica Sand • Calcined Sea Shells • Packaged FMCG', 'Allied Range', '/assets/images/mineral-high-purity-quartz.jpg', 'Coastal India & Verified Manufacturing Partners', '20 MT', '["50kg PP Bags","1.25 MT Jumbo Bags"]', '["Washed Silica Sand (Foundry & Glass grade)","Marine Sea Shells & Crushed Oyster Shells (High Bio-Calcium)","Branded FMCG Commodities","Specialty Minerals & Processing Aids"]', '[{"parameter":"Silica Sand SiO₂","requirement":"98.5% – 99.2%"},{"parameter":"Sea Shell CaCO₃","requirement":"95% – 98% Bioactive Calcium"},{"parameter":"Grain Fineness Number (GFN)","requirement":"45 – 65 AFS"}]', '["Foundry mould core sand","Poultry & aquaculture calcium mineral supplement","Water filtration bed media","Export FMCG supply channels"]', 0, 1, 11)
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 9. Seed blog_posts (All 5 Articles)
INSERT INTO `blog_posts` (`id`, `title`, `slug`, `category`, `author`, `author_role`, `published_date`, `read_time`, `image`, `excerpt`, `content`, `is_published`, `tags`)
VALUES
('blog-1', 'Iron Ore Fe 55% to 67%+ Grading: Sourcing Metrics & Furnace Efficiency', 'iron-ore-fe-grading-furnace-efficiency', 'Ores & Metallurgy', 'Eng. K. V. Mohan', 'Chief Metallurgical Advisor, Rich-Mount', 'Sep 14, 2026', '6 min read', '/assets/images/hero-steel-metallurgy.jpg', 'An in-depth technical analysis on how varying Fe grades, gangue ratios (Al₂O₃ + SiO₂), and sizing impact productivity in Blast Furnaces and DRI rotary kilns.', '### Sourcing High-Yield Iron Ore in a Volatile Global Market\n\nFor integrated steel mills and sponge iron producers, iron ore is not merely a bulk commodity—it is a chemical recipe that directly governs furnace slag volume, coke rate, and thermal equilibrium. \n\n#### 1. Understanding Fe Thresholds\n- **High-Grade Ores (64%–67%+ Fe):** Minimize slag generation, cut blast furnace flux consumption by up to 18%, and significantly reduce carbon intensity per ton of hot metal (THM).\n- **Medium-Grade Ores (58%–63% Fe):** The workhorse for modern sinter plants when blended with high-grade concentrates to achieve optimal basicity.\n- **Low-Grade Ores (55%–57% Fe):** Economical feedstocks requiring beneficiation, dense media cyclone separation, and magnetic roasting prior to pelletizing.\n\n#### 2. The Critical Gangue Ratio (Al₂O₃ / SiO₂)\nWhile Fe percentage drives the price index, metallurgical engineers evaluate the **Alumina-to-Silica ratio**. High alumina (>2.5%) increases slag viscosity at elevated temperatures, requiring higher furnace hearth temperatures and increased coke consumption. At Rich-Mount, our quality control protocols ensure rigorous gangue profiling and customized sizing contracts to maintain seamless furnace tapping.\n\n#### 3. DRI Pellets vs. Lumps for Kiln Operation\nRotary kiln direct reduction processes require uniform thermal degradation indices. Our supplied DRI-grade pellets offer high cold crushing strength (CCS > 250 kg/pellet) and low degradation indices (RDI < 12%), mitigating catastrophic ring formation inside kilns.', 1, '["Iron Ore","Steelmaking","Blast Furnace","DRI Pellets","Metallurgy"]'),
('blog-2', 'High-Purity Quartz (SiO₂ > 99.8%) in Solar PV & Advanced Glass Manufacturing', 'high-purity-quartz-solar-pv-glass', 'Industrial Minerals', 'Dr. Anita Roy', 'Mineral Processing Specialist', 'Aug 29, 2026', '5 min read', '/assets/images/mineral-high-purity-quartz.jpg', 'Why low iron (Fe₂O₃ < 0.02%) and trace titanium purity in quartz ore are paramount for high-transmittance solar cover glass and semiconductor crucibles.', '### The Surging Demand for High-Purity Silica\n\nAs global solar photovoltaic installations surge past terawatt milestones, the demand for optical-grade low-iron silica sand and high-purity quartz has outpaced standard mining capacity.\n\n#### Key Buyer Specifications:\n1. **SiO₂ Concentration:** Minimum 99.5% for glass, exceeding 99.9% for quartz crucibles.\n2. **Iron Contamination:** Even 50 ppm of Fe₂O₃ introduces a greenish tint, diminishing solar panel light transmission and photovoltaic cell conversion efficiency.\n3. **Trace Element Limits:** Stringent thresholds on boron (<0.1 ppm), lithium, and aluminum to avoid crystallization defects during high-temperature fused silica manufacturing.\n\nRich-Mount’s dedicated quartz processing networks in southern and western India employ multi-stage acid leaching, flotation, and magnetic separation to guarantee consistent, low-iron quartz lumps and micronized silica powders.', 1, '["Quartz","Silica","Solar Energy","Glass Manufacturing","High Purity"]'),
('blog-3', 'Mill Scale Valorization: Economical Feedstock for Cement Clinker & Sinter Plants', 'mill-scale-cement-clinker-sinter', 'Industrial Recycling', 'Rajesh Varma', 'Head of Industrial Procurement', 'Aug 10, 2026', '4 min read', '/assets/images/industrial-mill-scale-steel.jpg', 'How secondary steel mill scale (68–72% Fe) provides an optimal iron corrector in cement kiln raw meals and reduces energy costs in sintering.', '### Transforming By-Products into Circular Industrial Value\n\nDuring hot rolling of steel billets and slabs, high-temperature oxidation generates mill scale—a dense, iron-rich oxide consisting of wüstite (FeO), hematite (Fe₂O₃), and magnetite (Fe₃O₄).\n\n#### Primary Industrial Uses:\n- **Cement Clinker Production:** Cement kilns require an iron corrective component (typically 1.5%–3.5% of raw meal) to form the tetracalcium aluminoferrite (C₄AF) flux phase. Mill scale\'s high total iron (>68% Fe) and minimal alumina content make it significantly superior to low-grade iron ore or laterite.\n- **Sinter Plant Recycling:** In integrated steelworks, screened mill scale reduces fuel consumption in sinter strands due to the exothermic oxidation of FeO to Fe₂O₃.\n- **Ferroalloy Additives:** Used as an oxidizer and iron source in ferro-silicon smelting.\n\nRich-Mount supplies screened, oil-controlled mill scale in containerized 20ft shipments with moisture barriers and vessel lots for international cement conglomerates.', 1, '["Mill Scale","Cement Plants","Circular Economy","Steel Recycling"]'),
('blog-4', 'Biomass Fuel Pellets & Briquettes: Decarbonizing Boilers with Agro-Waste', 'biomass-pellets-industrial-decarbonization', 'Renewable Fuel', 'S. N. Hegde', 'Plant Director, Davenagere Facility', 'Jul 22, 2026', '7 min read', '/assets/images/industrial-biomass-pellets.jpg', 'Operating from our Davenagere biomass facility, Rich-Mount manufactures high-calorific white coal briquettes and wood pellets to displace fossil coal.', '### Clean Industrial Thermal Energy\n\nIndustrial process boilers in textiles, pharmaceuticals, food processing, and chemical sectors face increasing carbon compliance penalties. Biomass briquettes and pellets present an immediate drop-in replacement for fossil thermal coal.\n\n#### Feedstock Diversity at our Davenagere Facility:\n- **Sawdust & Wood Shavings:** Premium high-density pellets with GCV > 4,400 kcal/kg and <1.5% ash.\n- **Rice Husk & Groundnut Shells:** High volatile matter ensures rapid ignition and stable furnace temperature gradients.\n- **Coffee Husk & Palm Waste:** Formulated briquettes with mechanical binding resistance for long-haul maritime container transport.\n\n#### Environmental Impact:\nBy utilizing agricultural residues that would otherwise be open-field incinerated, our biomass products provide carbon-neutral combustion with near-zero sulfur dioxide (SOx) emissions.', 1, '["Biomass","Renewable Energy","Pellets","Industrial Boilers","Decarbonization"]'),
('blog-5', 'The International Export Handbook: Navigating SGS Inspection, COA, and CIF Incoterms', 'international-export-handbook-inspection-incoterms', 'Global Trade & Logistics', 'V. Ramanathan', 'Director of International Trade', 'Jun 30, 2026', '8 min read', '/assets/images/hero-maritime-export-port.jpg', 'Comprehensive guidance on securing third-party inspection (SGS, Intertek, Bureau Veritas), managing letter of credit conditions, and mitigating moisture risk in bulk vessel charters.', '### Risk Mitigation in Bulk Mineral Export\n\nCross-border commodity procurement demands stringent verification before cargo leaves port berths. At Rich-Mount Metallic & Allied Exporters, our export operations adhere to international trade standard operating procedures.\n\n#### 1. Independent Third-Party Inspection\nNever rely solely on mill test certificates. For high-volume iron ore, manganese, and quartz shipments, independent inspection agencies (SGS, Intertek, Bureau Veritas) conduct:\n- Draft survey at loading and discharge ports for precise weight determination.\n- Incremental sampling during vessel conveyor loading as per ISO 3082 standards.\n- Laboratory Certificate of Analysis (COA) specifying moisture, Fe, SiO₂, and trace impurities.\n\n#### 2. CIF vs. FOB Trade Terms\n- **FOB (Free on Board):** Buyer assumes maritime chartering freight risk. Ideal for large trading houses with dedicated vessel fleets.\n- **CIF / CFR (Cost, Insurance & Freight):** Seller coordinates ocean freight, bunker adjustment factors (BAF), and Institute Cargo Clauses (A) insurance covering 110% of invoice value.\n\n#### 3. Complete Export Documentation Dossier\nEvery commercial shipment includes Commercial Invoice, Certificate of Origin, Bill of Lading, Weight Certificate, Fumigation Certificate, Non-Hazardous Declaration, and Radiation Screening certificates.', 1, '["Export","SGS Inspection","Incoterms","Maritime Logistics","Trade Finance"]')
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 10. Seed enquiries (Sample RFQs)
INSERT INTO `enquiries` (`id`, `product`, `required_grade`, `chemical_spec`, `size`, `quantity`, `monthly_requirement`, `destination_port`, `shipment_terms`, `packing_requirement`, `inspection_requirement`, `payment_terms`, `buyer_name`, `company_name`, `email`, `phone`, `notes`, `status`, `created_at`)
VALUES
('RFQ-2026-8941', 'Iron Ore Lumps (10-30mm)', 'Fe 64.5% Basis (63.5% reject)', 'Fe: 64.5%, SiO2: 2.8% max, Al2O3: 2.2% max, P: 0.05%, Moisture: 6% max', '10 - 30 mm (min 88%)', '55,000 MT', 'Recurring (1 Supramax per month for 12 months)', 'Qingdao Port, China', 'CFR', 'Bulk in Vessel holds', 'SGS Inspection at Loading Port', '100% Irrevocable LC at sight from Top 25 Prime Bank', 'David Chen', 'Apex Steel & Metallurgy Ltd', 'd.chen@apexsteel-metals.com', '+86 21 5889 4432', 'Please quote CFR Qingdao with laycan within 30 days. Need moisture guarantee.', 'Under Review', '2026-09-18 14:20:00'),
('RFQ-2026-8940', 'High-Purity Quartz Lumps', 'SiO2 99.7% min, Fe2O3 < 0.02%', 'SiO2: 99.8%, Fe2O3: 0.015%, Al2O3: 0.08%, Whiteness: 92%+', '20 - 60 mm Lumps', '1,200 MT', '200 MT monthly contract', 'Jebel Ali Port, UAE', 'CIF', '1.25 MT UV-resistant Jumbo Bags with inner polyethylene liner', 'Bureau Veritas Quality & Packing Certificate', '30% Advance TT, 70% against BL and COA copy', 'Tariq Al-Mansoor', 'Gulf Engineered Stone & Ceramics PJSC', 'tariq@gulfstone-ceramics.ae', '+971 4 883 9021', 'Sample required before dispatch. Whiteness is critical for artificial marble slabs.', 'Commercial Offer Sent', '2026-09-17 09:45:00'),
('RFQ-2026-8939', 'Steel Mill Scale', 'Total Fe 69% min, FeO 50% min', 'Total Fe: 70.2%, FeO: 52%, Oil: <0.3%, Moisture: <2.5%', '0 - 10 mm screened fines', '2,500 MT', 'Spot cargo trial', 'Chittagong Port, Bangladesh', 'CFR', '20ft Containerized (27 MT per container, bulk stuffed with liner)', 'SGS Weight & Chemical Analysis', 'LC at sight 90 days', 'Mohammed Kabir', 'Dhaka Cement Industries Ltd', 'm.kabir@dhakacement.bd', '+880 1711 498231', 'Urgent procurement for clinker production raw mix.', 'New', '2026-09-15 16:30:00')
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

-- 11. Seed chat_sessions & chat_messages (Sample Trade Desk Live Conversations)
INSERT INTO `chat_sessions` (`id`, `session_token`, `visitor_name`, `visitor_company`, `visitor_email`, `visitor_phone`, `page_url`, `status`, `unread_for_admin`, `unread_for_visitor`, `last_message`, `last_sender`, `last_message_at`, `created_at`)
VALUES
('CHAT-2026-1042', 'a8f4c19d7e32b5019f44d2a7e6c8b1349012ef56a7c8d901', 'Kenji Takahashi', 'Nippon Refractories Trading Co.', 'k.takahashi@nipponrefractories.jp', '+81 3 5521 8840', '/#products', 'open', 1, 0, 'Can you supply 1,500 MT low-iron Quartz Lumps (Fe2O3 < 0.02%) CFR Yokohama in 1.25 MT jumbo bags?', 'user', '2026-09-19 07:42:00', '2026-09-19 07:40:00'),
('CHAT-2026-1039', 'b3e7d92c4a18f6052c11e8b3d4a9c2784510fe23b6d7c812', 'Rashed Al-Suwaidi', 'Emirates Clinker & Cement LLC', 'rashed@emiratesclinker.ae', '+971 50 442 7819', '/#global-trade', 'resolved', 0, 0, 'Thank you, we have submitted RFQ-2026-8940 and await the SGS certificate sample.', 'user', '2026-09-18 11:25:00', '2026-09-18 11:10:00')
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

INSERT INTO `chat_messages` (`id`, `session_id`, `sender`, `sender_name`, `message`, `created_at`)
VALUES
('MSG-SEED-1042-1', 'CHAT-2026-1042', 'user', 'Kenji Takahashi', 'Hello, do you export high-purity quartz lumps for fused silica and glass plants?', '2026-09-19 07:40:00'),
('MSG-SEED-1042-2', 'CHAT-2026-1042', 'bot', 'Export Advisor', 'Our Quartz Ore supplies range from SiO₂ 95% to 99.9% high-purity grade. For glass and solar photovoltaic crucibles, we supply low-iron quartz with Fe₂O₃ < 0.02%, whiteness > 92%, and tightly classified grain sizes packed in 1.25 MT UV-protected jumbo bags.', '2026-09-19 07:40:05'),
('MSG-SEED-1042-3', 'CHAT-2026-1042', 'user', 'Kenji Takahashi', 'Can you supply 1,500 MT low-iron Quartz Lumps (Fe2O3 < 0.02%) CFR Yokohama in 1.25 MT jumbo bags?', '2026-09-19 07:42:00'),
('MSG-SEED-1039-1', 'CHAT-2026-1039', 'user', 'Rashed Al-Suwaidi', 'Do you provide SGS inspection and COA for Steel Mill Scale shipments to Jebel Ali?', '2026-09-18 11:10:00'),
('MSG-SEED-1039-2', 'CHAT-2026-1039', 'agent', 'admin', 'Yes Mr. Al-Suwaidi — every Mill Scale parcel to Jebel Ali includes independent SGS load-port sampling, Total Fe / FeO / Oil COA, and weighbridge certificates. Would you like us to prepare a 2,000 MT CIF quote?', '2026-09-18 11:18:00'),
('MSG-SEED-1039-3', 'CHAT-2026-1039', 'user', 'Rashed Al-Suwaidi', 'Thank you, we have submitted RFQ-2026-8940 and await the SGS certificate sample.', '2026-09-18 11:25:00')
ON DUPLICATE KEY UPDATE `id`=VALUES(`id`);

