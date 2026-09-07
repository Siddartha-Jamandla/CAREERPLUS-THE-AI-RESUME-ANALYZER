export interface IndustryCategory {
  category: string;
  sectors: string[];
}

export const INDUSTRY_CATEGORIES: IndustryCategory[] = [
  {
    category: 'Technology, Software & AI',
    sectors: [
      'Software & Cloud Engineering',
      'Artificial Intelligence & Machine Learning',
      'Data Science, Analytics & Big Data',
      'Cybersecurity & Information Security',
      'DevOps, Cloud Infrastructure & SRE',
      'Web3, Blockchain & Cryptography',
      'Embedded Systems & Internet of Things (IoT)',
      'Semiconductor & Hardware Engineering',
      'Game Development, AR/VR & Metaverse',
      'Quantum Computing & Advanced Tech',
      'Telecommunications & 5G/6G Networks'
    ]
  },
  {
    category: 'Finance, Banking & FinTech (BFSI)',
    sectors: [
      'Investment Banking & Capital Markets',
      'FinTech, Digital Payments & Neo-Banking',
      'Commercial & Retail Banking',
      'Quantitative Finance & Algorithmic Trading',
      'Private Equity & Venture Capital',
      'Wealth & Asset Management',
      'Insurance & InsurTech',
      'Accounting, Auditing & Tax Advisory',
      'Risk Management, Compliance & RegTech'
    ]
  },
  {
    category: 'Healthcare, Biotech & Life Sciences',
    sectors: [
      'Biotechnology & Genetic Engineering',
      'Pharmaceuticals & Clinical Trials',
      'Medical Devices & Bioengineering',
      'Digital Health, Telehealth & HealthTech',
      'Hospital Systems & Healthcare Administration',
      'Nursing, Medicine & Clinical Practice',
      'Mental Health, Psychology & Wellness Tech',
      'Public Health, Epidemiology & Biostatistics'
    ]
  },
  {
    category: 'Engineering, Manufacturing & Robotics',
    sectors: [
      'Aerospace & Defense Engineering',
      'Automotive, EV & Autonomous Systems',
      'Industrial Automation, Robotics & CNC',
      'Mechanical & Mechatronics Engineering',
      'Electrical, Power Systems & Electronics',
      'Chemical Engineering & Advanced Materials',
      'Civil, Structural & Urban Infrastructure',
      'Additive Manufacturing & 3D Printing'
    ]
  },
  {
    category: 'Energy, Utilities & ClimateTech',
    sectors: [
      'Renewable Energy (Solar, Wind, Hydro, Geothermal)',
      'CleanTech, ClimateTech & Carbon Management',
      'Oil, Natural Gas & Petrochemicals',
      'Electric Grid, Battery Storage & EV Charging',
      'Environmental Engineering & Sustainability',
      'Nuclear Energy & Power Generation',
      'Water Treatment & Resource Management'
    ]
  },
  {
    category: 'E-Commerce, Retail & Consumer Goods (CPG)',
    sectors: [
      'E-Commerce Platforms & Digital Marketplaces',
      'Fast-Moving Consumer Goods (FMCG / CPG)',
      'Fashion, Apparel & Luxury Goods',
      'Food, Beverage & FoodTech',
      'Consumer Electronics & Smart Hardware',
      'Supply Chain Management & Freight Logistics',
      'Warehousing, Fulfillment & Distribution'
    ]
  },
  {
    category: 'Business, Consulting & Corporate Operations',
    sectors: [
      'Management & Strategy Consulting',
      'Product Management & Agile Operations',
      'Human Resources, Recruiting & HRTech',
      'Corporate Law, LegalTech & IP Management',
      'Enterprise B2B Sales & Account Management',
      'Customer Success, Support & Client Operations',
      'Public Relations, Communications & Brand Strategy'
    ]
  },
  {
    category: 'Media, Entertainment & Creative Arts',
    sectors: [
      'Digital Marketing, Performance Ads & SEO',
      'UI/UX Design, Interaction & Product Design',
      'Graphic Design, Motion & Visual Arts',
      'Film, Television, Animation & VFX',
      'Music Production, Audio Engineering & Streaming',
      'Journalism, Publishing & Technical Writing',
      'Advertising & Creative Agency Production'
    ]
  },
  {
    category: 'Education, EdTech & Academic Research',
    sectors: [
      'Educational Technology (EdTech) & E-Learning',
      'Higher Education, University & Academia',
      'K-12 Education, STEM & Curriculum Design',
      'Scientific Research, R&D & National Labs',
      'Instructional Design & Corporate L&D'
    ]
  },
  {
    category: 'Real Estate, Architecture & Construction',
    sectors: [
      'Architecture, Interior Design & Spatial Planning',
      'Commercial & Residential Real Estate',
      'PropTech & Real Estate Investment (REIT)',
      'Construction Management & General Contracting',
      'Facilities Management & Smart Building Systems'
    ]
  },
  {
    category: 'Government, Defense & Public Policy',
    sectors: [
      'Public Administration & Civic Tech (GovTech)',
      'Defense, National Security & Military Tech',
      'Non-Profit Organizations (NGOs) & Philanthropy',
      'International Relations & Global Development',
      'Public Policy, Economic Think Tanks & Governance'
    ]
  },
  {
    category: 'Aviation, Travel, Tourism & Hospitality',
    sectors: [
      'Commercial Aviation & Spaceflight Operations',
      'Hotel, Resort & Luxury Hospitality Management',
      'TravelTech, Online Travel Agencies & Booking',
      'Event Management, Conventions & Entertainment',
      'Culinary Arts, Restaurant & Hospitality Tech'
    ]
  },
  {
    category: 'Agriculture, Food Systems & AgriTech',
    sectors: [
      'AgriTech, Precision Agriculture & AgRobotics',
      'Sustainable Agriculture & Organic Food Systems',
      'Forestry, Timber & Natural Resource Conservation',
      'Aquaculture, Marine Fisheries & Blue Economy'
    ]
  },
  {
    category: 'Transportation, Logistics & Maritime',
    sectors: [
      'Urban Transit, Mobility & Smart City Transit',
      'Maritime Shipping & Deep-Sea Port Operations',
      'Rail Transportation & High-Speed Rail Systems',
      'Fleet Management, Telematics & Commercial Freight'
    ]
  }
];

// Flat array of all sectors for fast indexing and validations
export const ALL_INDUSTRY_SECTORS: string[] = INDUSTRY_CATEGORIES.flatMap(cat => cat.sectors);
