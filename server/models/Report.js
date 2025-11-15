const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true
  },
  businessName: {
    type: String,
    required: true
  },
  // Business Information
  businessInfo: {
    industry: String,
    businessType: String,
    location: String,
    foundingDate: String,
    ownerName: String,
    contactEmail: String,
    contactPhone: String,
    description: String,
    mission: String,
    vision: String
  },

  // Market Analysis
  marketAnalysis: {
    targetMarket: String,
    marketSize: Number,
    marketGrowthRate: Number,
    competitors: [String],
    competitiveAdvantage: String,
    marketTrends: String,
    customerSegments: String,
    pricingStrategy: String
  },

  // Technical Feasibility
  technicalFeasibility: {
    technologyRequired: String,
    technicalExpertise: String,
    infrastructure: String,
    productionCapacity: Number,
    qualityStandards: String,
    equipmentNeeded: String
  },

  // Financial Feasibility
  financialData: {
    initialInvestment: Number,
    equipmentCosts: Number,
    operatingCosts: Number,
    monthlyRevenue: Number,
    profitMargin: Number,
    projectedYears: Number,
    fundingSources: String,
    revenueStreams: [String],
    fixedCosts: Number,
    variableCosts: Number,
    breakEvenUnits: Number
  },

  // Organizational Feasibility
  organizational: {
    managementTeam: String,
    organizationalStructure: String,
    keyPersonnel: String,
    humanResources: String,
    trainingNeeds: String
  },

  // Legal & Regulatory
  legal: {
    businessStructure: String,
    licenses: String,
    permits: String,
    regulations: String,
    intellectualProperty: String,
    compliance: String
  },

  // Risk Analysis
  risks: {
    marketRisks: String,
    financialRisks: String,
    operationalRisks: String,
    competitiveRisks: String,
    mitigationStrategies: String
  },

  // Generated Report Data
  calculations: {
    roi: Number,
    paybackPeriod: Number,
    npv: Number,
    irr: Number,
    breakEvenPoint: Number,
    feasibilityScore: Number
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Report', ReportSchema);
