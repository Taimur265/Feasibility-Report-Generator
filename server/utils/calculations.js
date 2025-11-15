/**
 * Financial Calculations and Feasibility Analysis Utilities
 */

/**
 * Calculate comprehensive financial metrics
 */
function calculateFinancials(financialData) {
  if (!financialData) {
    return {
      roi: 0,
      paybackPeriod: 0,
      npv: 0,
      irr: 0,
      breakEvenPoint: 0
    };
  }

  const {
    initialInvestment = 0,
    monthlyRevenue = 0,
    fixedCosts = 0,
    variableCosts = 0,
    profitMargin = 0,
    projectedYears = 5,
    equipmentCosts = 0,
    operatingCosts = 0
  } = financialData;

  // Calculate monthly profit
  const monthlyProfit = monthlyRevenue * (profitMargin / 100);
  const monthlyNetProfit = monthlyRevenue - fixedCosts - variableCosts;
  const annualProfit = monthlyNetProfit * 12;

  // ROI Calculation
  const totalInvestment = initialInvestment + equipmentCosts;
  const roi = totalInvestment > 0 ? (annualProfit / totalInvestment) * 100 : 0;

  // Payback Period (in months)
  const paybackPeriod = monthlyNetProfit > 0 ? totalInvestment / monthlyNetProfit : 0;

  // NPV Calculation (using 10% discount rate)
  const discountRate = 0.10;
  let npv = -totalInvestment;
  for (let year = 1; year <= projectedYears; year++) {
    npv += annualProfit / Math.pow(1 + discountRate, year);
  }

  // IRR Calculation (simplified approximation)
  const irr = calculateIRR(totalInvestment, annualProfit, projectedYears);

  // Break-Even Point (in units)
  const averageSellingPrice = monthlyRevenue > 0 ? monthlyRevenue / 100 : 0; // Assuming 100 units base
  const averageVariableCost = variableCosts > 0 ? variableCosts / 100 : 0;
  const contributionMargin = averageSellingPrice - averageVariableCost;
  const breakEvenPoint = contributionMargin > 0 ? fixedCosts / contributionMargin : 0;

  return {
    roi: parseFloat(roi.toFixed(2)),
    paybackPeriod: parseFloat(paybackPeriod.toFixed(2)),
    npv: parseFloat(npv.toFixed(2)),
    irr: parseFloat(irr.toFixed(2)),
    breakEvenPoint: Math.ceil(breakEvenPoint),
    monthlyProfit: parseFloat(monthlyNetProfit.toFixed(2)),
    annualProfit: parseFloat(annualProfit.toFixed(2))
  };
}

/**
 * Calculate Internal Rate of Return (simplified)
 */
function calculateIRR(investment, annualCashFlow, years) {
  let irr = 0.1; // Start with 10% guess
  const maxIterations = 100;
  const tolerance = 0.0001;

  for (let i = 0; i < maxIterations; i++) {
    let npv = -investment;
    let derivative = 0;

    for (let year = 1; year <= years; year++) {
      const factor = Math.pow(1 + irr, year);
      npv += annualCashFlow / factor;
      derivative -= year * annualCashFlow / (factor * (1 + irr));
    }

    if (Math.abs(npv) < tolerance) {
      break;
    }

    irr = irr - npv / derivative;
  }

  return irr * 100; // Return as percentage
}

/**
 * Calculate overall feasibility score (0-100)
 */
function calculateFeasibilityScore(reportData, calculations) {
  let score = 0;
  let totalWeight = 0;

  // Financial Feasibility (35% weight)
  const financialScore = calculateFinancialScore(reportData.financialData, calculations);
  score += financialScore * 0.35;
  totalWeight += 35;

  // Market Feasibility (25% weight)
  const marketScore = calculateMarketScore(reportData.marketAnalysis);
  score += marketScore * 0.25;
  totalWeight += 25;

  // Technical Feasibility (20% weight)
  const technicalScore = calculateTechnicalScore(reportData.technicalFeasibility);
  score += technicalScore * 0.20;
  totalWeight += 20;

  // Organizational Feasibility (10% weight)
  const organizationalScore = calculateOrganizationalScore(reportData.organizational);
  score += organizationalScore * 0.10;
  totalWeight += 10;

  // Legal & Risk Feasibility (10% weight)
  const legalScore = calculateLegalAndRiskScore(reportData.legal, reportData.risks);
  score += legalScore * 0.10;
  totalWeight += 10;

  return Math.round(score);
}

/**
 * Calculate Financial Feasibility Score (0-100)
 */
function calculateFinancialScore(financialData, calculations) {
  if (!financialData || !calculations) return 0;

  let score = 0;

  // ROI Score (30 points)
  if (calculations.roi >= 50) score += 30;
  else if (calculations.roi >= 30) score += 25;
  else if (calculations.roi >= 20) score += 20;
  else if (calculations.roi >= 10) score += 15;
  else if (calculations.roi >= 5) score += 10;

  // Payback Period Score (25 points)
  if (calculations.paybackPeriod <= 12) score += 25;
  else if (calculations.paybackPeriod <= 24) score += 20;
  else if (calculations.paybackPeriod <= 36) score += 15;
  else if (calculations.paybackPeriod <= 48) score += 10;
  else if (calculations.paybackPeriod <= 60) score += 5;

  // NPV Score (25 points)
  if (calculations.npv >= 100000) score += 25;
  else if (calculations.npv >= 50000) score += 20;
  else if (calculations.npv >= 10000) score += 15;
  else if (calculations.npv >= 0) score += 10;

  // Profit Margin Score (20 points)
  const profitMargin = financialData.profitMargin || 0;
  if (profitMargin >= 30) score += 20;
  else if (profitMargin >= 20) score += 15;
  else if (profitMargin >= 10) score += 10;
  else if (profitMargin >= 5) score += 5;

  return score;
}

/**
 * Calculate Market Feasibility Score (0-100)
 */
function calculateMarketScore(marketAnalysis) {
  if (!marketAnalysis) return 50;

  let score = 0;

  // Market Size (25 points)
  if (marketAnalysis.marketSize >= 10000000) score += 25;
  else if (marketAnalysis.marketSize >= 5000000) score += 20;
  else if (marketAnalysis.marketSize >= 1000000) score += 15;
  else if (marketAnalysis.marketSize >= 500000) score += 10;
  else if (marketAnalysis.marketSize > 0) score += 5;

  // Market Growth Rate (25 points)
  if (marketAnalysis.marketGrowthRate >= 20) score += 25;
  else if (marketAnalysis.marketGrowthRate >= 10) score += 20;
  else if (marketAnalysis.marketGrowthRate >= 5) score += 15;
  else if (marketAnalysis.marketGrowthRate >= 0) score += 10;

  // Competitive Advantage (25 points)
  if (marketAnalysis.competitiveAdvantage?.length > 100) score += 25;
  else if (marketAnalysis.competitiveAdvantage?.length > 50) score += 15;
  else if (marketAnalysis.competitiveAdvantage) score += 10;

  // Target Market Definition (25 points)
  if (marketAnalysis.targetMarket?.length > 100) score += 25;
  else if (marketAnalysis.targetMarket?.length > 50) score += 15;
  else if (marketAnalysis.targetMarket) score += 10;

  return score;
}

/**
 * Calculate Technical Feasibility Score (0-100)
 */
function calculateTechnicalScore(technicalFeasibility) {
  if (!technicalFeasibility) return 50;

  let score = 0;

  // Technology Requirements Defined (30 points)
  if (technicalFeasibility.technologyRequired?.length > 100) score += 30;
  else if (technicalFeasibility.technologyRequired?.length > 50) score += 20;
  else if (technicalFeasibility.technologyRequired) score += 10;

  // Infrastructure Planning (25 points)
  if (technicalFeasibility.infrastructure?.length > 100) score += 25;
  else if (technicalFeasibility.infrastructure?.length > 50) score += 15;
  else if (technicalFeasibility.infrastructure) score += 10;

  // Production Capacity (25 points)
  if (technicalFeasibility.productionCapacity > 10000) score += 25;
  else if (technicalFeasibility.productionCapacity > 5000) score += 20;
  else if (technicalFeasibility.productionCapacity > 1000) score += 15;
  else if (technicalFeasibility.productionCapacity > 0) score += 10;

  // Technical Expertise (20 points)
  if (technicalFeasibility.technicalExpertise?.length > 100) score += 20;
  else if (technicalFeasibility.technicalExpertise?.length > 50) score += 12;
  else if (technicalFeasibility.technicalExpertise) score += 8;

  return score;
}

/**
 * Calculate Organizational Feasibility Score (0-100)
 */
function calculateOrganizationalScore(organizational) {
  if (!organizational) return 50;

  let score = 0;

  // Management Team (40 points)
  if (organizational.managementTeam?.length > 150) score += 40;
  else if (organizational.managementTeam?.length > 75) score += 30;
  else if (organizational.managementTeam) score += 20;

  // Organizational Structure (30 points)
  if (organizational.organizationalStructure?.length > 100) score += 30;
  else if (organizational.organizationalStructure?.length > 50) score += 20;
  else if (organizational.organizationalStructure) score += 10;

  // Key Personnel (30 points)
  if (organizational.keyPersonnel?.length > 100) score += 30;
  else if (organizational.keyPersonnel?.length > 50) score += 20;
  else if (organizational.keyPersonnel) score += 10;

  return score;
}

/**
 * Calculate Legal and Risk Feasibility Score (0-100)
 */
function calculateLegalAndRiskScore(legal, risks) {
  let score = 50; // Base score

  // Legal Compliance (50 points)
  if (legal) {
    if (legal.businessStructure) score += 10;
    if (legal.licenses?.length > 50) score += 15;
    else if (legal.licenses) score += 8;
    if (legal.regulations?.length > 50) score += 15;
    else if (legal.regulations) score += 8;
    if (legal.compliance?.length > 50) score += 10;
    else if (legal.compliance) score += 5;
  }

  // Risk Mitigation (50 points)
  if (risks) {
    const hasRiskAnalysis = risks.marketRisks || risks.financialRisks || risks.operationalRisks;
    if (hasRiskAnalysis) score += 15;
    if (risks.mitigationStrategies?.length > 100) score += 35;
    else if (risks.mitigationStrategies?.length > 50) score += 25;
    else if (risks.mitigationStrategies) score += 15;
  }

  return Math.min(score, 100);
}

/**
 * Generate comprehensive analysis text
 */
function generateReportAnalysis(reportData, calculations, feasibilityScore) {
  const { businessName, financialData } = reportData;

  // Executive Summary
  const executiveSummary = `This feasibility study evaluates the viability of ${businessName}. ` +
    `The analysis encompasses market potential, technical requirements, financial projections, ` +
    `organizational capacity, legal compliance, and risk assessment. ` +
    `Based on comprehensive evaluation across all feasibility dimensions, the project has achieved ` +
    `an overall feasibility score of ${feasibilityScore}/100, indicating ` +
    `${feasibilityScore >= 70 ? 'strong viability' : feasibilityScore >= 50 ? 'moderate viability with areas for improvement' : 'significant challenges that need to be addressed'}.`;

  // Financial Analysis
  const financialAnalysis = `Financial projections indicate ${calculations.roi >= 20 ? 'favorable' : calculations.roi >= 10 ? 'acceptable' : 'concerning'} ` +
    `returns with an ROI of ${calculations.roi}% and a payback period of ${calculations.paybackPeriod} months. ` +
    `The Net Present Value (NPV) of $${calculations.npv?.toLocaleString()} ${calculations.npv > 0 ? 'demonstrates positive value creation' : 'suggests the need for financial restructuring'}. ` +
    `Break-even analysis shows the business needs to sell ${calculations.breakEvenPoint} units to cover all costs.`;

  // Conclusion
  const conclusion = feasibilityScore >= 70 ?
    `Based on the comprehensive feasibility analysis, ${businessName} demonstrates strong potential for success. ` +
    `The financial metrics are favorable, market conditions are supportive, and the organizational capacity appears adequate. ` +
    `It is recommended to proceed with the implementation while maintaining close monitoring of key performance indicators.` :
    feasibilityScore >= 50 ?
    `The feasibility study reveals that ${businessName} has moderate potential but requires strategic improvements in key areas. ` +
    `While some aspects show promise, attention should be paid to strengthening financial projections, competitive positioning, ` +
    `and operational capabilities before full-scale implementation.` :
    `The current feasibility analysis indicates significant challenges for ${businessName}. ` +
    `It is recommended to revisit the business model, strengthen financial planning, enhance competitive advantages, ` +
    `and address identified risks before proceeding with implementation.`;

  return {
    executiveSummary,
    financialAnalysis,
    conclusion
  };
}

module.exports = {
  calculateFinancials,
  calculateFeasibilityScore,
  generateReportAnalysis
};
