import { IconDefinition, IconPackId, IconPackMeta, IconRenderOptions, SvgPrimitive } from '../types/icon';
import { ICONS_PART_1 } from './iconsPart1';
import { ICONS_PART_2 } from './iconsPart2';
import { DEV_ICONS_PART_1 } from './devIconsPart1';
import { DEV_ICONS_PART_2 } from './devIconsPart2';
import { DEV_ICONS_PART_3 } from './devIconsPart3';
import { DEV_ICONS_PART_4 } from './devIconsPart4';
import { ANALYTICS_ICONS_PART_1 } from './analyticsIconsPart1';
import { ANALYTICS_ICONS_PART_2 } from './analyticsIconsPart2';
import { CYBER_ICONS_PART_1 } from './cyberIconsPart1';
import { CYBER_ICONS_PART_2 } from './cyberIconsPart2';
import { SAAS_ICONS_PART_1 } from './saasIconsPart1';
import { SAAS_ICONS_PART_2 } from './saasIconsPart2';
import { FINTECH_ICONS_PART_1 } from './fintechIconsPart1';
import { FINTECH_ICONS_PART_2 } from './fintechIconsPart2';
import { ECOMMERCE_ICONS_PART_1 } from './ecommerceIconsPart1';
import { ECOMMERCE_ICONS_PART_2 } from './ecommerceIconsPart2';
import { ECOMMERCE_ICONS_PART_3 } from './ecommerceIconsPart3';
import { PM_ICONS_PART_1 } from './pmIconsPart1';
import { PM_ICONS_PART_2 } from './pmIconsPart2';
import { HR_ICONS_PART_1 } from './hrIconsPart1';
import { HR_ICONS_PART_2 } from './hrIconsPart2';
import { HEALTHCARE_ICONS_PART_1 } from './healthcareIconsPart1';
import { HEALTHCARE_ICONS_PART_2 } from './healthcareIconsPart2';
import { ENERGY_ICONS_PART_1 } from './energyIconsPart1';
import { ENERGY_ICONS_PART_2 } from './energyIconsPart2';
import { EV_ICONS_PART_1 } from './evIconsPart1';
import { EV_ICONS_PART_2 } from './evIconsPart2';
import { SMART_HOME_ICONS_PART_1 } from './smartHomeIconsPart1';
import { SMART_HOME_ICONS_PART_2 } from './smartHomeIconsPart2';
import { LOGISTICS_ICONS_PART_1 } from './logisticsIconsPart1';
import { LOGISTICS_ICONS_PART_2 } from './logisticsIconsPart2';
import { BLOCKCHAIN_ICONS_PART_1 } from './blockchainIconsPart1';
import { BLOCKCHAIN_ICONS_PART_2 } from './blockchainIconsPart2';
import { DATA_CENTER_ICONS_PART_1 } from './dataCenterIconsPart1';
import { DATA_CENTER_ICONS_PART_2 } from './dataCenterIconsPart2';
import { DIGITAL_MARKETING_ICONS_PART_1 } from './digitalMarketingIconsPart1';
import { DIGITAL_MARKETING_ICONS_PART_2 } from './digitalMarketingIconsPart2';
import { MOBILE_UI_ICONS_PART_1 } from './mobileUiIconsPart1';
import { MOBILE_UI_ICONS_PART_2 } from './mobileUiIconsPart2';
import { CONSTRUCTION_ICONS_PART_1 } from './constructionIconsPart1';
import { CONSTRUCTION_ICONS_PART_2 } from './constructionIconsPart2';
import { ACCESSIBILITY_ICONS_PART_1 } from './accessibilityIconsPart1';
import { ACCESSIBILITY_ICONS_PART_2 } from './accessibilityIconsPart2';
import { FULFILLMENT_ICONS_PART_1 } from './fulfillmentIconsPart1';
import { FULFILLMENT_ICONS_PART_2 } from './fulfillmentIconsPart2';
import { MANUFACTURING_ICONS_PART_1 } from './manufacturingIconsPart1';
import { MANUFACTURING_ICONS_PART_2 } from './manufacturingIconsPart2';
import { ROBOTICS_ICONS_PART_1 } from './roboticsIconsPart1';
import { ROBOTICS_ICONS_PART_2 } from './roboticsIconsPart2';
import { AGRICULTURE_ICONS_PART_1 } from './agricultureIconsPart1';
import { AGRICULTURE_ICONS_PART_2 } from './agricultureIconsPart2';
import { CIVIL_MACHINERY_ICONS_PART_1 } from './civilMachineryIconsPart1';
import { CIVIL_MACHINERY_ICONS_PART_2 } from './civilMachineryIconsPart2';
import { PLUMBING_ICONS_PART_1 } from './plumbingIconsPart1';
import { PLUMBING_ICONS_PART_2 } from './plumbingIconsPart2';
import { ELECTRICAL_ICONS_PART_1 } from './electricalIconsPart1';
import { ELECTRICAL_ICONS_PART_2 } from './electricalIconsPart2';
import { SOLAR_INSTALLATION_ICONS_PART_1 } from './solarInstallationIconsPart1';
import { SOLAR_INSTALLATION_ICONS_PART_2 } from './solarInstallationIconsPart2';
import { TELECOM_ICONS_PART_1 } from './telecomIconsPart1';
import { TELECOM_ICONS_PART_2 } from './telecomIconsPart2';
import { AUTOMOTIVE_WORKSHOP_ICONS_PART_1 } from './automotiveWorkshopIconsPart1';
import { AUTOMOTIVE_WORKSHOP_ICONS_PART_2 } from './automotiveWorkshopIconsPart2';
import { EV_INFRA_ICONS_PART_1 } from './evInfraIconsPart1';
import { EV_INFRA_ICONS_PART_2 } from './evInfraIconsPart2';
import { FLEET_ICONS_PART_1 } from './fleetIconsPart1';
import { FLEET_ICONS_PART_2 } from './fleetIconsPart2';
import { MARITIME_CARGO_ICONS_PART_1 } from './maritimeCargoIconsPart1';
import { MARITIME_CARGO_ICONS_PART_2 } from './maritimeCargoIconsPart2';
import { FREIGHT_CUSTOMS_ICONS_PART_1 } from './freightCustomsIconsPart1';
import { FREIGHT_CUSTOMS_ICONS_PART_2 } from './freightCustomsIconsPart2';
import { COLD_CHAIN_ICONS_PART_1 } from './coldChainIconsPart1';
import { COLD_CHAIN_ICONS_PART_2 } from './coldChainIconsPart2';
import { ACCOUNTING_ICONS_PART_1 } from './accountingIconsPart1';
import { ACCOUNTING_ICONS_PART_2 } from './accountingIconsPart2';
import { TAX_COMPLIANCE_ICONS_PART_1 } from './taxComplianceIconsPart1';
import { TAX_COMPLIANCE_ICONS_PART_2 } from './taxComplianceIconsPart2';
import { PROCUREMENT_ICONS_PART_1 } from './procurementIconsPart1';
import { PROCUREMENT_ICONS_PART_2 } from './procurementIconsPart2';
import { PURCHASING_ICONS_PART_1 } from './purchasingIconsPart1';
import { PURCHASING_ICONS_PART_2 } from './purchasingIconsPart2';
import { ASSET_TRACKING_ICONS_PART_1 } from './assetTrackingIconsPart1';
import { ASSET_TRACKING_ICONS_PART_2 } from './assetTrackingIconsPart2';
import { QUALITY_ASSURANCE_ICONS_PART_1 } from './qualityAssuranceIconsPart1';
import { QUALITY_ASSURANCE_ICONS_PART_2 } from './qualityAssuranceIconsPart2';
import { DATA_PRIVACY_ICONS_PART_1 } from './dataPrivacyIconsPart1';
import { DATA_PRIVACY_ICONS_PART_2 } from './dataPrivacyIconsPart2';
import { DOC_WORKFLOW_ICONS_PART_1 } from './docWorkflowIconsPart1';
import { DOC_WORKFLOW_ICONS_PART_2 } from './docWorkflowIconsPart2';
import { COWORKING_ICONS_PART_1 } from './coworkingIconsPart1';
import { COWORKING_ICONS_PART_2 } from './coworkingIconsPart2';
import { MEETING_ICONS_PART_1 } from './meetingIconsPart1';
import { MEETING_ICONS_PART_2 } from './meetingIconsPart2';
import { REAL_ESTATE_INSPECTION_ICONS_PART_1 } from './realEstateInspectionIconsPart1';
import { REAL_ESTATE_INSPECTION_ICONS_PART_2 } from './realEstateInspectionIconsPart2';
import { HOME_RENOVATION_ICONS_PART_1 } from './homeRenovationIconsPart1';
import { HOME_RENOVATION_ICONS_PART_2 } from './homeRenovationIconsPart2';
import { RECYCLING_ICONS_PART_1 } from './recyclingIconsPart1';
import { RECYCLING_ICONS_PART_2 } from './recyclingIconsPart2';
import { LAB_EQUIPMENT_ICONS_PART_1 } from './labEquipmentIconsPart1';
import { LAB_EQUIPMENT_ICONS_PART_2 } from './labEquipmentIconsPart2';
import { LEGAL_COURTROOM_ICONS_PART_1 } from './legalCourtroomIconsPart1';
import { LEGAL_COURTROOM_ICONS_PART_2 } from './legalCourtroomIconsPart2';
import { PERSONAL_FINANCE_ICONS_PART_1 } from './personalFinanceIconsPart1';
import { PERSONAL_FINANCE_ICONS_PART_2 } from './personalFinanceIconsPart2';
import { STARTUP_ICONS_PART_1 } from './startupIconsPart1';
import { STARTUP_ICONS_PART_2 } from './startupIconsPart2';
import { PM_WORKFLOW_ICONS_PART_1 } from './pmWorkflowIconsPart1';
import { PM_WORKFLOW_ICONS_PART_2 } from './pmWorkflowIconsPart2';
import { CYBER_PROTECTION_ICONS_PART_1 } from './cyberProtectionIconsPart1';
import { CYBER_PROTECTION_ICONS_PART_2 } from './cyberProtectionIconsPart2';
import { AI_AGENT_ICONS_PART_1 } from './aiAgentIconsPart1';
import { AI_AGENT_ICONS_PART_2 } from './aiAgentIconsPart2';
import { WEB_DEV_CODING_ICONS_PART_1 } from './webDevCodingIconsPart1';
import { WEB_DEV_CODING_ICONS_PART_2 } from './webDevCodingIconsPart2';
import { POPULAR_ESSENTIALS_ICONS_PART_1 } from './popularEssentialsIconsPart1';
import { POPULAR_ESSENTIALS_ICONS_PART_2 } from './popularEssentialsIconsPart2';
import { DATA_ANALYTICS_SUITE_ICONS_PART_1 } from './dataAnalyticsSuiteIconsPart1';
import { DATA_ANALYTICS_SUITE_ICONS_PART_2 } from './dataAnalyticsSuiteIconsPart2';
import { COMMUNICATION_MESSAGING_ICONS_PART_1 } from './communicationMessagingIconsPart1';
import { COMMUNICATION_MESSAGING_ICONS_PART_2 } from './communicationMessagingIconsPart2';
import { COMMERCE_RETAIL_ICONS_PART_1 } from './commerceRetailIconsPart1';
import { COMMERCE_RETAIL_ICONS_PART_2 } from './commerceRetailIconsPart2';
import { DIGITAL_MARKETING_SUITE_ICONS_PART_1 } from './digitalMarketingSuiteIconsPart1';
import { DIGITAL_MARKETING_SUITE_ICONS_PART_2 } from './digitalMarketingSuiteIconsPart2';
import { BUSINESS_MANAGEMENT_ICONS_PART_1 } from './businessManagementIconsPart1';
import { BUSINESS_MANAGEMENT_ICONS_PART_2 } from './businessManagementIconsPart2';

export const BUSINESS_MANAGEMENT_ICONS: IconDefinition[] = [
  ...BUSINESS_MANAGEMENT_ICONS_PART_1,
  ...BUSINESS_MANAGEMENT_ICONS_PART_2,
];

export const DIGITAL_MARKETING_SUITE_ICONS: IconDefinition[] = [
  ...DIGITAL_MARKETING_SUITE_ICONS_PART_1,
  ...DIGITAL_MARKETING_SUITE_ICONS_PART_2,
];

export const COMMERCE_RETAIL_ICONS: IconDefinition[] = [
  ...COMMERCE_RETAIL_ICONS_PART_1,
  ...COMMERCE_RETAIL_ICONS_PART_2,
];

export const COMMUNICATION_MESSAGING_ICONS: IconDefinition[] = [
  ...COMMUNICATION_MESSAGING_ICONS_PART_1,
  ...COMMUNICATION_MESSAGING_ICONS_PART_2,
];

export const DATA_ANALYTICS_SUITE_ICONS: IconDefinition[] = [
  ...DATA_ANALYTICS_SUITE_ICONS_PART_1,
  ...DATA_ANALYTICS_SUITE_ICONS_PART_2,
];

export const POPULAR_ESSENTIALS_ICONS: IconDefinition[] = [
  ...POPULAR_ESSENTIALS_ICONS_PART_1,
  ...POPULAR_ESSENTIALS_ICONS_PART_2,
];

export const WEB_DEV_CODING_ICONS: IconDefinition[] = [
  ...WEB_DEV_CODING_ICONS_PART_1,
  ...WEB_DEV_CODING_ICONS_PART_2,
];

export const AI_AGENT_ICONS: IconDefinition[] = [
  ...AI_AGENT_ICONS_PART_1,
  ...AI_AGENT_ICONS_PART_2,
];

export const CYBER_PROTECTION_ICONS: IconDefinition[] = [
  ...CYBER_PROTECTION_ICONS_PART_1,
  ...CYBER_PROTECTION_ICONS_PART_2,
];

export const PM_WORKFLOW_ICONS: IconDefinition[] = [
  ...PM_WORKFLOW_ICONS_PART_1,
  ...PM_WORKFLOW_ICONS_PART_2,
];

export const STARTUP_ICONS: IconDefinition[] = [
  ...STARTUP_ICONS_PART_1,
  ...STARTUP_ICONS_PART_2,
];

export const PERSONAL_FINANCE_ICONS: IconDefinition[] = [
  ...PERSONAL_FINANCE_ICONS_PART_1,
  ...PERSONAL_FINANCE_ICONS_PART_2,
];

export const LEGAL_COURTROOM_ICONS: IconDefinition[] = [
  ...LEGAL_COURTROOM_ICONS_PART_1,
  ...LEGAL_COURTROOM_ICONS_PART_2,
];

export const LAB_EQUIPMENT_ICONS: IconDefinition[] = [
  ...LAB_EQUIPMENT_ICONS_PART_1,
  ...LAB_EQUIPMENT_ICONS_PART_2,
];

export const RECYCLING_ICONS: IconDefinition[] = [
  ...RECYCLING_ICONS_PART_1,
  ...RECYCLING_ICONS_PART_2,
];

export const HOME_RENOVATION_ICONS: IconDefinition[] = [
  ...HOME_RENOVATION_ICONS_PART_1,
  ...HOME_RENOVATION_ICONS_PART_2,
];

export const REAL_ESTATE_INSPECTION_ICONS: IconDefinition[] = [
  ...REAL_ESTATE_INSPECTION_ICONS_PART_1,
  ...REAL_ESTATE_INSPECTION_ICONS_PART_2,
];

export const MEETING_ICONS: IconDefinition[] = [
  ...MEETING_ICONS_PART_1,
  ...MEETING_ICONS_PART_2,
];

export const COWORKING_ICONS: IconDefinition[] = [
  ...COWORKING_ICONS_PART_1,
  ...COWORKING_ICONS_PART_2,
];

export const DOC_WORKFLOW_ICONS: IconDefinition[] = [
  ...DOC_WORKFLOW_ICONS_PART_1,
  ...DOC_WORKFLOW_ICONS_PART_2,
];

export const DATA_PRIVACY_ICONS: IconDefinition[] = [
  ...DATA_PRIVACY_ICONS_PART_1,
  ...DATA_PRIVACY_ICONS_PART_2,
];

export const QUALITY_ASSURANCE_ICONS: IconDefinition[] = [
  ...QUALITY_ASSURANCE_ICONS_PART_1,
  ...QUALITY_ASSURANCE_ICONS_PART_2,
];

export const ASSET_TRACKING_ICONS: IconDefinition[] = [
  ...ASSET_TRACKING_ICONS_PART_1,
  ...ASSET_TRACKING_ICONS_PART_2,
];

export const PURCHASING_ICONS: IconDefinition[] = [
  ...PURCHASING_ICONS_PART_1,
  ...PURCHASING_ICONS_PART_2,
];

export const TAX_COMPLIANCE_ICONS: IconDefinition[] = [
  ...TAX_COMPLIANCE_ICONS_PART_1,
  ...TAX_COMPLIANCE_ICONS_PART_2,
];

export const PROCUREMENT_ICONS: IconDefinition[] = [
  ...PROCUREMENT_ICONS_PART_1,
  ...PROCUREMENT_ICONS_PART_2,
];

export const ACCOUNTING_ICONS: IconDefinition[] = [
  ...ACCOUNTING_ICONS_PART_1,
  ...ACCOUNTING_ICONS_PART_2,
];

export const COLD_CHAIN_ICONS: IconDefinition[] = [
  ...COLD_CHAIN_ICONS_PART_1,
  ...COLD_CHAIN_ICONS_PART_2,
];

export const FREIGHT_CUSTOMS_ICONS: IconDefinition[] = [
  ...FREIGHT_CUSTOMS_ICONS_PART_1,
  ...FREIGHT_CUSTOMS_ICONS_PART_2,
];

export const MARITIME_CARGO_ICONS: IconDefinition[] = [
  ...MARITIME_CARGO_ICONS_PART_1,
  ...MARITIME_CARGO_ICONS_PART_2,
];

export const FLEET_ICONS: IconDefinition[] = [
  ...FLEET_ICONS_PART_1,
  ...FLEET_ICONS_PART_2,
];

export const EV_INFRA_ICONS: IconDefinition[] = [
  ...EV_INFRA_ICONS_PART_1,
  ...EV_INFRA_ICONS_PART_2,
];

export const AUTOMOTIVE_WORKSHOP_ICONS: IconDefinition[] = [
  ...AUTOMOTIVE_WORKSHOP_ICONS_PART_1,
  ...AUTOMOTIVE_WORKSHOP_ICONS_PART_2,
];

export const TELECOM_ICONS: IconDefinition[] = [
  ...TELECOM_ICONS_PART_1,
  ...TELECOM_ICONS_PART_2,
];

export const SOLAR_INSTALLATION_ICONS: IconDefinition[] = [
  ...SOLAR_INSTALLATION_ICONS_PART_1,
  ...SOLAR_INSTALLATION_ICONS_PART_2,
];

export const ELECTRICAL_ICONS: IconDefinition[] = [
  ...ELECTRICAL_ICONS_PART_1,
  ...ELECTRICAL_ICONS_PART_2,
];

export const PLUMBING_ICONS: IconDefinition[] = [
  ...PLUMBING_ICONS_PART_1,
  ...PLUMBING_ICONS_PART_2,
];

export const CIVIL_MACHINERY_ICONS: IconDefinition[] = [
  ...CIVIL_MACHINERY_ICONS_PART_1,
  ...CIVIL_MACHINERY_ICONS_PART_2,
];

export const AGRICULTURE_ICONS: IconDefinition[] = [
  ...AGRICULTURE_ICONS_PART_1,
  ...AGRICULTURE_ICONS_PART_2,
];

export const ROBOTICS_ICONS: IconDefinition[] = [
  ...ROBOTICS_ICONS_PART_1,
  ...ROBOTICS_ICONS_PART_2,
];

export const MANUFACTURING_ICONS: IconDefinition[] = [
  ...MANUFACTURING_ICONS_PART_1,
  ...MANUFACTURING_ICONS_PART_2,
];

export const FULFILLMENT_ICONS: IconDefinition[] = [
  ...FULFILLMENT_ICONS_PART_1,
  ...FULFILLMENT_ICONS_PART_2,
];

export const ACCESSIBILITY_ICONS: IconDefinition[] = [
  ...ACCESSIBILITY_ICONS_PART_1,
  ...ACCESSIBILITY_ICONS_PART_2,
];

export const CONSTRUCTION_ICONS: IconDefinition[] = [
  ...CONSTRUCTION_ICONS_PART_1,
  ...CONSTRUCTION_ICONS_PART_2,
];

export const MOBILE_UI_ICONS: IconDefinition[] = [
  ...MOBILE_UI_ICONS_PART_1,
  ...MOBILE_UI_ICONS_PART_2,
];

export const DIGITAL_MARKETING_ICONS: IconDefinition[] = [
  ...DIGITAL_MARKETING_ICONS_PART_1,
  ...DIGITAL_MARKETING_ICONS_PART_2,
];

export const DATA_CENTER_ICONS: IconDefinition[] = [
  ...DATA_CENTER_ICONS_PART_1,
  ...DATA_CENTER_ICONS_PART_2,
];

export const BLOCKCHAIN_ICONS: IconDefinition[] = [
  ...BLOCKCHAIN_ICONS_PART_1,
  ...BLOCKCHAIN_ICONS_PART_2,
];

export const LOGISTICS_ICONS: IconDefinition[] = [
  ...LOGISTICS_ICONS_PART_1,
  ...LOGISTICS_ICONS_PART_2,
];

export const SMART_HOME_ICONS: IconDefinition[] = [
  ...SMART_HOME_ICONS_PART_1,
  ...SMART_HOME_ICONS_PART_2,
];

export const EV_ICONS: IconDefinition[] = [
  ...EV_ICONS_PART_1,
  ...EV_ICONS_PART_2,
];

export const ENERGY_ICONS: IconDefinition[] = [
  ...ENERGY_ICONS_PART_1,
  ...ENERGY_ICONS_PART_2,
];

export const HEALTHCARE_ICONS: IconDefinition[] = [
  ...HEALTHCARE_ICONS_PART_1,
  ...HEALTHCARE_ICONS_PART_2,
];

export const HR_ICONS: IconDefinition[] = [
  ...HR_ICONS_PART_1,
  ...HR_ICONS_PART_2,
];

export const PM_ICONS: IconDefinition[] = [
  ...PM_ICONS_PART_1,
  ...PM_ICONS_PART_2,
];

export const ECOMMERCE_ICONS: IconDefinition[] = [
  ...ECOMMERCE_ICONS_PART_1,
  ...ECOMMERCE_ICONS_PART_2,
  ...ECOMMERCE_ICONS_PART_3,
];

export const FINTECH_ICONS: IconDefinition[] = [
  ...FINTECH_ICONS_PART_1,
  ...FINTECH_ICONS_PART_2,
];

export const SAAS_ICONS: IconDefinition[] = [
  ...SAAS_ICONS_PART_1,
  ...SAAS_ICONS_PART_2,
];

export const CYBER_ICONS: IconDefinition[] = [
  ...CYBER_ICONS_PART_1,
  ...CYBER_ICONS_PART_2,
];

export const ANALYTICS_ICONS: IconDefinition[] = [
  ...ANALYTICS_ICONS_PART_1,
  ...ANALYTICS_ICONS_PART_2,
];

export const AI_ML_ICONS: IconDefinition[] = [...ICONS_PART_1, ...ICONS_PART_2];

export const DEVELOPER_ICONS: IconDefinition[] = [
  ...DEV_ICONS_PART_1,
  ...DEV_ICONS_PART_2,
  ...DEV_ICONS_PART_3,
  ...DEV_ICONS_PART_4,
];

export const ALL_ICONS: IconDefinition[] = PERSONAL_FINANCE_ICONS;

export const ICON_PACKS: Record<IconPackId, IconPackMeta> = {
  'business-management': {
    id: 'business-management',
    label: 'Management (40)',
    title: '40 Business & Organizational Management SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Management, Leadership, Team, Operations & Performance icons (01–40) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered dashboards/documents/screens, soft ice-blue top-down header gradient washes, subtle slate device & structural fills, cobalt blue KPI/goal/badge accents, solid cobalt octagonal & pill badges, and all raster text ("CEO", "VP", "GOVERNANCE", "OLD/NEW", "WELCOME KIT", "MON TUE WED", "MARKETING/R&D/OPERATIONS", "COMPLIANT", "KPI 75%", "COORE", "NPS Score", "MAAAO 88%", "PLAN/DO/CHECK/ACT", "SUSTAINABLE") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Management_vector_icon_collection_f37861a1_2K_45e40dc8.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Leadership & Org',
      'Team & People',
      'Operations & Admin',
      'Performance & Quality',
    ],
    icons: BUSINESS_MANAGEMENT_ICONS,
  },
  'digital-marketing-suite': {
    id: 'digital-marketing-suite',
    label: 'Marketing (40)',
    title: '40 Digital Marketing & Growth SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Digital Marketing, SEO, PPC, Social Media, Content & Retargeting icons (01–40) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered browsers/cards/calendars/screens, soft ice-blue top-down header gradient washes, subtle slate device fills, cobalt blue campaign/ad/target accents, solid cobalt octagonal badges, corrected typos/duplicate labels, and all raster text ("KEYWORDS", "TRENDS", "Ad", "$", "PROMO", "BLOG", "PUBLISH", "SPONSORED") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Digital_marketing_vector_icon_co__9199a127_2K_4a08ef07.jpg',
    gridCols: 10,
    categories: [
      'All',
      'SEO & Search',
      'PPC & Display Ads',
      'Social & Influencers',
      'Content, Video & Email',
      'Retargeting & Partnerships',
    ],
    icons: DIGITAL_MARKETING_SUITE_ICONS,
  },
  'commerce-retail': {
    id: 'commerce-retail',
    label: 'Commerce (40)',
    title: '40 E-Commerce, Checkout & Retail SVG Icons (Chamfered Cobalt Style)',
    description:
      '40 E-Commerce, Payments, Shipping, Loyalty & Retail Operations SVG icons (01–40) crafted in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered storefronts/cards/labels/receipts, soft ice-blue top-down header gradient washes, subtle slate crate & hardware fills, cobalt blue checkout/tracking/shield accents, and solid cobalt octagonal badges with white inner glyphs.',
    originalImagePath: '/assets/aistudio/image_eefdc35d.png',
    gridCols: 8,
    categories: [
      'All',
      'Storefront & Discovery',
      'Cart, Checkout & Payments',
      'Shipping & Fulfillment',
      'Returns, Rewards & Loyalty',
      'Operations, Trust & Analytics',
    ],
    icons: COMMERCE_RETAIL_ICONS,
  },
  'communication-messaging': {
    id: 'communication-messaging',
    label: 'Comms (50)',
    title: '50 Communication & Messaging SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 50 Communication & Messaging icons (01–50) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered phones/bubbles/envelopes/monitors, soft ice-blue top-down header gradient washes, subtle slate device fills, cobalt blue signal/video/security accents, solid cobalt octagonal badges, disambiguated duplicate labels, and all raster text ("A/あ", "LIVE", "5G") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Communication_messaging_vector_i__873b3846_2K_8bdade37.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Messaging & Translation',
      'Email & Scheduling',
      'Video, Screens & Events',
      'Data Sync, Security & AI',
      'Wireless, Wearables & AR',
    ],
    icons: COMMUNICATION_MESSAGING_ICONS,
  },
  'data-analytics-suite': {
    id: 'data-analytics-suite',
    label: 'Data Analytics (40)',
    title: '40 Data Analytics & BI SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Data Analytics & BI icons (01–40) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered dashboards/reports/cards, soft ice-blue top-down header gradient washes, subtle slate warehouse/drum fills, cobalt blue charts/pipelines/neural nets, solid cobalt octagonal badges, and all garbled raster text ("2738 Summary", "I-MGE/S95%", "GeaSet", "98%", "Research", "SQL", "700%", "Σ=Σ", "y=ex+70", "-£9", "word") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Data_analytics_vector_icon_colle__bb3bbfaf_2K_c6583037.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Charts & Visuals',
      'Business & Growth',
      'Pipelines & Storage',
      'AI & Predictive ML',
      'Statistics & Text',
    ],
    icons: DATA_ANALYTICS_SUITE_ICONS,
  },
  'popular-essentials': {
    id: 'popular-essentials',
    label: 'Popular (40)',
    title: '40 Popular Essentials & Universal UI SVG Icons (Chamfered Cobalt Style)',
    description:
      '40 most popular universal UI, SaaS, communication, productivity, e-commerce, and security SVG icons (01–40) crafted in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered frames/cards/folders, soft ice-blue top-down header gradient washes, subtle slate hardware fills, cobalt blue primary accents, and solid cobalt octagonal badges with crisp white inner glyphs.',
    originalImagePath: '/assets/aistudio/image_eefdc35d.png',
    gridCols: 8,
    categories: [
      'All',
      'Navigation & Core UI',
      'Communication & Social',
      'Files, Media & Productivity',
      'Commerce, Finance & Growth',
      'Security, Location & Media',
    ],
    icons: POPULAR_ESSENTIALS_ICONS,
  },
  'web-dev-coding': {
    id: 'web-dev-coding',
    label: 'Web Dev (50)',
    title: '50 Web Development & Coding SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 50 Web Development & Coding icons (01–50) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered browsers/IDEs/documents/certificates, soft ice-blue top-down header gradient washes, subtle slate hardware/server fills, cobalt blue UI panels/shields/gauges/charts, solid cobalt octagonal badges with white glyphs, disambiguated duplicate labels, and all raster text ("API", "WWW", "0.5", "4:5", "1–9", "BUILD/TEST/DEPLOY") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Web_development_vector_icon_coll__b58d15f5_2K_4e93af67.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Frontend & UI',
      'Navigation, APIs & Data',
      'Code, Git & Testing',
      'Cloud, DevOps & Hosting',
      'Security & Analytics',
    ],
    icons: WEB_DEV_CODING_ICONS,
  },
  'ai-agent': {
    id: 'ai-agent',
    label: 'AI Agents (42)',
    title: '42 AI Agent & Automation SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 42 AI Agent & Automation icons (01–42) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered cards/windows/documents, soft ice-blue top-down header gradient washes, subtle slate hardware fills, cobalt blue neural cores/workflows/shields, solid cobalt octagonal badges with crisp white glyphs, disambiguated duplicate speech & perception titles, and all raster text ("AI", "A", "CPU", "</>") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/AI_agent_icon_collection_design_148df1fc_2K_7cf26207.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Agents & Assistants',
      'Speech, Memory & Context',
      'Workflows & Orchestration',
      'Data, RAG & Compute',
      'Enterprise & Security',
    ],
    icons: AI_AGENT_ICONS,
  },
  'cyber-protection': {
    id: 'cyber-protection',
    label: 'Cyber & Privacy (40)',
    title: '40 Cybersecurity & Data Protection SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Cybersecurity & Data Protection icons (01–40) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered screens/folders/documents, soft ice-blue top-down header washes, cobalt blue security shields/scans/toggles, solid cobalt octagonal badges, and all raster text ("VERIFIED", "66655", "PRIVATE DATA", "USER RECORDS", "SESSION: ACTIVE", "DATA SHARING/DECLINE", "RANSOM", "UPDATE/0-DAY", "F&8AGXET", "1011", "</>") converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Cybersecurity_and_data_protectio__7edb8328_2K_32340f10.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Identity & Access',
      'Governance & Privacy',
      'Threats & Incidents',
      'Network & Cloud Security',
      'Security Operations',
    ],
    icons: CYBER_PROTECTION_ICONS,
  },
  'pm-workflow': {
    id: 'pm-workflow',
    label: 'PM & Agile (40)',
    title: '40 Project Management & Agile Workflow SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Project Management & Agile Workflow icons (01–40) redrawn in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered cards/boards/screens, soft ice-blue top-down header gradient washes, subtle slate fills, cobalt blue active elements, solid cobalt octagonal badges with white glyphs, and pure geometric vectors replacing raster "Jign" signature text.',
    originalImagePath: '/assets/aistudio/Project_management_icon_collection_f93f801d_2K_368e9923.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Ideation & Planning',
      'Meetings & Alignment',
      'Execution & Tracking',
      'Budget, Risk & QA',
      'Reports & Metrics',
    ],
    icons: PM_WORKFLOW_ICONS,
  },
  startup: {
    id: 'startup',
    label: 'Startup (40)',
    title: '40 Startup & Venture SVG Icons (Chamfered Cobalt Style)',
    description:
      'All 40 Startup & Venture icons (01–40) crafted in the Chamfered Cobalt Duotone vector style: crisp charcoal strokes, 45° chamfered card/window silhouettes, soft ice-blue top-down header gradient washes, subtle slate hardware fills, cobalt blue accents & translucent highlights, solid cobalt octagonal badges with crisp white inner glyphs, and pure geometric vector numerals ("2027") and currency marks.',
    originalImagePath: '/assets/aistudio/image_eefdc35d.png',
    gridCols: 8,
    categories: [
      'All',
      'Strategy & Vision',
      'Launch & Operations',
      'Product & Tech',
      'Marketing & Growth',
      'Finance & Capital',
      'Team & Culture',
    ],
    icons: STARTUP_ICONS,
  },
  'personal-finance': {
    id: 'personal-finance',
    label: 'Finance (40)',
    title: '40 Perfected Personal Finance & Household Budgeting SVG Icons',
    description:
      'All 40 Personal Finance & Budgeting icons (01–40) redrawn in the unified 64×64 vector duotone style. Heavy beige rounded-square tile backdrops stripped across all 40 icons, vivid rainbow colors (emerald, orange, coral, teal, navy, pink, yellow) normalized into a single themeable duotone vector system, split Retirement Plan sub-tiles unified cleanly into a protective umbrella over pension certificate & coin, duplicate "LOAN / I LOAN" typo & garbled LCD/card micro-digits ("00000", "02158", "111111") removed, all raster labels ("EMERGENCY", "CREDIT", "PREPAID", "RECEIPT", "AUTHORIZED", "BANK", "FOOD/BILL/RENT", "WITHDRAWAL", "ATM RECEIPT", "DEBT", "%") converted to pure geometric vectors, and dense QR speckles & spiral rings simplified sharply.',
    originalImagePath: '/assets/aistudio/Create_personal_finance_icons_fa64666e_2K_f676a1b8.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Budgets, Wallets & Cash',
      'Cards, Payments & Transfers',
      'Bills, Housing & Utilities',
      'Receipts, Banking & Debt',
      'Goals, Interest & Planning',
    ],
    icons: PERSONAL_FINANCE_ICONS,
  },
  'legal-courtroom': {
    id: 'legal-courtroom',
    label: 'Legal & Court (40)',
    title: '40 Perfected Legal & Courtroom SVG Icons',
    description:
      'All 40 Legal & Courtroom icons (01–40) redrawn in the unified 64×64 vector duotone style. Inconsistent brown wood, navy, gold, amber, green, cyan, and red tints normalized into a single themeable duotone vector system, garbled docket screen text ("EY.KSFQ", "EJ.493[]") and all raster label text ("JURY", "EXHIBIT A/B", "EVIDENCE", "CHAIN OF CUSTODY", "SUBPOENA", "DEPOSITION", "AFFIDAVIT", "LEGAL BRIEF", "CASE CITATIONS", "STATUTES", "NOTICE OF HEARING", "TRIAL BUNDLE", "RESEARCH", "BILLING TIMESHEET", "CLIENT INTAKE", "CONFLICT CHECK", "DISCOVERY", "VERDICT", "COURT ADJOURNED", "LEGAL OPINION", "NOTICE OF APPEAL", "CLOSED ARCHIVE") stripped and rebuilt as crisp geometric emblems, noisy eagle micro-detail on 35. Judicial Seal & messy courtroom scribbles on 26. Court Sketchpad simplified cleanly, and spiral rings, barrister curls & jury seating aligned symmetrically.',
    originalImagePath: '/assets/aistudio/Create_legal_and_courtroom_icons_afd6ee11_2K_7c5264a3.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Courtroom & Seating',
      'Judicial Gear & Seals',
      'Pleadings, Writs & Orders',
      'Evidence, Dockets & Research',
      'Case Files, Books & Archives',
    ],
    icons: LEGAL_COURTROOM_ICONS,
  },
  'lab-equipment': {
    id: 'lab-equipment',
    label: 'Lab Eqpt (40)',
    title: '40 Perfected Laboratory Equipment & Scientific Instruments SVG Icons',
    description:
      'All 40 Laboratory Equipment & Scientific Instruments icons (01–40) redrawn in the unified 64×64 vector duotone style. Wildly varying rainbow liquid/button/cabinet tints (cyan glassware, orange/yellow/pink liquids, bright green buttons, red biohazard bin) normalized into a single themeable duotone vector system, garbled text ("488" LCD, "LD", and "TYOEKOPOZADA / DISINDOODOD" on 40. Waste Container) stripped and rebuilt as crisp geometric readouts & symmetrical 3-ring biohazard emblem, dense HEPA mesh on 22. Laminar Flow Cabinet simplified into crisp laminar flow lines, and pipette/vial racks & graduation ticks spaced mathematically.',
    originalImagePath: '/assets/aistudio/Create_scientific_equipment_icons_91fc8a4f_2K_6b2291d3.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Glassware & Liquid Handling',
      'Synthesis, Distillation & Separation',
      'Heating, Mixing & Centrifuges',
      'Cabinets, Chambers & Storage',
      'Analytical Meters & Probes',
    ],
    icons: LAB_EQUIPMENT_ICONS,
  },
  'recycling-waste': {
    id: 'recycling-waste',
    label: 'Recycling (40)',
    title: '40 Perfected Recycling & Waste Management SVG Icons',
    description:
      'All 40 Recycling & Waste Management icons redrawn in the unified 64×64 vector duotone style. Warped 3-arrow recycling triangles (01, 02, 04, 05, 07, 08, 10, 33) standardized to exact symmetrical chevrons, tangled screening mesh (22. Compost Screening Drum) & soil stippling (25–26) rebuilt as crisp geometric lattice & stratified horizons, shredded/crumpled textures (12, 20, 40) refined cleanly, and battery polarity (+/−) & hazard (!) emblems converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Recycling_icons_grid_7ee319eb_2K_afe85d99.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Bins, Boxes & Drop-Off',
      'Sorting, Conveyors & Separation',
      'Compaction, Balers & Yards',
      'Organics, Biogas & Landfill',
      'Collection, Safety & Audits',
    ],
    icons: RECYCLING_ICONS,
  },
  'home-renovation': {
    id: 'home-renovation',
    label: 'Renovation (40)',
    title: '40 Perfected Home Renovation & Installation SVG Icons',
    description:
      'All 40 Home Renovation & Installation icons (01–40) redrawn in the unified 64×64 vector duotone style. Heavy rounded-square tile borders stripped across all 40 icons, radial sawblade teeth (02. Circular Saw), 120° tri-spoke hub (30. Ceiling Fan Bracket), uniform diagonal adhesive notches (13. Notched Trowel), symmetric hinge knuckles (22. Door Hinge Jig), even spiral threads & ribbed fins (31–32), and 3 balanced tile cross spacers (36. Tile Spacers) constructed with exact mathematical symmetry.',
    originalImagePath: '/assets/aistudio/Creating_home_renovation_icons_8994bba9_2K_7f096ec2.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Power Tools & Prep',
      'Painting, Plastering & Tiling',
      'Layout, Surfaces & Measuring',
      'Fixtures, Clamps & Jigs',
      'Fasteners, Sealants & Finish',
    ],
    icons: HOME_RENOVATION_ICONS,
  },
  'real-estate-inspection': {
    id: 'real-estate-inspection',
    label: 'Real Estate (40)',
    title: '40 Perfected Real Estate Inspection & Valuation SVG Icons',
    description:
      'All 40 Real Estate Inspection & Valuation icons redrawn in the unified 64×64 vector duotone style. Inconsistent gray rounded-square tile backdrops stripped across all 40 icons, noisy stippled grain on 08. Roof Tile Sample & clipped outer extensions (Crack Gauge, Stud Finder, Roof Ladder, Land Survey Peg) cleaned within margins, skipped "F" tier on 25. Energy Certificate fixed, and all font glyphs (00, 20/25/15, $, 25/240, A/B/C/D, A–G, APPRAISED, DATE/1900, COST, KEY, Sign, 12345) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Real_estate_inspection_icons_grid_4a6c8b2f_2K_8760966b.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Structural & Roof',
      'Surveying & Floorplans',
      'Moisture, Thermal & HVAC',
      'MEP & Defect Diagnostics',
      'Valuation, Permits & Handover',
    ],
    icons: REAL_ESTATE_INSPECTION_ICONS,
  },
  'meeting-presentation': {
    id: 'meeting-presentation',
    label: 'Meetings & AV (51)',
    title: '51 Perfected Meeting & Presentation SVG Icons',
    description:
      'All 51 unique Meeting & Presentation icons redrawn in the unified 64×64 vector duotone style. Outer rounded-square borders stripped across all tiles, 9 duplicated sheet cells (Agenda, Minutes, Receiver, Nameplate, Mic, Phone, Roundtable, Sticky Notes, Facilitation Board) deduplicated cleanly, severe AI typos & mismatched labels ("WHITIEBOARD" -> Whiteboard Marker Tray, "COMERONE SHAPES" -> Dialogue Callouts, "POHIT RIANGR" -> Slide Deck Player, "POCHER PROJECTOR" -> Session Sign-Off Clipboard, "TASKS SHOPBING" -> Delegate Task Pad, "ATTENDEE VOLDER" -> Clipped Attendee Badge, mislabeled "STORYBOARD" headset -> Moderator Headset, duplicate "PRESENTATION" -> Q&A Prompt) fixed, and all font glyphs (05:00, MINUTES, YES/NO, MEETING NAME, speech translate, ROOM A/OCCUPIED, 12:34, COMMENT, REC, 1/2/3, ?) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_meeting_presentation_icons_2886830d_2K_6f646f44.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Presentation & AV Gear',
      'Boards, Notes & Facilitation',
      'Agendas, Minutes & Actions',
      'Audio, Translation & Timers',
      'Engagement, Rooms & Badges',
    ],
    icons: MEETING_ICONS,
  },
  coworking: {
    id: 'coworking',
    label: 'Coworking (40)',
    title: '40 Perfected Coworking & Office Facilities SVG Icons',
    description:
      'All 40 Coworking & Modern Office Facilities icons redrawn in the unified 64×64 vector duotone style. Outer rounded-square borders stripped across all 40 tiles, stray non-monochrome tints (blue jug & red/blue taps on 21. Water Dispenser, blue/green/brown bins on 23. Office Recycling Station, green exits & red markers on 35. Office Evacuation Map, red/green room blocks on 36. Meeting Room Display, and brown wood signposts on 39. Workplace Signage) normalized to unified duotone geometry, and font glyphs (12:46, BOOKED, WELCOME/PLEASE REGISTER, Paper/Plastics/Waste, 72°F, PM2.5/CO2, MAINTENANCE, VISITOR, YOU ARE HERE/EXIT, SCHEDULE, CONFERENCE/RESTROOM, INSPECTED) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_coworking_and_office_icons_6664f865_2K_938bb75c.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Desks, Pods & Furniture',
      'Tech, Displays & Room Booking',
      'Access, Security & Wayfinding',
      'Mailroom, Pantry & Supplies',
      'Sensors, Climate & Maintenance',
    ],
    icons: COWORKING_ICONS,
  },
  'doc-workflow': {
    id: 'doc-workflow',
    label: 'Docs & OCR (40)',
    title: '40 Perfected Digital Document Workflow SVG Icons',
    description:
      'All 40 Digital Document Workflow icons redrawn in the unified 64×64 vector duotone style. Spreadsheet grid lines and inconsistent corner cell markers (A1–E8, 24 on #20, 30, 32, 36, 40) stripped completely, garbled AI text ("INDIX$ / PANOC / LABEL" on 37. Document Indexing Tag and "80111 2671 3017" on 38. Records Retention Schedule) replaced with crisp metadata & milestone vectors, and font glyphs (T, PDF, Sign, APPROVED, ORIGINAL, OCR, CONTRACT, CERTIFIED COPY, INITIALS, WITNESS) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_digital_document_workflow__66cab6f0_2K_6064e75a.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Authoring, Editing & OCR',
      'Signing, Stamps & Seals',
      'Versioning, Merge & Compare',
      'Security, Access & Locks',
      'Workflow, Routing & Archives',
    ],
    icons: DOC_WORKFLOW_ICONS,
  },
  'data-privacy': {
    id: 'data-privacy',
    label: 'Data Privacy (40)',
    title: '40 Perfected Data Privacy & Governance SVG Icons',
    description:
      'All 40 Data Privacy & Compliance icons redrawn in the unified 64×64 vector duotone style. Lone inconsistent circular border on 07. Data Subject Access Request stripped to match the borderless grid, and all font glyphs (A/B/C, Dashboard, i, ****, HASH TOKEN, LEDGER, PIA, 3rd, CONTRACT, SENSITIVE, COMPLIANCE) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_data_privacy_icons_f5a87051_2K_3e2343f8.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Consent & Subject Rights',
      'Security, Masking & Access',
      'Governance & Transfers',
      'Risk, Audits & Incidents',
      'Systems, Inventory & Records',
    ],
    icons: DATA_PRIVACY_ICONS,
  },
  'quality-assurance': {
    id: 'quality-assurance',
    label: 'Quality & QA (40)',
    title: '40 Perfected Quality Assurance & Lab Testing SVG Icons',
    description:
      'All 40 Quality Assurance & Metrology icons redrawn in the unified 64×64 vector duotone style. Outer rounded-square borders and A1–E8 cell coordinates stripped across all 40 tiles, stray blue droplets (C7 Humidity Chamber) and rusty brown blotches (C8 Salt Spray Cabinet) normalized, Magnetic Tester & Dye Penetrant particle noise converted to crisp flux/spray vectors, noisy QR dust rebuilt as 3 clean finder blocks, and font glyphs (QA, DEFECT, WARNING REPORT, FORM, E, 0.07, °C, RH, GO/NO-GO, CALIBRATED, FAI, CERT, APPROVED BATCH, LABEL) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_Quality_Assurance_icons_76e1ccda_2K_6e310845.jpg',
    gridCols: 8,
    categories: [
      'All',
      'QA Checklists & Audits',
      'Dimensional Metrology',
      'Mechanical & Material Testing',
      'Environmental & NDT Testing',
      'Lab Analysis & Calibration',
    ],
    icons: QUALITY_ASSURANCE_ICONS,
  },
  'asset-tracking': {
    id: 'asset-tracking',
    label: 'Asset Track (40)',
    title: '40 Perfected Asset Tracking & Inventory SVG Icons',
    description:
      'All 40 Asset Tracking & Inventory icons redrawn in the unified 64×64 vector duotone style. Outer rounded-square borders stripped, severe typo ("EXPIARON" on 34. Expiry Scanner) and garbled batch ID ("LOT / BA3S89" on 33. Batch Label) eliminated, noisy Tool Crib pinhole stippling & Inventory Cage wire hatching rebuilt cleanly, micro-QR noise simplified into 3 crisp finder blocks, and font glyphs (ASSET, RFID, safety, !=, OBSOLETE, S/N: 12345, DISPOSAL, IN, Q, +/-, RESERVED, MAINTENANCE, CERTIFICATE) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_asset_tracking_icons_e956120d_2K_f6350e28.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Tagging, Barcodes & ID',
      'Stock Control & Audits',
      'Warehouse & Fulfillment',
      'Lifecycle, Damage & Safety',
      'Telemetry, Docs & Analytics',
    ],
    icons: ASSET_TRACKING_ICONS,
  },
  purchasing: {
    id: 'purchasing',
    label: 'Purchasing (40)',
    title: '40 Perfected Procurement & Purchasing SVG Icons',
    description:
      'All 40 Procurement & Purchasing icons redrawn in the unified 64×64 vector duotone style. Alternating shaded circles and outer square borders stripped across all 40 tiles, jarring rainbow colors on 31. Risk Matrix normalized to unified duotone tiers, crowded handshake micro-details on 34. Framework Agreement simplified cleanly, and all font glyphs (REQ, PO, QUOTE, RFP, RFQ, APPROVED, RENEW, D, GRN, DOCKET, INVOICE, REPORT, Sign, BPA, bill, SOURCING, P-CARD, ARCHIVE) converted to pure geometric vectors.',
    originalImagePath: '/assets/aistudio/Create_procurement_and_purchasin__adc67fdd_2K_be99b91a.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Requisitions & Bidding',
      'Suppliers & Evaluation',
      'Contracts & Compliance',
      'Operations & Fulfillment',
      'Spend, Risk & Systems',
    ],
    icons: PURCHASING_ICONS,
  },
  'tax-compliance': {
    id: 'tax-compliance',
    label: 'Tax Prep (40)',
    title: '40 Perfected Tax Preparation & Compliance SVG Icons',
    description:
      'All 40 Tax Preparation & Compliance icons redrawn in the unified 64×64 vector duotone style. Mixed rounded-square outlines and shaded circular borders removed across all 40 tiles, misplaced wine glass on 14. Audit Notice replaced with an inspection magnifying glass, lowercase "stmt" casing normalized, and font glyphs (1040, TAX ID, W-2, VAT, SALES RECEIPT/%, NOTICE, REFUND, APR 15, TAX, EXEMPT, PROPERTY TAX BILL, SCHEDULE, TAX REG, APPROVED, EXPENSE, TAX RECORDS, TAX STAMP, TAX AUTHORITY, TAX RETURN, LIABILITY stmt, COMPLIANT, VERIFIED, TAX ADVISOR) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_tax_preparation_complianc__5268f54a_2K_ca887cc8.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Returns & Filings',
      'Income, VAT & Credits',
      'Property, Payroll & Business',
      'Certificates & Verification',
      'Notices, Deadlines & Payments',
    ],
    icons: TAX_COMPLIANCE_ICONS,
  },
  procurement: {
    id: 'procurement',
    label: 'Procurement (40)',
    title: '40 Perfected Procurement & Vendor Management SVG Icons',
    description:
      'All 40 Procurement & Strategic Sourcing icons redrawn in the unified 64×64 vector duotone style. Alternating dark/light gray circles and square outer frames stripped across all 40 tiles, messy micro-scribble on 17. Product Specification rebuilt as a clean geometric CAD block beside twin gears, noisy world coastlines on 26. Sourcing Map simplified to crisp continent silhouettes with 3 supplier pins, and font text (REQ, PO, %/$, RFP, RFQ/?, APPROVED, AUDIT, Sign, !!/THREAT, AGREEMENT, LEGAL, PAYMENT, PURCHASING) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_procurement_icons_grid_98690497_2K_96bc39bd.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Requisitions & Tenders',
      'Sourcing & Evaluation',
      'Contracts & Compliance',
      'Fulfillment & Operations',
      'Spend, Risk & Payments',
    ],
    icons: PROCUREMENT_ICONS,
  },
  accounting: {
    id: 'accounting',
    label: 'Accounting (40)',
    title: '40 Perfected Accounting & Bookkeeping SVG Icons',
    description:
      'All 40 Accounting & Bookkeeping icons redrawn in the unified 64×64 vector duotone style. Inconsistent outer circles, square tile frames, and unframed silhouettes removed, garbled Payroll Journal text ("Jlates / Namer / $1000") rebuilt as clean ledger rows, and font glyphs (L, Dr/Cr, Assets/Liabilities, P&L, $, AP, AR, Bill, CREDIT NOTE/CR, DEBIT NOTE/DR, PAY, JV, CLAIM, PAID, BANK, % TAX, C/F, FY, APPROVED, RECEIPT, ARCHIVE) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_accounting_and_bookkeepin__29129884_2K_fb3a9d66.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Ledgers & Journals',
      'Statements & Reporting',
      'Payables, Receivables & Banking',
      'Vouchers, Receipts & Payments',
      'Audit, Assets & Filing',
    ],
    icons: ACCOUNTING_ICONS,
  },
  'cold-chain': {
    id: 'cold-chain',
    label: 'Cold Chain (40)',
    title: '40 Perfected Cold Chain Logistics SVG Icons',
    description:
      'All 40 Cold Chain Logistics icons redrawn in the unified 64×64 vector duotone style. Gray rounded-square tile backdrops removed, dense fin-tube coils (27 Evaporator Coil), quilted pallet covers (17 Pallet Cover), and PCM textures (16 Phase Change Pack) cleaned symmetrically, micro-QR noise (36 Tracking Tag) simplified to scalable finder blocks, and font glyphs (LCD, 1979, FOOD TEMP LABEL, Alert, temperature warning!, LED, CARGO) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Cold_chain_logistics_icons_bd39f239_2K_8d8022a9.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Facilities & Storage',
      'Reefer Transport & Boxes',
      'Chillers, Coils & HVAC',
      'Sensors & Telemetry',
      'Pharma, Alerts & QC',
    ],
    icons: COLD_CHAIN_ICONS,
  },
  'freight-customs': {
    id: 'freight-customs',
    label: 'Customs (40)',
    title: '40 Perfected Freight Forwarding & Customs Clearance SVG Icons',
    description:
      'All 40 Freight & Customs icons (01–40) redrawn in the unified 64×64 vector duotone style. Heavy circular outer frames stripped across all 40 icons, noisy micro-QR dots (33 Tracking Label) simplified into clean scalable finder blocks, and all font glyphs ($, %, CERTIFICATE, BOND, HS CODE 0123.45, APPROVED, SEALED, EXPORT, BONDED, RATE, INVOICE, FUMIGATED, IMPORT PASSED, PAID) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_freight_and_customs_icons_30be1c6e_2K_038cc95d.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Customs & Filings',
      'Billing, Duties & Tariffs',
      'Stamps, Release & Trade',
      'Inspection, Seals & Hazmat',
      'Packaging, Yard & Handling',
    ],
    icons: FREIGHT_CUSTOMS_ICONS,
  },
  'maritime-cargo': {
    id: 'maritime-cargo',
    label: 'Maritime (40)',
    title: '40 Perfected Maritime & Port Cargo SVG Icons',
    description:
      'All 40 Maritime & Port Cargo icons (01–40) redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, 4 duplicated/unlabeled narrow Row 4–5 cells (duplicate 25 Dock Leveler, unlabeled 32 Weighbridge, unlabeled 33 Gate kiosk, and duplicate 39 Tally Counter) consolidated cleanly, shifted Row 5 labels realigned onto the true Ship Manifest folder icon, and raster glyphs ("PILOT", seal "2", counter drums) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_maritime_cargo_icons_0c6f892a_2K_976ded9b.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Vessels & Marine',
      'Cranes & Handling',
      'Containers & Securing',
      'Navigation & Telemetry',
      'Port Gate & Compliance',
    ],
    icons: MARITIME_CARGO_ICONS,
  },
  'fleet-management': {
    id: 'fleet-management',
    label: 'Fleet Mgmt (40)',
    title: '40 Perfected Fleet Management & Dispatch SVG Icons',
    description:
      'All 40 Fleet Management icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, duplicate Route Sheet (B) node corrected into an origin-waypoint-destination diagram, Mileage Recorder rolling drum glitch & "13 R3 mile" raster text fixed, stray light-blue Cleaning Station tint normalized, and font glyphs (INSPECTION, REG., INSURANCE, PERMIT, APPROVED, CARGO, Sign, REC, Zzz, RFID, FLEET, CHECKLIST) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_fleet_management_icons_a857cdb6_2K_e377f4b5.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Dispatch & Tracking',
      'Drivers & Compliance',
      'Fuel, EV & Costs',
      'Maintenance & Inspections',
      'Safety, Security & Yard',
    ],
    icons: FLEET_ICONS,
  },
  'ev-infrastructure': {
    id: 'ev-infrastructure',
    label: 'EV Infra (40)',
    title: '40 Perfected EV Charging Infrastructure SVG Icons',
    description:
      'All 40 EV Charging Infrastructure icons (01–40) redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, 10 duplicated/unlabeled sheet cells (05 Type 1 copy, 09 NACS copy, 12 Dual-Port, 16 Adapter, 19 Status Display, 24 Cabinet, 27 Cooler, 32 Kiosk, 39 Queue Display) deduplicated, typos ("MUEUE" -> Queue Display, garbled "TICKET BISEHINE / Mixrga 2,700") fixed, and raster text ("START", "STOP", "8088", "kWh", "P/V", "C4E") converted to pure vectors.',
    originalImagePath: '/assets/aistudio/EV_charging_infrastructure_icons_aac44d7c_2K_0197f808.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Chargers & Stations',
      'Plugs & Adapters',
      'Cables & Cooling',
      'Access, UX & Telemetry',
      'Power, Safety & Tests',
    ],
    icons: EV_INFRA_ICONS,
  },
  'automotive-workshop': {
    id: 'automotive-workshop',
    label: 'Auto Workshop (40)',
    title: '40 Perfected Automotive Repair Workshop SVG Icons',
    description:
      'All 40 Automotive Repair Workshop icons redrawn in the unified 64×64 vector duotone style. Alternating circular & rounded-square borders removed to prevent edge clipping (Caliper Tool, Creeper, Smoke Detector, Wheel Balancer, Joint Separator), noisy grid & pinhole textures (Alignment Machine targets, Injector Cleaner scales, Booth Filter mesh, Wheel Chock tread) rebuilt symmetrically, and geometry aligned across all 40 shop tools.',
    originalImagePath: '/assets/aistudio/Create_automotive_repair_worksho__bdbd655c_2K_e9bb1591.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Diagnostics & Testers',
      'Wheels & Alignment',
      'Lifts & Shop Eqpt',
      'Pullers & Press Tools',
      'Body & Paint',
    ],
    icons: AUTOMOTIVE_WORKSHOP_ICONS,
  },
  telecom: {
    id: 'telecom',
    label: 'Telecom (40)',
    title: '40 Perfected Telecommunications Infrastructure SVG Icons',
    description:
      'All 40 Telecommunications Infrastructure icons (01–40) redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, typos (09. PATCH ADAFTOR collision, 33. GONERATOR) fixed, mislabeled 25. RF SPLITTER coax copy & 7 duplicate pairs (05, 13, 16, 20, 28, 35, 40) resolved cleanly, stray yellow/green spectral tints normalized, and garbled PoE/telemetry text converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_telecommunications_infras__a94e8787_2K_9e010fb6.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Antennas & Towers',
      'Fiber & Splice',
      'Switching & Routing',
      'RF & Signal Gear',
      'Cabinets, Power & Field',
    ],
    icons: TELECOM_ICONS,
  },
  'solar-installation': {
    id: 'solar-installation',
    label: 'Solar & O&M (44)',
    title: '44 Perfected Solar Installation & Maintenance SVG Icons',
    description:
      'All 44 Solar Installation & Maintenance icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, 6 duplicate cell pairs (Ground Mount, DC Isolator, Lithium Module, Robotic Cleaner, Infrared Sensor, Generation Meter) deduplicated, typos (POWER CONFROL -> Power Control, POURER INVERTER -> Power Inverter) corrected, stray rainbow/copper/red/yellow tints normalized, and font glyphs (HYBRID, MPPT, AC ISOLATOR, kWh) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Create_solar_installation_mainte__864b4814_2K_5226203c.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Panels & Mounting',
      'Inverters & Control',
      'Cables & Storage',
      'Diagnostics & Meters',
      'Cleaning & Maintenance',
    ],
    icons: SOLAR_INSTALLATION_ICONS,
  },
  electrical: {
    id: 'electrical',
    label: 'Electrical (40)',
    title: '40 Perfected Electrical Installation & Switchgear SVG Icons',
    description:
      'All 40 Electrical Installation icons (1–40) redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, stray copper/yellow/red/green tints (Busbar, Voltage Tester, Multimeter, Surge Protector, Transformer, E-Stop, Electrical Enclosure) normalized, font glyphs (T, 0000, L1 L2 L3, DANGER DO NOT OPERATE) converted to pure vectors, and noisy cable reel sockets & distribution lines perfected.',
    originalImagePath: '/assets/aistudio/Create_electrical_installation_i__64e2041b_2K_54dcd0bd.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Switchgear & Protection',
      'Cables & Connectors',
      'Tools & Testing',
      'Grid & Grounding',
      'Controls & Safety',
    ],
    icons: ELECTRICAL_ICONS,
  },
  plumbing: {
    id: 'plumbing',
    label: 'Plumbing (40)',
    title: '40 Perfected Plumbing & Water Systems SVG Icons',
    description:
      'All 40 Plumbing & Water Systems icons (01–40) redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, 9 duplicate/unlabeled sheet cells (03 Tube Bender, 08 Elbow Joint, 11 Pipe Reducer, 16 Water Meter, mislabeled 18 Cross Fitting/Expansion Tank, 24 Tankless Heater, 26 Floor Drain, 32 Mixer Tap, unlabeled 33 Flex Connector) resolved cleanly, stray brass/tan fills normalized, and braided mesh & valve symmetries aligned.',
    originalImagePath: '/assets/aistudio/Plumbing_and_water_system_icons_12721d67_2K_e94f605c.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Tools & Testing',
      'Fittings & Joints',
      'Valves & Metering',
      'Pumps & Tanks',
      'Drains & Fixtures',
    ],
    icons: PLUMBING_ICONS,
  },
  'civil-machinery': {
    id: 'civil-machinery',
    label: 'Civil & Heavy (40)',
    title: '40 Perfected Civil Engineering & Heavy Machinery SVG Icons',
    description:
      'All 40 Civil Engineering & Heavy Machinery icons redrawn in the unified 64×64 vector duotone style. Mixed square, circular, and unframed outer borders removed, stray orange marker & barrier stripes normalized, dense manhole cover texture & jagged expansion joint noise converted to crisp symmetrical geometry, and isometric structural beams aligned.',
    originalImagePath: '/assets/aistudio/Create_construction_engineering___3c6d5930_2K_08a841d1.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Cranes & Earthmoving',
      'Road & Paving',
      'Concrete & Drilling',
      'Structures & Shoring',
      'Surveying & Drafting',
    ],
    icons: CIVIL_MACHINERY_ICONS,
  },
  agriculture: {
    id: 'agriculture',
    label: 'Agriculture (40)',
    title: '40 Perfected Agriculture & Farm Machinery SVG Icons',
    description:
      'All 40 Agriculture & Farm Machinery icons (01–40) redrawn in the unified 64×64 vector duotone style. Mixed narrow/wide tile boxes removed, 5 duplicate/unlabeled sheet cells (sickle, 26 Poultry Feeder, 30 Shearing Machine, 34 Fruit Grader, 38 Storage Bin) deduplicated cleanly, ROOT crop WASHER casing fixed, 10.0 LCD digits converted to pure vectors, and 4 rotary hay tedder rotors symmetrized.',
    originalImagePath: '/assets/aistudio/Create_farm_machinery_icons_c1b30776_2K_590c92fa.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Tractors & Tillage',
      'Harvest & Hay',
      'Spraying & Irrigation',
      'Grain & Produce',
      'Livestock & Dairy',
    ],
    icons: AGRICULTURE_ICONS,
  },
  robotics: {
    id: 'robotics',
    label: 'Robotics (40)',
    title: '40 Perfected Industrial Robotics & Automation SVG Icons',
    description:
      'All 40 Industrial Robotics & Automation icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, stray red E-stop & amber tints normalized, exact 4×4 optical calibration checkerboard constructed, and noisy wire fence & workcell meshes cleaned into crisp geometric lattices.',
    originalImagePath: '/assets/aistudio/Create_industrial_robotics_autom__5e8581e1_2K_ca39d163.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Robot Arms & Mobile',
      'Grippers & Tooling',
      'Sensors & Vision',
      'Actuators & Control',
      'Safety & Cells',
    ],
    icons: ROBOTICS_ICONS,
  },
  manufacturing: {
    id: 'manufacturing',
    label: 'Manufacturing (45)',
    title: '45 Perfected Manufacturing & Factory Automation SVG Icons',
    description:
      'All 45 Manufacturing & Factory icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, severe typo (INDUSTRIAL CLARMMPER -> Gear Caliper Gauge) and 4 duplicate labels (Industrial Furnace, Overhead Crane, Batch Coding Machine, Industrial Cutting Blade) disambiguated, stray blue/green/orange tints normalized, 001245 raster digits & wire mesh converted to pure vectors, and gears & saw blades constructed trigonometrically.',
    originalImagePath: '/assets/aistudio/Create_manufacturing_factory_icons_357b9838_2K_a05eca8a.jpg',
    gridCols: 9,
    categories: [
      'All',
      'Machining & Forming',
      'Automation & Robotics',
      'Metrology & QC',
      'Material Handling',
      'Facility & Safety',
    ],
    icons: MANUFACTURING_ICONS,
  },
  fulfillment: {
    id: 'fulfillment',
    label: 'Fulfillment (40)',
    title: '40 Perfected Order Fulfillment & Packaging SVG Icons',
    description:
      'All 40 Order Fulfillment & Packaging icons (01–40) redrawn in the unified 64×64 vector duotone style. Heavy outer tile frames & alternating backgrounds removed, garbled []ECEKPT tablet text and raster INVOICE/RMA/CREDIT/%/RESERVED/000 text converted to pure geometric vectors, stray red laser & tan tints normalized, and QR matrix & bubble grids perfected.',
    originalImagePath: '/assets/aistudio/Create_fulfillment_vector_icons___6a265e75_2K_4b53e24c.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Storefront & Checkout',
      'Packing & Labeling',
      'Warehouse & Sorting',
      'Delivery & Tracking',
      'Returns & Claims',
    ],
    icons: FULFILLMENT_ICONS,
  },
  accessibility: {
    id: 'accessibility',
    label: 'Accessibility (40)',
    title: '40 Perfected Accessibility & Assistive Tech SVG Icons',
    description:
      'All 40 Accessibility & Assistive Tech icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, font-dependent glyphs (T, A/B, CC, AD) converted to pure geometric vectors, irregular braille dots & crowded communication lines cleaned, and cogwheels constructed via symmetrical trigonometry.',
    originalImagePath: '/assets/aistudio/Accessibility_and_assistive_tech__8c5a8d64_2K_4ca0ff03.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Mobility & Access',
      'Vision & Braille',
      'Hearing & Alert',
      'Speech & Communication',
      'Input & Daily Support',
    ],
    icons: ACCESSIBILITY_ICONS,
  },
  construction: {
    id: 'construction',
    label: 'Construction (40)',
    title: '40 Perfected Construction & Engineering SVG Icons',
    description:
      'All 40 Construction & Engineering icons (01–40) redrawn in the unified 64×64 vector duotone style. Deduplicated repeated sheet rows and eliminated AI gibberish typos (PROTIEN C SAMDIEN, DINEIC SPOOT, LASR MEASSURING, STRUCTURX SYSING, LRAND CRANE), converted text-only BIM cell into an isometric 3D BIM model, and removed CEMENT/SAFETY FIRST/20 raster text.',
    originalImagePath: '/assets/aistudio/Construction_and_engineering_ico__3bbfcc57_2K_0692eb1a.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Design & Planning',
      'Heavy Equipment',
      'Site & Structure',
      'Safety & Inspection',
      'MEP & Systems',
    ],
    icons: CONSTRUCTION_ICONS,
  },
  'mobile-ui': {
    id: 'mobile-ui',
    label: 'Mobile UI (40)',
    title: '40 Perfected Mobile App & UI Component SVG Icons',
    description:
      'All 40 Mobile App & UI Component icons redrawn in the unified 64×64 vector duotone style. Grid lines and row/col headers removed, MM/DD and ID/***** font text converted to pure geometric vectors, and 10-lobe rosette seals, 36° spinner dots & cogwheels constructed trigonometrically.',
    originalImagePath: '/assets/aistudio/Create_mobile_app_icons_grid_5cb26e20_2K_a0580d52.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Navigation & Layout',
      'Controls & Forms',
      'Actions & Files',
      'Status & Feedback',
      'Account & System',
    ],
    icons: MOBILE_UI_ICONS,
  },
  'digital-marketing': {
    id: 'digital-marketing',
    label: 'Marketing (40)',
    title: '40 Perfected Digital Marketing & Growth SVG Icons',
    description:
      'All 40 Digital Marketing & SEO icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes and cell numbers removed, SEO/CTA/CTR/KPI/A-B/search/1-2-3 raster text converted to pure geometric vectors, messy calendar squiggle cleaned, and gears & reticle targets symmetrized.',
    originalImagePath: '/assets/aistudio/Digital_marketing_icons_grid_4e1d2dc1_2K_cfd993c0.jpg',
    gridCols: 8,
    categories: [
      'All',
      'SEO & Content',
      'Ads & Campaigns',
      'Social & Email',
      'Analytics & CRO',
      'Strategy & Audience',
    ],
    icons: DIGITAL_MARKETING_ICONS,
  },
  'data-center': {
    id: 'data-center',
    label: 'Data Center (40)',
    title: '40 Perfected Data Center & Infrastructure SVG Icons',
    description:
      'All 40 Data Center & Server Infrastructure icons redrawn in the unified 64×64 vector duotone style. Stray green/amber status tints normalized, broken 38°C/38°° and V.V/63/patch-panel text converted to pure geometric vectors, and fan blades, gears & isometric virtualization cubes symmetrized.',
    originalImagePath: '/assets/aistudio/Data_center_icons_grid_52d1438d_2K_7602007c.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Servers & Hardware',
      'Networking & Cabling',
      'Power & Cooling',
      'Security & Access',
      'Monitoring & Ops',
    ],
    icons: DATA_CENTER_ICONS,
  },
  blockchain: {
    id: 'blockchain',
    label: 'Blockchain & Web3 (50)',
    title: '50 Perfected Blockchain & Web3 SVG Icons',
    description:
      'All 50 Blockchain & Web3 icons redrawn in the unified 64×64 vector duotone style. Soft circle backdrops removed, 8 duplicate labels disambiguated, FUE and BLOCKCHAIN VOTICS typos fixed, stray CYBER/LEDGER/binary/NFT raster text converted to pure vectors, and isometric cube & mesh geometry refined.',
    originalImagePath: '/assets/aistudio/Blockchain_Web3_icon_grid_creation_9406cff7_2K_fff6cea6.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Networks & Nodes',
      'Wallets & Tokens',
      'DeFi & NFTs',
      'Security & Keys',
      'Governance & Analytics',
    ],
    icons: BLOCKCHAIN_ICONS,
  },
  logistics: {
    id: 'logistics',
    label: 'Logistics (40)',
    title: '40 Perfected Logistics & Supply Chain SVG Icons',
    description:
      'All 40 Logistics & Supply Chain icons redrawn in the unified 64×64 vector duotone style. Stray red scan laser color normalized, raster document/GPS labels replaced with pure geometric paths, and container/rack/network symmetries refined.',
    originalImagePath: '/assets/aistudio/Create_logistics_icon_grid_2805b5b9_2K_3d9aac21.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Freight & Fleet',
      'Warehousing & Inventory',
      'Tracking & Routes',
      'Docs & Customs',
      'Analytics & Automation',
    ],
    icons: LOGISTICS_ICONS,
  },
  'smart-home': {
    id: 'smart-home',
    label: 'Smart Home (40)',
    title: '40 Perfected Smart Home & IoT Automation SVG Icons',
    description:
      'All 40 Smart Home & IoT Automation icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes and cell index tags (01–40) removed, raster glyphs (72°, %) converted to pure vectors, and sensor waves & appliance geometry symmetrized.',
    originalImagePath: '/assets/aistudio/Smart_home_icons_grid_design_d5fd6d5d_2K_b9b09ce5.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Climate & Sensors',
      'Lighting & Switches',
      'Security & Access',
      'Appliances & Hubs',
      'Energy & Automation',
    ],
    icons: SMART_HOME_ICONS,
  },
  'ev-charging': {
    id: 'ev-charging',
    label: 'EV & Charging (50)',
    title: '50 Perfected Electric Vehicles & Charging Systems SVG Icons',
    description:
      'All 50 Electric Vehicle & Charging System icons redrawn in the unified 64×64 vector duotone style. Outer tile boxes removed, garbled text (cI0VVeI0, @ swirl, Stats/Timer/3:50/kWh) fixed, 10 duplicate labels disambiguated, and raster glyphs (P, 9%, A, V, RFID, AC/DC, EV, kWh) converted to pure vectors.',
    originalImagePath: '/assets/aistudio/Electric_vehicle_icons_grid_a0c7e651_2K_fa53623b.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Chargers & Connectors',
      'Batteries & BMS',
      'Monitoring & Gauges',
      'V2G & Grids',
      'Apps, Auth & Fleet',
    ],
    icons: EV_ICONS,
  },
  'renewable-energy': {
    id: 'renewable-energy',
    label: 'Energy (40)',
    title: '40 Perfected Renewable Energy & Clean Tech SVG Icons',
    description:
      'All 40 Renewable Energy & Smart Grid icons redrawn in the unified 64×64 vector duotone style. Font-dependent glyphs (~/=, A+++, AC/DC, +/-), 8-house grid spacing, turbine symmetry, and multi-panel arrays have been refined.',
    originalImagePath: '/assets/aistudio/Renewable_energy_icons_grid_crea__65f7a7b8_2K_806fd789.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Solar & Wind',
      'Storage & Grids',
      'Generation & Hydro',
      'Monitoring & AI',
      'Efficiency & Maintenance',
    ],
    icons: ENERGY_ICONS,
  },
  healthcare: {
    id: 'healthcare',
    label: 'Healthcare (54)',
    title: '54 Perfected Healthcare & Hospital Management SVG Icons',
    description:
      'All 54 Healthcare & Medical icons redrawn in the unified 64×64 vector duotone style. Misspellings (HEALTH ADVENTORY, MEDICINE INVENON), mismatched labels (PATIENT BED, HEALTHCARE TRANSPORT), 9 duplicate names, and raster glyphs (H, Rx, ER, INVOICE, RECEPTION) have been resolved.',
    originalImagePath: '/assets/aistudio/Healthcare_hospital_management_i__48e13bf2_2K_5c3c9cea.jpg',
    gridCols: 9,
    categories: [
      'All',
      'Patient Care & Wards',
      'Diagnostics & Lab',
      'Pharmacy & Rx',
      'Emergency & Equipment',
      'Admin & Digital Health',
    ],
    icons: HEALTHCARE_ICONS,
  },
  hr: {
    id: 'hr',
    label: 'HR & Hiring (50)',
    title: '50 Perfected Human Resources & Recruitment SVG Icons',
    description:
      'All 50 Human Resources & Recruitment icons redrawn in the unified 64×64 vector duotone style. Duplicated grid coordinates (A1–H1), bordered table frames, misspelled label (WORK ANALYTION), 9 duplicate names, and raster glyphs (OFF, KPIs, APPLY, $) have been resolved.',
    originalImagePath: '/assets/aistudio/Creating_human_resources_icons_grid_63bc1cb7_2K_b39851a2.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Recruitment & Hiring',
      'People & Org',
      'Attendance & Leave',
      'Performance & Growth',
      'Payroll & Policy',
    ],
    icons: HR_ICONS,
  },
  'project-management': {
    id: 'project-management',
    label: 'Project Mgmt (40)',
    title: '40 Perfected Project Management & Agile SVG Icons',
    description:
      'All 40 Project Management icons redrawn in the unified 64×64 vector duotone style. Outer rounded-square borders removed, raster "APPROVED" banner replaced with vector seal lines, and star/chart/flow geometries aligned.',
    originalImagePath: '/assets/aistudio/Project_management_icons_grid_96be82ab_2K_57682176.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Tasks & Workflows',
      'Timelines & Sprints',
      'Team & Comms',
      'Docs & Approvals',
      'Analytics & Goals',
    ],
    icons: PM_ICONS,
  },
  ecommerce: {
    id: 'ecommerce',
    label: 'E-commerce (60)',
    title: '60 Perfected E-commerce & Online Shopping SVG Icons',
    description:
      'All 60 E-commerce & Retail icons redrawn in the unified 64×64 vector duotone style. Mixed square/circle frames, garbled labels (REFUND LAKBER, PRODUCT PACKESSING, SHOPPING ACCERT, PRODUCT UBG), and 15+ duplicate labels have been resolved.',
    originalImagePath: '/assets/aistudio/Ecommerce_and_online_shopping_icons_04f0989c_2K_5ac64847.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Catalog & Discovery',
      'Cart & Checkout',
      'Shipping & Delivery',
      'Orders & Returns',
      'Customer & Analytics',
    ],
    icons: ECOMMERCE_ICONS,
  },
  fintech: {
    id: 'fintech',
    label: 'Fintech (50)',
    title: '50 Perfected Fintech & Digital Banking SVG Icons',
    description:
      'All 50 Fintech & Banking icons redrawn in the unified 64×64 vector duotone style. Mixed circle/square frames, garbled text (Savings/ßelllec, Crypt Wallet), 8 duplicate labels, and blurry QR/currency glyphs have been fixed.',
    originalImagePath: '/assets/aistudio/Fintech_digital_banking_icon_grid_bbe05ff3_2K_7fb5801c.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Banking & Accounts',
      'Payments & Cards',
      'Crypto & Web3',
      'Wealth & Analytics',
      'Security & Compliance',
    ],
    icons: FINTECH_ICONS,
  },
  saas: {
    id: 'saas',
    label: 'SaaS & Cloud (40)',
    title: '40 Perfected SaaS Platform & Cloud Management SVG Icons',
    description:
      'All 40 SaaS & Cloud icons redrawn in the unified 64×64 vector duotone style. Heavy rounded tile boxes, missing Row 4 indices (31–40), font-dependent glyphs ({ }, </>, OK, API, $), and uneven cloud/gear symmetries have been resolved.',
    originalImagePath: '/assets/aistudio/SaaS_and_cloud_management_icons_56c15e4d_2K_d48dd86e.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Cloud & Infra',
      'Architecture & API',
      'Security & Access',
      'Operations & Billing',
      'Data & Analytics',
    ],
    icons: SAAS_ICONS,
  },
  cyber: {
    id: 'cyber',
    label: 'Cybersecurity (40)',
    title: '40 Perfected Cybersecurity & InfoSec SVG Icons',
    description:
      'All 40 cybersecurity icons redrawn on a unified 64×64 vector grid. Sheet index overlaps, blurry digital digits (20070, 2FA, Login), and uneven circuit/shield symmetries have been fixed.',
    originalImagePath: '/assets/aistudio/Cybersecurity_icons_grid_creation_2669fe06_2K__1__ecb431a5.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Identity & Access',
      'Network Defense',
      'Threat Detection',
      'Device & Endpoint',
      'Governance & Audit',
      'Monitoring & Alerts',
    ],
    icons: CYBER_ICONS,
  },
  analytics: {
    id: 'analytics',
    label: 'Data & Analytics (40)',
    title: '40 Perfected Data Analytics & BI SVG Icons',
    description:
      'All 40 data analytics icons redrawn on a unified 64×64 vector grid. Inconsistent outer framing circles, blurry digital digits (0:00), scattered binary specks, and misaligned chart segments have been fixed.',
    originalImagePath: '/assets/aistudio/Data_analytics_icons_grid_666b0d4c_2K_0259ca60.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Charts & Reports',
      'Analysis & Insights',
      'Data Pipelines',
      'Architecture & Storage',
      'Monitoring & Alerts',
    ],
    icons: ANALYTICS_ICONS,
  },
  developer: {
    id: 'developer',
    label: 'Developer Kit (60)',
    title: '60 Perfected Developer & Software Engineering SVG Icons',
    description:
      'All 60 software engineering icons redrawn on a unified 64×64 vector grid. Garbled labels (PRQULKMEXT, CODE REVLEW, CODE BBUG, CODE RRENTION, COMMAND SOOBY, CODE BELLSBENING, CBOCESSISTIEN, CODE IIDE), duplicate names, and malformed graphics have been resolved.',
    originalImagePath: '/assets/aistudio/Developer_icons_grid_design_1131033d_2K_44b1d426.jpg',
    gridCols: 10,
    categories: [
      'All',
      'Code & Editors',
      'CLI & Tools',
      'Git & Workflow',
      'Testing & Debug',
      'Architecture & Data',
      'DevOps & Cloud',
    ],
    icons: DEVELOPER_ICONS,
  },
  'ai-ml': {
    id: 'ai-ml',
    label: 'AI & ML Kit (40)',
    title: '40 Perfected AI & Machine Learning SVG Icons',
    description:
      'All 40 AI & ML icons redrawn on a unified 64×64 vector grid with normalized backgrounds, fixed labels (RATRIX, NLP glyph, synthetic binary walls), and exact geometric symmetry.',
    originalImagePath: '/assets/aistudio/AI_and_machine_learning_icons_77a5f304_2K_d81a09e7.jpg',
    gridCols: 8,
    categories: [
      'All',
      'Core AI & Neural',
      'Data & Analytics',
      'Vision & Language',
      'Systems & Ops',
    ],
    icons: AI_ML_ICONS,
  },
};

export function resolvePrimitiveStyle(
  primitive: SvgPrimitive,
  options: IconRenderOptions,
  headerGradId = 'hdr-grad'
): { fill: string; stroke: string; strokeWidth?: number } {
  const role = primitive.role ?? 'stroke';
  const stroke = primitive.noStroke ? 'none' : options.strokeColor;

  switch (role) {
    case 'accent':
      return {
        fill: options.duotone ? options.accentColor : 'none',
        stroke,
      };
    case 'accentFill':
      return {
        fill: options.duotone ? options.accentColor : 'none',
        stroke: 'none',
      };
    case 'surface':
      return {
        fill: options.surfaceColor,
        stroke,
      };
    case 'solid':
      return {
        fill: options.strokeColor,
        stroke: 'none',
      };
    case 'headerWash':
      return {
        fill: options.duotone ? `url(#${headerGradId})` : 'none',
        stroke,
      };
    case 'mutedSurface':
      return {
        fill: options.duotone ? '#e5e7eb' : 'none',
        stroke,
      };
    case 'mutedStroke':
      return {
        fill: 'none',
        stroke: options.duotone ? '#9ca3af' : stroke,
      };
    case 'blueAccent':
      return {
        fill: options.duotone ? '#dbeafe' : 'none',
        stroke: options.duotone ? '#2563eb' : stroke,
      };
    case 'blueStroke':
      return {
        fill: 'none',
        stroke: options.duotone ? '#2563eb' : stroke,
      };
    case 'blueSolid':
      return {
        fill: options.duotone ? '#2563eb' : options.strokeColor,
        stroke: 'none',
      };
    case 'inverseStroke':
      return {
        fill: 'none',
        stroke: options.surfaceColor,
      };
    case 'inverseSolid':
      return {
        fill: options.surfaceColor,
        stroke: 'none',
      };
    case 'stroke':
    default:
      return {
        fill: 'none',
        stroke,
      };
  }
}

function escapeXmlAttr(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializePrimitive(
  primitive: SvgPrimitive,
  options: IconRenderOptions,
  indent = '  ',
  headerGradId = 'hdr-grad'
): string {
  const { fill, stroke } = resolvePrimitiveStyle(primitive, options, headerGradId);
  const attrs: Record<string, string | number> = { ...primitive.attrs };

  attrs.fill = fill;
  if (stroke !== 'none') {
    attrs.stroke = stroke;
  }

  const attrString = Object.entries(attrs)
    .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
    .join(' ');

  if (primitive.tag === 'text') {
    return `${indent}<text ${attrString}>${escapeXmlAttr(primitive.textContent ?? '')}</text>`;
  }

  return `${indent}<${primitive.tag} ${attrString} />`;
}

function renderHeaderGradientXml(gradId: string, surfaceColor: string, indent = '  '): string {
  return [
    `${indent}<defs>`,
    `${indent}  <linearGradient id="${escapeXmlAttr(gradId)}" x1="0" y1="0" x2="0" y2="1">`,
    `${indent}    <stop offset="0%" stop-color="#c7d7fe" />`,
    `${indent}    <stop offset="52%" stop-color="#eef3ff" />`,
    `${indent}    <stop offset="100%" stop-color="${escapeXmlAttr(surfaceColor)}" />`,
    `${indent}  </linearGradient>`,
    `${indent}</defs>`,
  ].join('\n');
}

export function renderIconToSvgString(
  icon: IconDefinition,
  options: IconRenderOptions,
  size = 64
): string {
  const gradId = `hdr-${icon.id}`;
  const usesHeaderWash = options.duotone && icon.primitives.some((p) => p.role === 'headerWash');
  const defs = usesHeaderWash ? renderHeaderGradientXml(gradId, options.surfaceColor, '  ') : null;
  const lines = icon.primitives.map((p) => serializePrimitive(p, options, '  ', gradId)).join('\n');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke-width="${options.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    `  <title>${escapeXmlAttr(icon.name)}</title>`,
    ...(defs ? [defs] : []),
    lines,
    '</svg>',
  ].join('\n');
}

function toPascalCase(slug: string): string {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export function renderIconToReactTsx(icon: IconDefinition, options: IconRenderOptions): string {
  const componentName = `${toPascalCase(icon.id)}Icon`;
  const gradId = `hdr-${icon.id}`;
  const usesHeaderWash = options.duotone && icon.primitives.some((p) => p.role === 'headerWash');

  const lines = icon.primitives
    .map((p) => {
      const { fill, stroke } = resolvePrimitiveStyle(p, options, gradId);
      const attrs: Record<string, string | number> = { ...p.attrs };
      attrs.fill = fill;
      if (stroke !== 'none') {
        attrs.stroke = stroke;
      }
      const jsxAttrString = Object.entries(attrs)
        .map(([k, v]) => {
          const camelKey = k === 'stroke-dasharray' ? 'strokeDasharray' : k;
          return typeof v === 'number' ? `${camelKey}={${v}}` : `${camelKey}="${escapeXmlAttr(v)}"`;
        })
        .join(' ');
      return `      <${p.tag} ${jsxAttrString} />`;
    })
    .join('\n');

  const defsLines = usesHeaderWash
    ? [
        `      <defs>`,
        `        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">`,
        `          <stop offset="0%" stopColor="#c7d7fe" />`,
        `          <stop offset="52%" stopColor="#eef3ff" />`,
        `          <stop offset="100%" stopColor="${escapeXmlAttr(options.surfaceColor)}" />`,
        `        </linearGradient>`,
        `      </defs>`,
      ]
    : [];

  return [
    `import type { SVGProps } from 'react';`,
    ``,
    `export function ${componentName}(props: SVGProps<SVGSVGElement>) {`,
    `  return (`,
    `    <svg`,
    `      xmlns="http://www.w3.org/2000/svg"`,
    `      viewBox="0 0 64 64"`,
    `      width={64}`,
    `      height={64}`,
    `      fill="none"`,
    `      strokeWidth={${options.strokeWidth}}`,
    `      strokeLinecap="round"`,
    `      strokeLinejoin="round"`,
    `      {...props}`,
    `    >`,
    ...defsLines,
    lines,
    `    </svg>`,
    `  );`,
    `}`,
  ].join('\n');
}

export function renderSpriteSheetSvg(icons: IconDefinition[], options: IconRenderOptions): string {
  const symbols = icons
    .map((icon) => {
      const gradId = `hdr-${icon.id}`;
      const usesHeaderWash = options.duotone && icon.primitives.some((p) => p.role === 'headerWash');
      const defs = usesHeaderWash
        ? renderHeaderGradientXml(gradId, options.surfaceColor, '    ')
        : null;
      const inner = icon.primitives
        .map((p) => serializePrimitive(p, options, '    ', gradId))
        .join('\n');
      return [
        `  <symbol id="icon-${icon.id}" viewBox="0 0 64 64" fill="none" stroke-width="${options.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
        ...(defs ? [defs] : []),
        inner,
        `  </symbol>`,
      ].join('\n');
    })
    .join('\n');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">`,
    symbols,
    `</svg>`,
  ].join('\n');
}
