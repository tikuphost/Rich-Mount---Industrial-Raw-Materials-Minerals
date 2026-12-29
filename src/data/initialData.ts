import { ProductItem, BlogPost, CompanyInfo, RFQEnquiry } from '../types';

export const COMPANY_INFO: CompanyInfo = {
  name: 'RICH-MOUNT METALLIC & ALLIED EXPORTERS PRIVATE LIMITED',
  shortName: 'Rich-Mount Metallic & Allied',
  license: 'Government of India–Licensed Manufacturer and Trader',
  yearEstablished: '2020',
  gst: '32AAKCR5112R1Z2',
  website: 'richexim.com',
  email: 'info@richexim.com',
  customerCare: '+91 8105233700',
  whatsApp: '+91 8105233700',
  emergencyContact: '+91 8971482255',
  logo: {
    sourceType: 'upload',
    presetId: 'mountain',
    imageUrl: '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png',
    darkImageUrl: '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png',
    height: 48,
    brandName: 'RICH-MOUNT',
    brandSubline: 'METALLIC & ALLIED EXPORTERS',
    showText: true
  },
  registeredOffice: {
    address: 'Richmount House, House No. 4/36, Thankipally Road, Kadakarapally PO, Alleppey District – 688529, Kerala, India',
    mapUrl: 'https://maps.google.com/?q=9.709812,76.297684'
  },
  biomassFacility: {
    address: 'Survey 90, Plot 30, Hanganwadi Industrial Area, Hanganwadi Village, Harihar Taluk, Davenagere District – 577601, Karnataka, India',
    mapUrl: 'https://maps.google.com/?q=4%C2%B029%2722.6%22N+75%C2%B047%2709.6%22E'
  },
  businessHours: 'Monday to Saturday, 8:00 AM – 5:00 PM',
  weeklyHoliday: 'Sunday'
};

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'iron-ore',
    name: 'Iron Ore & Its Products',
    category: 'ores',
    tagline: 'Lumps • Fines • Pellet Iron • DRI Pellets • Beneficiated Ore',
    badge: 'Core Export',
    image: '/assets/images/hero-iron-ore-quarry.jpg',
    suppliedItems: [
      'Iron Ore Lumps (5-18mm / 10-30mm)',
      'Iron Ore Fines (-10mm)',
      'Pellet Iron (DR & BF Grade)',
      'DRI Pellets',
      'Beneficiated Iron Ore',
      'High-grade Iron Ore (64-67%+ Fe)',
      'Medium & Low-grade Iron Ore'
    ],
    specs: [
      { parameter: 'Fe (Total Iron)', requirement: '55% – 67%+ (Tailored to buyer contract)' },
      { parameter: 'Fe₂O₃', requirement: 'Reported where applicable' },
      { parameter: 'SiO₂ (Silica)', requirement: '1.5% – 5.0% max (Buyer specified)' },
      { parameter: 'Al₂O₃ (Alumina)', requirement: '1.2% – 3.5% max (Buyer specified)' },
      { parameter: 'P (Phosphorus)', requirement: '0.03% – 0.08% max' },
      { parameter: 'S (Sulphur)', requirement: '0.02% – 0.05% max' },
      { parameter: 'Moisture (Free H₂O)', requirement: '5.0% – 8.0% max (dry basis settlement)' },
      { parameter: 'LOI (Loss on Ignition)', requirement: 'Reported as per laboratory analysis' },
      { parameter: 'Size / Sizing', requirement: 'Lump (10–30mm / 5–18mm) / Fines (0–10mm)' },
      { parameter: 'Oversize / Undersize', requirement: 'Controlled as per contract (typically ≤5%)' }
    ],
    applications: [
      'Integrated steel plants & Blast furnaces (BF)',
      'Sponge iron & Direct Reduced Iron (DRI) rotary kilns',
      'Pelletizing and Sintering plants',
      'Foundries and electric arc furnaces',
      'Ferroalloy industries'
    ],
    standardOrigin: 'India (Bellary, Odisha, Barbil, Goa)',
    minOrder: '5,000 MT (Vessel) / 500 MT (Containerized)',
    packingOptions: ['Bulk in Vessel holds', 'Breakbulk', '20ft Containerized (approx. 27 MT/container)'],
    isFeatured: true
  },
  {
    id: 'quartz-ore',
    name: 'Quartz Ore / Quartz',
    category: 'minerals',
    tagline: 'High-Purity Quartz • Quartzite • Silica Sand • Glass Grade',
    badge: 'High Purity',
    image: '/assets/images/mineral-high-purity-quartz.jpg',
    suppliedItems: [
      'Quartz Lumps (Translucent & Milky)',
      'High-Purity Quartz (SiO₂ 99.5%–99.9%)',
      'Quartzite Rock',
      'Quartz Sand & Silica Sand',
      'Quartz Grit & Quartz Powder (100–300 Mesh)',
      'Industrial Silica',
      'Low-Iron Quartz (<0.02% Fe₂O₃)',
      'Glass-grade & Optical Quartz'
    ],
    specs: [
      { parameter: 'SiO₂', requirement: 'Typically 95% – 99.9% (Application dependent)' },
      { parameter: 'Fe₂O₃', requirement: '< 0.02% for high purity; max 0.05% for glass' },
      { parameter: 'Al₂O₃', requirement: '0.05% – 0.50% max (Buyer specified)' },
      { parameter: 'CaO', requirement: '< 0.05% (Buyer specified)' },
      { parameter: 'MgO', requirement: '< 0.05% (Buyer specified)' },
      { parameter: 'TiO₂', requirement: '< 0.01% critical for optics/glass' },
      { parameter: 'Moisture', requirement: '< 0.5% max (Dry basis)' },
      { parameter: 'LOI', requirement: '< 0.3% max' },
      { parameter: 'Particle Size', requirement: '0.1–0.6mm (Sand) / 10–50mm (Lumps) / 200 Mesh' },
      { parameter: 'Whiteness', requirement: '88% – 96%+ (Photometric reflection test)' }
    ],
    applications: [
      'Solar Photovoltaic Ingot & Semiconductor crucible production',
      'Container & Float Glass manufacturing',
      'Ceramic and Porcelain body & glazes',
      'Ferro-silicon and Silicon metal smelting',
      'Engineered quartz stone slabs & tiles',
      'Refractory crucibles and foundry moulding'
    ],
    standardOrigin: 'India (Rajasthan, Andhra Pradesh, Telangana)',
    minOrder: '500 MT (Containerized) / 3,000 MT (Bulk)',
    packingOptions: ['1.0 – 1.4 MT Jumbo Bags (with liner)', '50 kg HDPE Bags', 'Loose Bulk'],
    isFeatured: true
  },
  {
    id: 'manganese-ore',
    name: 'Manganese Ore',
    category: 'ores',
    tagline: 'Lumps • Fines • High/Medium/Low Grade • Concentrate',
    badge: 'Smelting Grade',
    image: '/assets/images/mineral-manganese-chrome-ore.jpg',
    suppliedItems: [
      'Manganese Ore Lumps (10–75mm)',
      'Manganese Ore Fines (0–10mm)',
      'Manganese Beneficiated Concentrate',
      'High-grade Manganese Ore (Mn 44%–48%+)',
      'Medium-grade Manganese Ore (Mn 36%–42%)',
      'Low-grade Siliceous Manganese Ore (Mn 28%–32%)',
      'Manganese-bearing Industrial Minerals'
    ],
    specs: [
      { parameter: 'Mn (Manganese)', requirement: '28% – 48%+ (Major commercial grade marker)' },
      { parameter: 'Fe (Iron)', requirement: '4.0% – 8.0% max (Buyer specified)' },
      { parameter: 'SiO₂ (Silica)', requirement: '6.0% – 14.0% (Application dependent)' },
      { parameter: 'Al₂O₃ (Alumina)', requirement: '3.0% – 6.0% max' },
      { parameter: 'P (Phosphorus)', requirement: '0.08% – 0.15% max (Critical for ferroalloys)' },
      { parameter: 'S (Sulphur)', requirement: '0.01% – 0.03% max' },
      { parameter: 'Moisture', requirement: '5% – 7% max' },
      { parameter: 'Mn/Fe Ratio', requirement: '5.5:1 – 7.5:1 (Optimized for ferroalloys)' },
      { parameter: 'Size', requirement: 'Lump (10–75mm) / Fines / Pellet feed' }
    ],
    applications: [
      'High-Carbon Ferro Manganese (HC FeMn) production',
      'Silico Manganese (SiMn) smelting',
      'Steel desulfurization and alloying',
      'Dry cell battery & Lithium-ion precursor raw materials',
      'Welding electrodes and flux formulations'
    ],
    standardOrigin: 'India (Madhya Pradesh, Maharashtra, Odisha)',
    minOrder: '1,000 MT (Container) / 10,000 MT (Vessel)',
    packingOptions: ['Bulk in Vessel holds', '1.25 MT Jumbo bags', '20ft Containerized'],
    isFeatured: true
  },
  {
    id: 'chrome-ore',
    name: 'Chrome Ore',
    category: 'ores',
    tagline: 'Lumps • Fines • High Cr:Fe Ratio • Metallurgical Grade',
    badge: 'Specialty Ore',
    image: '/assets/images/product-chrome-ore.jpg',
    suppliedItems: [
      'Chromite Ore Lumps (10–50mm)',
      'Chromite Fines & Concentrates',
      'High Cr:Fe Ratio Smelting Ore (Cr₂O₃ 42%–52%)',
      'Refractory Grade Chrome Ore',
      'Chemical Grade Chromite'
    ],
    specs: [
      { parameter: 'Cr₂O₃', requirement: '38% – 52%+ (Commercial evaluation grade)' },
      { parameter: 'Cr:Fe Ratio', requirement: '2.4:1 to 3.0:1 (Critical for Charge Chrome)' },
      { parameter: 'SiO₂', requirement: '2.5% – 6.0% max' },
      { parameter: 'Al₂O₃', requirement: '10.0% – 14.0% typical' },
      { parameter: 'P (Phosphorus)', requirement: '0.007% – 0.015% max' },
      { parameter: 'S (Sulphur)', requirement: '0.02% max' },
      { parameter: 'Physical Sizing', requirement: 'Lumps 10–50mm (min 85%) / Fines 0–3mm' }
    ],
    applications: [
      'High Carbon Ferrochrome & Charge Chrome production',
      'Stainless Steel manufacturing',
      'Magnesite-Chrome refractory brick production',
      'Foundry sands for heavy alloy casting',
      'Chromium chemicals (Dichromate, pigments)'
    ],
    standardOrigin: 'India (Sukinda, Odisha) & Global Approved Sources',
    minOrder: '500 MT',
    packingOptions: ['Loose Bulk', '1.25 MT Big Bags', 'Containerized'],
    isFeatured: true
  },
  {
    id: 'mill-scale',
    name: 'Mill Scale',
    category: 'scrap',
    tagline: 'Steel Mill Scale • Hot Rolling Scale • High Total Fe',
    badge: 'Circular Resource',
    image: '/assets/images/industrial-mill-scale-steel.jpg',
    suppliedItems: [
      'Steel Mill Scale from Hot Rolling Mills',
      'Continuous Casting Mill Scale',
      'Mill Scale Fines (-5mm)',
      'Processed / Double-Screened Mill Scale',
      'Iron Oxide Scale for Cement Clinker'
    ],
    specs: [
      { parameter: 'Total Fe', requirement: '68% – 72%+ (High metallic/oxide concentration)' },
      { parameter: 'FeO', requirement: '45% – 60% (Crucial for sinter kinetics)' },
      { parameter: 'Fe₂O₃', requirement: '25% – 35%' },
      { parameter: 'Metallic Fe', requirement: '1% – 5% where applicable' },
      { parameter: 'SiO₂', requirement: '0.5% – 2.0% max' },
      { parameter: 'Al₂O₃', requirement: '0.2% – 1.0% max' },
      { parameter: 'CaO + MgO', requirement: '0.5% – 1.5% max' },
      { parameter: 'Oil & Grease', requirement: '< 0.5% max (Controlled for furnace safety)' },
      { parameter: 'Moisture', requirement: '< 3.0% max' },
      { parameter: 'Foreign Matter', requirement: 'Nil / Strictly magnetically cleaned' },
      { parameter: 'Particle Size', requirement: '0 – 10mm (90% passing)' }
    ],
    applications: [
      'Cement clinker manufacturing (iron corrector component)',
      'Sinter plant feed in integrated steel works',
      'Pelletizing and DRI sponge iron enrichment',
      'Synthetic iron oxide pigments and ferrites',
      'Ferroalloy furnace charge additive'
    ],
    standardOrigin: 'Primary Indian Steel Mills & Rolling Facilities',
    minOrder: '1,000 MT (Containerized) / 5,000 MT (Bulk Vessel)',
    packingOptions: ['Bulk Vessel Cargo', '20ft Containerized with plastic liner', 'Jumbo Bags'],
    isFeatured: true
  },
  {
    id: 'limestone',
    name: 'Limestone & Dolomite',
    category: 'minerals',
    tagline: 'Lumps • Chips • Powder • Calcitic & High-Calcium Grade',
    badge: 'Industrial Flux',
    image: '/assets/images/product-limestone-dolomite.jpg',
    suppliedItems: [
      'Limestone Lumps (20–60mm / 40–80mm)',
      'Limestone Chips (5–20mm)',
      'Limestone Grit & Powder (100–300 Mesh)',
      'Calcitic & High-Calcium Limestone (CaCO₃ > 92%)',
      'Industrial & Chemical Grade Limestone',
      'Cement-grade & Steel-grade Flux Limestone'
    ],
    specs: [
      { parameter: 'CaCO₃', requirement: '88% – 96%+ (Major commercial parameter)' },
      { parameter: 'CaO', requirement: '48% – 54%+ (Major flux marker)' },
      { parameter: 'MgO', requirement: '0.8% – 3.5% max (or tailored for dolomite flux)' },
      { parameter: 'SiO₂', requirement: '0.5% – 3.0% max' },
      { parameter: 'Al₂O₃', requirement: '0.2% – 1.0% max' },
      { parameter: 'Fe₂O₃', requirement: '< 0.3% (Critical for glass & paper grades)' },
      { parameter: 'Sulphur (S)', requirement: '< 0.05% max' },
      { parameter: 'Phosphorus (P)', requirement: '< 0.02% max' },
      { parameter: 'Moisture', requirement: '< 1.5% max' },
      { parameter: 'LOI', requirement: '42% – 44%' },
      { parameter: 'Size', requirement: 'Lumps 20–80mm / Aggregate 10–20mm / Micronized' }
    ],
    applications: [
      'Blast Furnace & Electric Arc Furnace steelmaking flux',
      'Portland cement raw meal composition',
      'Quicklime (CaO) and Hydrated Lime manufacturing',
      'Flue Gas Desulfurization (FGD) scrubbers in power plants',
      'Glass, ceramics, paints, paper fillers, and agriculture'
    ],
    standardOrigin: 'India (Rajasthan, Gujarat, Andhra Pradesh, UAE)',
    minOrder: '1,000 MT (Container) / 10,000 MT (Vessel)',
    packingOptions: ['Loose Bulk in Vessel', '1.35 MT Jumbo Bags', 'Containerized'],
    isFeatured: true
  },
  {
    id: 'gypsum',
    name: 'Gypsum (Natural & Chemical FGD)',
    category: 'minerals',
    tagline: 'Natural Rock Gypsum • FGD Gypsum • Plaster Grade',
    badge: 'Construction',
    image: '/assets/images/product-gypsum-mineral.jpg',
    suppliedItems: [
      'Natural Rock Gypsum (CaSO₄·2H₂O > 85%–92%)',
      'FGD Gypsum (Flue Gas Desulfurization Grade)',
      'Phospho-gypsum for Cement Retarder',
      'Plaster of Paris (POP) Grade Calcined Gypsum',
      'Agricultural Gypsum Soil Conditioner'
    ],
    specs: [
      { parameter: 'Purity (CaSO₄·2H₂O)', requirement: '85% – 94%+' },
      { parameter: 'SO₃', requirement: '38% – 44%+' },
      { parameter: 'CaO', requirement: '28% – 32%' },
      { parameter: 'SiO₂', requirement: '1.0% – 3.5% max' },
      { parameter: 'Chlorides (Cl)', requirement: '< 0.02% max' },
      { parameter: 'Free Moisture', requirement: '1.0% max (Natural) / < 8% (FGD)' },
      { parameter: 'Size', requirement: '0–50mm Rock / Screened powder' }
    ],
    applications: [
      'Cement set retarder (added at 3–5% during clinker grinding)',
      'Drywall and plasterboard manufacturing',
      'Moulds for ceramic slip casting and dental plaster',
      'Soil saline reclamation in precision agriculture'
    ],
    standardOrigin: 'India & Oman / Iran approved origins',
    minOrder: '2,000 MT',
    packingOptions: ['Bulk Vessel', '1 MT Big Bags', 'Containerized'],
    isFeatured: true
  },
  {
    id: 'biomass-fuel',
    name: 'Biomass Fuel & Briquettes',
    category: 'allied',
    tagline: 'Wood Chips • Rice Husk Pellets • Biochar • Activated Carbon',
    badge: 'Clean Energy',
    image: '/assets/images/industrial-biomass-pellets.jpg',
    suppliedItems: [
      'Biomass Wood Chips & Sawdust Pellets',
      'Rice Husk Pellets & Briquettes',
      'Groundnut Shell & Coffee Husk Pellets',
      'Palm Kernel Shell (PKS) & Palm Seed Husks',
      'Biochar Carbonized Materials',
      'Activated Charcoal for Water & Gas Filtration',
      'White Coal Industrial Briquettes (90mm / 70mm)'
    ],
    specs: [
      { parameter: 'Gross Calorific Value (GCV)', requirement: '3,800 – 4,800+ kcal/kg' },
      { parameter: 'Moisture', requirement: '< 8% – 10% max' },
      { parameter: 'Ash Content', requirement: '< 3% – 8% (Depending on agro feedstock)' },
      { parameter: 'Volatile Matter', requirement: '65% – 75%' },
      { parameter: 'Fixed Carbon', requirement: '15% – 22%' },
      { parameter: 'Sulphur', requirement: '< 0.05% (Virtually zero SOx emissions)' },
      { parameter: 'Chlorine', requirement: '< 0.03% (Boiler tube protection)' }
    ],
    applications: [
      'Thermal power plant co-firing & industrial boilers',
      'Cement kiln alternative fuel (TDF/AFR substitution)',
      'Process heating in textile, food, and chemical processing',
      'Activated carbon manufacturing and water filtration',
      'Carbon sequestration and regenerative agriculture'
    ],
    standardOrigin: 'Rich-Mount Facility (Davenagere, Karnataka, India)',
    minOrder: '50 MT (Trucks) / 200 MT (Export Container)',
    packingOptions: ['50kg Woven PP Bags', '1 MT Jumbo Bags', 'Loose Bulk'],
    isFeatured: true
  },
  {
    id: 'scrap-metals',
    name: 'Ferrous & Non-Ferrous Scrap',
    category: 'scrap',
    tagline: 'HMS 1&2 • Shredded 211 • Copper • Aluminium • Brass',
    badge: 'Recycling',
    image: '/assets/images/product-metal-scrap-yard.jpg',
    suppliedItems: [
      'Heavy Melting Steel Scrap (HMS 1 & 2 80:20)',
      'ISRI 210 / 211 Shredded Steel Scrap',
      'Cast Iron Scrap & Steel Turnings',
      'Aluminium Tense, Tabor & Extrusion 6063 Scrap',
      'Copper Millberry (ISRI Berry / Barley 99.9%)',
      'Honey Brass & Mixed Non-Ferrous Scrap'
    ],
    specs: [
      { parameter: 'Quality Grade', requirement: 'ISRI Standard Compliant' },
      { parameter: 'Metallic Yield', requirement: '92% – 98%+' },
      { parameter: 'Radiation Inspection', requirement: '0.00 μSv/h (Guaranteed Radiation-Free)' },
      { parameter: 'Explosives / Arms', requirement: '100% Free from arms, munitions, pressurized tanks' },
      { parameter: 'Moisture & Oil', requirement: '< 1.0% max' },
      { parameter: 'Non-metallic Impurities', requirement: '< 1% max' }
    ],
    applications: [
      'Induction furnace and Electric Arc Furnace (EAF) steelmaking',
      'Secondary Aluminium smelting ingots',
      'Copper wire rod extrusion & brass billets',
      'Foundry casting melt charges'
    ],
    standardOrigin: 'Domestic Industrial Dismantling & Global Sourced',
    minOrder: '100 MT (Containerized)',
    packingOptions: ['20ft Containerized Loose', 'Bundled & Baled'],
    isFeatured: false
  },
  {
    id: 'spices-agricultural',
    name: 'Spices & Agricultural Commodities',
    category: 'allied',
    tagline: 'Direct Farmer Sourcing • Black Pepper • Cardamom • Ginger',
    badge: 'Direct Farm',
    image: '/assets/images/product-spices-export.jpg',
    suppliedItems: [
      'Malabar Black Pepper (Garbled / Ungarbled 500–550 GL)',
      'Green Cardamom (Alleppey Green Extra Bold 8mm+)',
      'Cochin Dry Ginger (Bleached & Unbleached)',
      'Turmeric Fingers (High Curcumin > 3.5%–5%)',
      'Clove & Nutmeg Whole',
      'Value-added spice oleoresins and oils'
    ],
    specs: [
      { parameter: 'Purity', requirement: '99.5% minimum mechanically cleaned' },
      { parameter: 'Moisture', requirement: '< 11.5% max' },
      { parameter: 'Aflatoxin', requirement: '< 5 ppb (EU / US FDA standard compliant)' },
      { parameter: 'Volatile Oil', requirement: 'Spices Board of India certified' }
    ],
    applications: [
      'Commercial spice extraction & oleoresins',
      'Food processing and seasoning blends',
      'Pharmaceutical & nutraceutical supplements',
      'Private kitchen gourmet retail'
    ],
    standardOrigin: 'Kerala & Western Ghats, India',
    minOrder: '5 MT (LCL/FCL)',
    packingOptions: ['25kg Multi-wall Kraft paper bags with PE liner', '50kg Jute bags'],
    isFeatured: false
  },
  {
    id: 'fmcg-others',
    name: 'FMCG Products, Silica Sand & Sea Shells',
    category: 'allied',
    tagline: 'Industrial Silica Sand • Calcined Sea Shells • Packaged FMCG',
    badge: 'Allied Range',
    image: '/assets/images/mineral-high-purity-quartz.jpg',
    suppliedItems: [
      'Washed Silica Sand (Foundry & Glass grade)',
      'Marine Sea Shells & Crushed Oyster Shells (High Bio-Calcium)',
      'Branded FMCG Commodities',
      'Specialty Minerals & Processing Aids'
    ],
    specs: [
      { parameter: 'Silica Sand SiO₂', requirement: '98.5% – 99.2%' },
      { parameter: 'Sea Shell CaCO₃', requirement: '95% – 98% Bioactive Calcium' },
      { parameter: 'Grain Fineness Number (GFN)', requirement: '45 – 65 AFS' }
    ],
    applications: [
      'Foundry mould core sand',
      'Poultry & aquaculture calcium mineral supplement',
      'Water filtration bed media',
      'Export FMCG supply channels'
    ],
    standardOrigin: 'Coastal India & Verified Manufacturing Partners',
    minOrder: '20 MT',
    packingOptions: ['50kg PP Bags', '1.25 MT Jumbo Bags'],
    isFeatured: false
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Iron Ore Fe 55% to 67%+ Grading: Sourcing Metrics & Furnace Efficiency',
    slug: 'iron-ore-fe-grading-furnace-efficiency',
    category: 'Ores & Metallurgy',
    author: 'Eng. K. V. Mohan',
    authorRole: 'Chief Metallurgical Advisor, Rich-Mount',
    publishedDate: 'Sep 14, 2026',
    readTime: '6 min read',
    image: '/assets/images/hero-steel-metallurgy.jpg',
    excerpt: 'An in-depth technical analysis on how varying Fe grades, gangue ratios (Al₂O₃ + SiO₂), and sizing impact productivity in Blast Furnaces and DRI rotary kilns.',
    content: `### Sourcing High-Yield Iron Ore in a Volatile Global Market

For integrated steel mills and sponge iron producers, iron ore is not merely a bulk commodity—it is a chemical recipe that directly governs furnace slag volume, coke rate, and thermal equilibrium. 

#### 1. Understanding Fe Thresholds
- **High-Grade Ores (64%–67%+ Fe):** Minimize slag generation, cut blast furnace flux consumption by up to 18%, and significantly reduce carbon intensity per ton of hot metal (THM).
- **Medium-Grade Ores (58%–63% Fe):** The workhorse for modern sinter plants when blended with high-grade concentrates to achieve optimal basicity.
- **Low-Grade Ores (55%–57% Fe):** Economical feedstocks requiring beneficiation, dense media cyclone separation, and magnetic roasting prior to pelletizing.

#### 2. The Critical Gangue Ratio (Al₂O₃ / SiO₂)
While Fe percentage drives the price index, metallurgical engineers evaluate the **Alumina-to-Silica ratio**. High alumina (>2.5%) increases slag viscosity at elevated temperatures, requiring higher furnace hearth temperatures and increased coke consumption. At Rich-Mount, our quality control protocols ensure rigorous gangue profiling and customized sizing contracts to maintain seamless furnace tapping.

#### 3. DRI Pellets vs. Lumps for Kiln Operation
Rotary kiln direct reduction processes require uniform thermal degradation indices. Our supplied DRI-grade pellets offer high cold crushing strength (CCS > 250 kg/pellet) and low degradation indices (RDI < 12%), mitigating catastrophic ring formation inside kilns.`,
    isPublished: true,
    tags: ['Iron Ore', 'Steelmaking', 'Blast Furnace', 'DRI Pellets', 'Metallurgy']
  },
  {
    id: 'blog-2',
    title: 'High-Purity Quartz (SiO₂ > 99.8%) in Solar PV & Advanced Glass Manufacturing',
    slug: 'high-purity-quartz-solar-pv-glass',
    category: 'Industrial Minerals',
    author: 'Dr. Anita Roy',
    authorRole: 'Mineral Processing Specialist',
    publishedDate: 'Aug 29, 2026',
    readTime: '5 min read',
    image: '/assets/images/mineral-high-purity-quartz.jpg',
    excerpt: 'Why low iron (Fe₂O₃ < 0.02%) and trace titanium purity in quartz ore are paramount for high-transmittance solar cover glass and semiconductor crucibles.',
    content: `### The Surging Demand for High-Purity Silica

As global solar photovoltaic installations surge past terawatt milestones, the demand for optical-grade low-iron silica sand and high-purity quartz has outpaced standard mining capacity.

#### Key Buyer Specifications:
1. **SiO₂ Concentration:** Minimum 99.5% for glass, exceeding 99.9% for quartz crucibles.
2. **Iron Contamination:** Even 50 ppm of Fe₂O₃ introduces a greenish tint, diminishing solar panel light transmission and photovoltaic cell conversion efficiency.
3. **Trace Element Limits:** Stringent thresholds on boron (<0.1 ppm), lithium, and aluminum to avoid crystallization defects during high-temperature fused silica manufacturing.

Rich-Mount’s dedicated quartz processing networks in southern and western India employ multi-stage acid leaching, flotation, and magnetic separation to guarantee consistent, low-iron quartz lumps and micronized silica powders.`,
    isPublished: true,
    tags: ['Quartz', 'Silica', 'Solar Energy', 'Glass Manufacturing', 'High Purity']
  },
  {
    id: 'blog-3',
    title: 'Mill Scale Valorization: Economical Feedstock for Cement Clinker & Sinter Plants',
    slug: 'mill-scale-cement-clinker-sinter',
    category: 'Industrial Recycling',
    author: 'Rajesh Varma',
    authorRole: 'Head of Industrial Procurement',
    publishedDate: 'Aug 10, 2026',
    readTime: '4 min read',
    image: '/assets/images/industrial-mill-scale-steel.jpg',
    excerpt: 'How secondary steel mill scale (68–72% Fe) provides an optimal iron corrector in cement kiln raw meals and reduces energy costs in sintering.',
    content: `### Transforming By-Products into Circular Industrial Value

During hot rolling of steel billets and slabs, high-temperature oxidation generates mill scale—a dense, iron-rich oxide consisting of wüstite (FeO), hematite (Fe₂O₃), and magnetite (Fe₃O₄).

#### Primary Industrial Uses:
- **Cement Clinker Production:** Cement kilns require an iron corrective component (typically 1.5%–3.5% of raw meal) to form the tetracalcium aluminoferrite (C₄AF) flux phase. Mill scale's high total iron (>68% Fe) and minimal alumina content make it significantly superior to low-grade iron ore or laterite.
- **Sinter Plant Recycling:** In integrated steelworks, screened mill scale reduces fuel consumption in sinter strands due to the exothermic oxidation of FeO to Fe₂O₃.
- **Ferroalloy Additives:** Used as an oxidizer and iron source in ferro-silicon smelting.

Rich-Mount supplies screened, oil-controlled mill scale in containerized 20ft shipments with moisture barriers and vessel lots for international cement conglomerates.`,
    isPublished: true,
    tags: ['Mill Scale', 'Cement Plants', 'Circular Economy', 'Steel Recycling']
  },
  {
    id: 'blog-4',
    title: 'Biomass Fuel Pellets & Briquettes: Decarbonizing Boilers with Agro-Waste',
    slug: 'biomass-pellets-industrial-decarbonization',
    category: 'Renewable Fuel',
    author: 'S. N. Hegde',
    authorRole: 'Plant Director, Davenagere Facility',
    publishedDate: 'Jul 22, 2026',
    readTime: '7 min read',
    image: '/assets/images/industrial-biomass-pellets.jpg',
    excerpt: 'Operating from our Davenagere biomass facility, Rich-Mount manufactures high-calorific white coal briquettes and wood pellets to displace fossil coal.',
    content: `### Clean Industrial Thermal Energy

Industrial process boilers in textiles, pharmaceuticals, food processing, and chemical sectors face increasing carbon compliance penalties. Biomass briquettes and pellets present an immediate drop-in replacement for fossil thermal coal.

#### Feedstock Diversity at our Davenagere Facility:
- **Sawdust & Wood Shavings:** Premium high-density pellets with GCV > 4,400 kcal/kg and <1.5% ash.
- **Rice Husk & Groundnut Shells:** High volatile matter ensures rapid ignition and stable furnace temperature gradients.
- **Coffee Husk & Palm Waste:** Formulated briquettes with mechanical binding resistance for long-haul maritime container transport.

#### Environmental Impact:
By utilizing agricultural residues that would otherwise be open-field incinerated, our biomass products provide carbon-neutral combustion with near-zero sulfur dioxide (SOx) emissions.`,
    isPublished: true,
    tags: ['Biomass', 'Renewable Energy', 'Pellets', 'Industrial Boilers', 'Decarbonization']
  },
  {
    id: 'blog-5',
    title: 'The International Export Handbook: Navigating SGS Inspection, COA, and CIF Incoterms',
    slug: 'international-export-handbook-inspection-incoterms',
    category: 'Global Trade & Logistics',
    author: 'V. Ramanathan',
    authorRole: 'Director of International Trade',
    publishedDate: 'Jun 30, 2026',
    readTime: '8 min read',
    image: '/assets/images/hero-maritime-export-port.jpg',
    excerpt: 'Comprehensive guidance on securing third-party inspection (SGS, Intertek, Bureau Veritas), managing letter of credit conditions, and mitigating moisture risk in bulk vessel charters.',
    content: `### Risk Mitigation in Bulk Mineral Export

Cross-border commodity procurement demands stringent verification before cargo leaves port berths. At Rich-Mount Metallic & Allied Exporters, our export operations adhere to international trade standard operating procedures.

#### 1. Independent Third-Party Inspection
Never rely solely on mill test certificates. For high-volume iron ore, manganese, and quartz shipments, independent inspection agencies (SGS, Intertek, Bureau Veritas) conduct:
- Draft survey at loading and discharge ports for precise weight determination.
- Incremental sampling during vessel conveyor loading as per ISO 3082 standards.
- Laboratory Certificate of Analysis (COA) specifying moisture, Fe, SiO₂, and trace impurities.

#### 2. CIF vs. FOB Trade Terms
- **FOB (Free on Board):** Buyer assumes maritime chartering freight risk. Ideal for large trading houses with dedicated vessel fleets.
- **CIF / CFR (Cost, Insurance & Freight):** Seller coordinates ocean freight, bunker adjustment factors (BAF), and Institute Cargo Clauses (A) insurance covering 110% of invoice value.

#### 3. Complete Export Documentation Dossier
Every commercial shipment includes Commercial Invoice, Certificate of Origin, Bill of Lading, Weight Certificate, Fumigation Certificate, Non-Hazardous Declaration, and Radiation Screening certificates.`,
    isPublished: true,
    tags: ['Export', 'SGS Inspection', 'Incoterms', 'Maritime Logistics', 'Trade Finance']
  }
];

export const QUALITY_DOCS_LIST = [
  { id: '1', title: 'Commercial Invoice & Packing List', desc: 'Legally compliant international export invoice detailing commodity HS codes, net/gross weights, and itemization.' },
  { id: '2', 'title': 'Certificate of Origin (CoO)', desc: 'Government / Chamber of Commerce certified document for preferential customs duty treatment.' },
  { id: '3', title: 'Certificate of Analysis (COA)', desc: 'Comprehensive chemical composition breakdown, tested against ISO and ASTM laboratory standards.' },
  { id: '4', title: 'Material Test Certificate (MTC) / Lab Report', desc: 'Batch-specific testing report showing mechanical strength, sieve analysis, and moisture content.' },
  { id: '5', title: 'Weight Certificate & Draft Survey Report', desc: 'Certified weighbridge records or marine draft survey verification at loading berth.' },
  { id: '6', title: 'Third-Party Inspection Certificate (SGS / Intertek / BV)', desc: 'Independent surveyor confirmation of specification compliance, cargo condition, and quantity.' },
  { id: '7', title: 'Photos & Loading Evidence Dossier', desc: 'High-resolution photographic records of cargo, container stuffing, hatch sealing, and vessel holds.' },
  { id: '8', title: 'Fumigation Certificate', desc: 'Government-authorized quarantine fumigation for timber pallets and agricultural cargo.' },
  { id: '9', title: 'Phytosanitary Certificate', desc: 'Export plant health certification for spices, biomass, and agro commodities.' },
  { id: '10', title: 'Material Safety Data Sheet (MSDS / SDS)', desc: 'Safety classification, handling guidelines, storage requirements, and non-flammability statements.' },
  { id: '11', title: 'Radiation Screening Inspection', desc: 'Strict radioactive dosimeter test report (0.00 μSv/h) mandated for scrap metal and mineral shipments.' },
  { id: '12', title: 'Non-Hazardous Declaration', desc: 'Official steamship line declaration confirming non-IMO, non-DG cargo status for smooth port handling.' },
  { id: '13', title: 'Export Documentation & Shipping Bill', desc: 'Indian Customs ICEGATE clearance and shipping bill documentation.' },
  { id: '14', title: 'Ocean Bill of Lading (Clean on Board B/L)', desc: 'Negotiable maritime document issued by premier container liners and shipowners.' },
  { id: '15', title: 'Marine Cargo Insurance Policy', desc: 'All-risk coverage under Institute Cargo Clauses (A) up to 110% of CIF transaction value.' }
];

export const PRE_SHIPMENT_STEPS = [
  { step: '01', title: 'Source Identification', desc: 'Screening qualified mines, beneficiation plants, and certified processing hubs.' },
  { step: '02', title: 'Supplier Verification', desc: 'Auditing statutory mining leases, GST compliance, and production capacity.' },
  { step: '03', title: 'Sample Collection', desc: 'Representative sampling as per ISO 3082 standards across stockpiles.' },
  { step: '04', title: 'Laboratory Testing', desc: 'XRF spectrometry, moisture titration, and physical sieve distribution tests.' },
  { step: '05', title: 'Buyer Spec Matching', desc: 'Cross-verifying empirical test results against the buyer’s technical contract.' },
  { step: '06', title: 'Commercial Offer', desc: 'Issuing transparent FOB, CFR, or CIF pricing with defined payment terms.' },
  { step: '07', title: 'Pre-Shipment Inspection', desc: 'Engagement of SGS, Intertek, or Bureau Veritas for independent verification.' },
  { step: '08', title: 'Loading Supervision', desc: 'Continuous tally, hatch inspection, and container stuffing monitoring.' },
  { step: '09', title: 'Documentation', desc: 'Issuance of COA, CoO, draft survey, weight slips, and custom clearances.' },
  { step: '10', title: 'Global Shipment', desc: 'Tracking vessel departures and courier delivery of original negotiable trade documents.' }
];

export const EXPORT_FORMAT_MATRIX = [
  { label: 'Origin', value: 'India (Mine-mouth / Processing Hubs) & Approved International Sourcing' },
  { label: 'Supply Modes', value: 'Bulk Vessel (Handysize / Supramax) • Breakbulk • 20ft Containerized (FCL)' },
  { label: 'Trade Terms', value: 'FOB (Indian Ports) • CFR • CIF (Destination Ports Worldwide)' },
  { label: 'Packing Formats', value: 'Loose Bulk in Ship Holds • 1.0–1.4 MT Jumbo Bags • 50 kg HDPE Bags • Buyer Custom' },
  { label: 'Quantity Flexibility', value: 'Trial Shipments (500–1,000 MT) • Spot Cargoes • Monthly Long-term Supply Contracts' },
  { label: 'Inspection Protocol', value: 'SGS / Intertek / Bureau Veritas / Mine-site Laboratory Inspection Available' },
  { label: 'Payment Terms', value: 'Irrevocable Letter of Credit (LC at sight) • TT (Telegraphic Transfer) as agreed' }
];

export const INITIAL_ENQUIRIES: RFQEnquiry[] = [
  {
    id: 'RFQ-2026-8941',
    product: 'Iron Ore Lumps (10-30mm)',
    requiredGrade: 'Fe 64.5% Basis (63.5% reject)',
    chemicalSpec: 'Fe: 64.5%, SiO2: 2.8% max, Al2O3: 2.2% max, P: 0.05%, Moisture: 6% max',
    size: '10 - 30 mm (min 88%)',
    quantity: '55,000 MT',
    monthlyRequirement: 'Recurring (1 Supramax per month for 12 months)',
    destinationPort: 'Qingdao Port, China',
    shipmentTerms: 'CFR',
    packingRequirement: 'Bulk in Vessel holds',
    inspectionRequirement: 'SGS Inspection at Loading Port',
    paymentTerms: '100% Irrevocable LC at sight from Top 25 Prime Bank',
    buyerName: 'David Chen',
    companyName: 'Apex Steel & Metallurgy Ltd',
    email: 'd.chen@apexsteel-metals.com',
    phone: '+86 21 5889 4432',
    notes: 'Please quote CFR Qingdao with laycan within 30 days. Need moisture guarantee.',
    createdAt: '2026-09-18 14:20',
    status: 'Under Review'
  },
  {
    id: 'RFQ-2026-8940',
    product: 'High-Purity Quartz Lumps',
    requiredGrade: 'SiO2 99.7% min, Fe2O3 < 0.02%',
    chemicalSpec: 'SiO2: 99.8%, Fe2O3: 0.015%, Al2O3: 0.08%, Whiteness: 92%+',
    size: '20 - 60 mm Lumps',
    quantity: '1,200 MT',
    monthlyRequirement: '200 MT monthly contract',
    destinationPort: 'Jebel Ali Port, UAE',
    shipmentTerms: 'CIF',
    packingRequirement: '1.25 MT UV-resistant Jumbo Bags with inner polyethylene liner',
    inspectionRequirement: 'Bureau Veritas Quality & Packing Certificate',
    paymentTerms: '30% Advance TT, 70% against BL and COA copy',
    buyerName: 'Tariq Al-Mansoor',
    companyName: 'Gulf Engineered Stone & Ceramics PJSC',
    email: 'tariq@gulfstone-ceramics.ae',
    phone: '+971 4 883 9021',
    notes: 'Sample required before dispatch. Whiteness is critical for artificial marble slabs.',
    createdAt: '2026-09-17 09:45',
    status: 'Commercial Offer Sent'
  },
  {
    id: 'RFQ-2026-8939',
    product: 'Steel Mill Scale',
    requiredGrade: 'Total Fe 69% min, FeO 50% min',
    chemicalSpec: 'Total Fe: 70.2%, FeO: 52%, Oil: <0.3%, Moisture: <2.5%',
    size: '0 - 10 mm screened fines',
    quantity: '2,500 MT',
    monthlyRequirement: 'Spot cargo trial',
    destinationPort: 'Chittagong Port, Bangladesh',
    shipmentTerms: 'CFR',
    packingRequirement: '20ft Containerized (27 MT per container, bulk stuffed with liner)',
    inspectionRequirement: 'SGS Weight & Chemical Analysis',
    paymentTerms: 'LC at sight 90 days',
    buyerName: 'Mohammed Kabir',
    companyName: 'Dhaka Cement Industries Ltd',
    email: 'm.kabir@dhakacement.bd',
    phone: '+880 1711 498231',
    notes: 'Urgent procurement for clinker production raw mix.',
    createdAt: '2026-09-15 16:30',
    status: 'New'
  }
];
