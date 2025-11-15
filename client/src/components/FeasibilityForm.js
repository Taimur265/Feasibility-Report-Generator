import React, { useState } from 'react';
import axios from 'axios';
import './FeasibilityForm.css';

const FeasibilityForm = ({ onReportGenerated }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    businessName: '',
    businessInfo: {
      industry: '',
      businessType: '',
      location: '',
      foundingDate: '',
      ownerName: '',
      contactEmail: '',
      contactPhone: '',
      description: '',
      mission: '',
      vision: ''
    },
    marketAnalysis: {
      targetMarket: '',
      marketSize: '',
      marketGrowthRate: '',
      competitors: '',
      competitiveAdvantage: '',
      marketTrends: '',
      customerSegments: '',
      pricingStrategy: ''
    },
    technicalFeasibility: {
      technologyRequired: '',
      technicalExpertise: '',
      infrastructure: '',
      productionCapacity: '',
      qualityStandards: '',
      equipmentNeeded: ''
    },
    financialData: {
      initialInvestment: '',
      equipmentCosts: '',
      operatingCosts: '',
      monthlyRevenue: '',
      profitMargin: '',
      projectedYears: 5,
      fundingSources: '',
      revenueStreams: '',
      fixedCosts: '',
      variableCosts: ''
    },
    organizational: {
      managementTeam: '',
      organizationalStructure: '',
      keyPersonnel: '',
      humanResources: '',
      trainingNeeds: ''
    },
    legal: {
      businessStructure: '',
      licenses: '',
      permits: '',
      regulations: '',
      intellectualProperty: '',
      compliance: ''
    },
    risks: {
      marketRisks: '',
      financialRisks: '',
      operationalRisks: '',
      competitiveRisks: '',
      mitigationStrategies: ''
    }
  });

  const handleChange = (section, field, value) => {
    if (section === 'businessName') {
      setFormData({ ...formData, businessName: value });
    } else {
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [field]: value
        }
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/reports/generate', formData);

      if (response.data.success) {
        onReportGenerated(response.data.report);
      } else {
        setError('Failed to generate report. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred while generating the report.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo(0, 0);
  };

  const renderProgressBar = () => {
    const progress = (currentStep / 7) * 100;
    return (
      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="progress-text">Step {currentStep} of 7</p>
      </div>
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return renderBusinessInfo();
      case 2:
        return renderMarketAnalysis();
      case 3:
        return renderTechnicalFeasibility();
      case 4:
        return renderFinancialData();
      case 5:
        return renderOrganizational();
      case 6:
        return renderLegal();
      case 7:
        return renderRisks();
      default:
        return renderBusinessInfo();
    }
  };

  const renderBusinessInfo = () => (
    <div className="form-section">
      <h2 className="section-title">📋 Business Information</h2>

      <div className="form-group">
        <label>Business Name *</label>
        <input
          type="text"
          value={formData.businessName}
          onChange={(e) => handleChange('businessName', '', e.target.value)}
          placeholder="Enter your business name"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Industry *</label>
          <input
            type="text"
            value={formData.businessInfo.industry}
            onChange={(e) => handleChange('businessInfo', 'industry', e.target.value)}
            placeholder="e.g., Technology, Retail, Manufacturing"
            required
          />
        </div>

        <div className="form-group">
          <label>Business Type *</label>
          <select
            value={formData.businessInfo.businessType}
            onChange={(e) => handleChange('businessInfo', 'businessType', e.target.value)}
            required
          >
            <option value="">Select Type</option>
            <option value="Product">Product-based</option>
            <option value="Service">Service-based</option>
            <option value="Both">Product & Service</option>
            <option value="E-commerce">E-commerce</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Location *</label>
          <input
            type="text"
            value={formData.businessInfo.location}
            onChange={(e) => handleChange('businessInfo', 'location', e.target.value)}
            placeholder="City, State/Country"
            required
          />
        </div>

        <div className="form-group">
          <label>Owner Name *</label>
          <input
            type="text"
            value={formData.businessInfo.ownerName}
            onChange={(e) => handleChange('businessInfo', 'ownerName', e.target.value)}
            placeholder="Full name"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Contact Email *</label>
          <input
            type="email"
            value={formData.businessInfo.contactEmail}
            onChange={(e) => handleChange('businessInfo', 'contactEmail', e.target.value)}
            placeholder="email@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Phone</label>
          <input
            type="tel"
            value={formData.businessInfo.contactPhone}
            onChange={(e) => handleChange('businessInfo', 'contactPhone', e.target.value)}
            placeholder="+1 234 567 8900"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Business Description *</label>
        <textarea
          value={formData.businessInfo.description}
          onChange={(e) => handleChange('businessInfo', 'description', e.target.value)}
          placeholder="Describe what your business does, products/services offered..."
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label>Mission Statement</label>
        <textarea
          value={formData.businessInfo.mission}
          onChange={(e) => handleChange('businessInfo', 'mission', e.target.value)}
          placeholder="Your business mission..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Vision Statement</label>
        <textarea
          value={formData.businessInfo.vision}
          onChange={(e) => handleChange('businessInfo', 'vision', e.target.value)}
          placeholder="Your business vision..."
          rows="3"
        />
      </div>
    </div>
  );

  const renderMarketAnalysis = () => (
    <div className="form-section">
      <h2 className="section-title">📊 Market Analysis</h2>

      <div className="form-group">
        <label>Target Market *</label>
        <textarea
          value={formData.marketAnalysis.targetMarket}
          onChange={(e) => handleChange('marketAnalysis', 'targetMarket', e.target.value)}
          placeholder="Describe your target customers, demographics, geographic location..."
          rows="4"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Market Size (USD) *</label>
          <input
            type="number"
            value={formData.marketAnalysis.marketSize}
            onChange={(e) => handleChange('marketAnalysis', 'marketSize', parseFloat(e.target.value) || '')}
            placeholder="e.g., 5000000"
            required
          />
        </div>

        <div className="form-group">
          <label>Market Growth Rate (%) *</label>
          <input
            type="number"
            step="0.1"
            value={formData.marketAnalysis.marketGrowthRate}
            onChange={(e) => handleChange('marketAnalysis', 'marketGrowthRate', parseFloat(e.target.value) || '')}
            placeholder="e.g., 8.5"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>Main Competitors</label>
        <input
          type="text"
          value={formData.marketAnalysis.competitors}
          onChange={(e) => handleChange('marketAnalysis', 'competitors', e.target.value)}
          placeholder="List main competitors (comma-separated)"
        />
      </div>

      <div className="form-group">
        <label>Competitive Advantage *</label>
        <textarea
          value={formData.marketAnalysis.competitiveAdvantage}
          onChange={(e) => handleChange('marketAnalysis', 'competitiveAdvantage', e.target.value)}
          placeholder="What makes your business unique? What advantages do you have over competitors?"
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label>Market Trends</label>
        <textarea
          value={formData.marketAnalysis.marketTrends}
          onChange={(e) => handleChange('marketAnalysis', 'marketTrends', e.target.value)}
          placeholder="Current and emerging trends in your market..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Customer Segments</label>
        <textarea
          value={formData.marketAnalysis.customerSegments}
          onChange={(e) => handleChange('marketAnalysis', 'customerSegments', e.target.value)}
          placeholder="Describe different customer segments you're targeting..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Pricing Strategy *</label>
        <textarea
          value={formData.marketAnalysis.pricingStrategy}
          onChange={(e) => handleChange('marketAnalysis', 'pricingStrategy', e.target.value)}
          placeholder="Explain your pricing strategy and how it compares to competitors..."
          rows="3"
          required
        />
      </div>
    </div>
  );

  const renderTechnicalFeasibility = () => (
    <div className="form-section">
      <h2 className="section-title">⚙️ Technical Feasibility</h2>

      <div className="form-group">
        <label>Technology Required *</label>
        <textarea
          value={formData.technicalFeasibility.technologyRequired}
          onChange={(e) => handleChange('technicalFeasibility', 'technologyRequired', e.target.value)}
          placeholder="Describe the technology, software, systems needed..."
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label>Technical Expertise</label>
        <textarea
          value={formData.technicalFeasibility.technicalExpertise}
          onChange={(e) => handleChange('technicalFeasibility', 'technicalExpertise', e.target.value)}
          placeholder="What technical skills and expertise are required?"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Infrastructure Requirements</label>
        <textarea
          value={formData.technicalFeasibility.infrastructure}
          onChange={(e) => handleChange('technicalFeasibility', 'infrastructure', e.target.value)}
          placeholder="Describe physical infrastructure, facilities, utilities needed..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Production/Service Capacity (units/month)</label>
        <input
          type="number"
          value={formData.technicalFeasibility.productionCapacity}
          onChange={(e) => handleChange('technicalFeasibility', 'productionCapacity', parseFloat(e.target.value) || '')}
          placeholder="e.g., 5000"
        />
      </div>

      <div className="form-group">
        <label>Quality Standards</label>
        <textarea
          value={formData.technicalFeasibility.qualityStandards}
          onChange={(e) => handleChange('technicalFeasibility', 'qualityStandards', e.target.value)}
          placeholder="Quality certifications, standards to be met..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Equipment Needed</label>
        <textarea
          value={formData.technicalFeasibility.equipmentNeeded}
          onChange={(e) => handleChange('technicalFeasibility', 'equipmentNeeded', e.target.value)}
          placeholder="List major equipment, machinery, tools required..."
          rows="3"
        />
      </div>
    </div>
  );

  const renderFinancialData = () => (
    <div className="form-section">
      <h2 className="section-title">💰 Financial Projections</h2>

      <div className="form-row">
        <div className="form-group">
          <label>Initial Investment (USD) *</label>
          <input
            type="number"
            value={formData.financialData.initialInvestment}
            onChange={(e) => handleChange('financialData', 'initialInvestment', parseFloat(e.target.value) || '')}
            placeholder="e.g., 100000"
            required
          />
        </div>

        <div className="form-group">
          <label>Equipment Costs (USD) *</label>
          <input
            type="number"
            value={formData.financialData.equipmentCosts}
            onChange={(e) => handleChange('financialData', 'equipmentCosts', parseFloat(e.target.value) || '')}
            placeholder="e.g., 50000"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fixed Costs (Monthly USD) *</label>
          <input
            type="number"
            value={formData.financialData.fixedCosts}
            onChange={(e) => handleChange('financialData', 'fixedCosts', parseFloat(e.target.value) || '')}
            placeholder="Rent, salaries, insurance..."
            required
          />
        </div>

        <div className="form-group">
          <label>Variable Costs (Monthly USD) *</label>
          <input
            type="number"
            value={formData.financialData.variableCosts}
            onChange={(e) => handleChange('financialData', 'variableCosts', parseFloat(e.target.value) || '')}
            placeholder="Materials, utilities..."
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Projected Monthly Revenue (USD) *</label>
          <input
            type="number"
            value={formData.financialData.monthlyRevenue}
            onChange={(e) => handleChange('financialData', 'monthlyRevenue', parseFloat(e.target.value) || '')}
            placeholder="e.g., 80000"
            required
          />
        </div>

        <div className="form-group">
          <label>Profit Margin (%) *</label>
          <input
            type="number"
            step="0.1"
            value={formData.financialData.profitMargin}
            onChange={(e) => handleChange('financialData', 'profitMargin', parseFloat(e.target.value) || '')}
            placeholder="e.g., 25"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>Projection Period (Years)</label>
        <input
          type="number"
          value={formData.financialData.projectedYears}
          onChange={(e) => handleChange('financialData', 'projectedYears', parseInt(e.target.value) || 5)}
          placeholder="e.g., 5"
          min="1"
          max="10"
        />
      </div>

      <div className="form-group">
        <label>Funding Sources</label>
        <textarea
          value={formData.financialData.fundingSources}
          onChange={(e) => handleChange('financialData', 'fundingSources', e.target.value)}
          placeholder="Personal savings, loans, investors, grants..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Revenue Streams</label>
        <textarea
          value={formData.financialData.revenueStreams}
          onChange={(e) => handleChange('financialData', 'revenueStreams', e.target.value)}
          placeholder="Different sources of revenue (product sales, subscriptions, services...)"
          rows="3"
        />
      </div>
    </div>
  );

  const renderOrganizational = () => (
    <div className="form-section">
      <h2 className="section-title">👥 Organizational Structure</h2>

      <div className="form-group">
        <label>Management Team *</label>
        <textarea
          value={formData.organizational.managementTeam}
          onChange={(e) => handleChange('organizational', 'managementTeam', e.target.value)}
          placeholder="Describe the management team, their roles, experience, and qualifications..."
          rows="4"
          required
        />
      </div>

      <div className="form-group">
        <label>Organizational Structure</label>
        <textarea
          value={formData.organizational.organizationalStructure}
          onChange={(e) => handleChange('organizational', 'organizationalStructure', e.target.value)}
          placeholder="Describe the organizational hierarchy and structure..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Key Personnel</label>
        <textarea
          value={formData.organizational.keyPersonnel}
          onChange={(e) => handleChange('organizational', 'keyPersonnel', e.target.value)}
          placeholder="List key positions and their responsibilities..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Human Resources Plan</label>
        <textarea
          value={formData.organizational.humanResources}
          onChange={(e) => handleChange('organizational', 'humanResources', e.target.value)}
          placeholder="Staffing requirements, hiring plans, HR policies..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Training Needs</label>
        <textarea
          value={formData.organizational.trainingNeeds}
          onChange={(e) => handleChange('organizational', 'trainingNeeds', e.target.value)}
          placeholder="Training and development requirements for staff..."
          rows="3"
        />
      </div>
    </div>
  );

  const renderLegal = () => (
    <div className="form-section">
      <h2 className="section-title">⚖️ Legal & Regulatory</h2>

      <div className="form-group">
        <label>Business Structure *</label>
        <select
          value={formData.legal.businessStructure}
          onChange={(e) => handleChange('legal', 'businessStructure', e.target.value)}
          required
        >
          <option value="">Select Structure</option>
          <option value="Sole Proprietorship">Sole Proprietorship</option>
          <option value="Partnership">Partnership</option>
          <option value="LLC">Limited Liability Company (LLC)</option>
          <option value="Corporation">Corporation</option>
          <option value="Cooperative">Cooperative</option>
        </select>
      </div>

      <div className="form-group">
        <label>Required Licenses & Permits</label>
        <textarea
          value={formData.legal.licenses}
          onChange={(e) => handleChange('legal', 'licenses', e.target.value)}
          placeholder="List all required business licenses and permits..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Regulatory Compliance</label>
        <textarea
          value={formData.legal.regulations}
          onChange={(e) => handleChange('legal', 'regulations', e.target.value)}
          placeholder="Industry regulations, standards, compliance requirements..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Intellectual Property</label>
        <textarea
          value={formData.legal.intellectualProperty}
          onChange={(e) => handleChange('legal', 'intellectualProperty', e.target.value)}
          placeholder="Patents, trademarks, copyrights, trade secrets..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Compliance Strategy</label>
        <textarea
          value={formData.legal.compliance}
          onChange={(e) => handleChange('legal', 'compliance', e.target.value)}
          placeholder="How will you ensure ongoing legal compliance?"
          rows="3"
        />
      </div>
    </div>
  );

  const renderRisks = () => (
    <div className="form-section">
      <h2 className="section-title">⚠️ Risk Analysis</h2>

      <div className="form-group">
        <label>Market Risks</label>
        <textarea
          value={formData.risks.marketRisks}
          onChange={(e) => handleChange('risks', 'marketRisks', e.target.value)}
          placeholder="Changes in market demand, customer preferences, economic conditions..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Financial Risks</label>
        <textarea
          value={formData.risks.financialRisks}
          onChange={(e) => handleChange('risks', 'financialRisks', e.target.value)}
          placeholder="Cash flow issues, funding shortfalls, cost overruns..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Operational Risks</label>
        <textarea
          value={formData.risks.operationalRisks}
          onChange={(e) => handleChange('risks', 'operationalRisks', e.target.value)}
          placeholder="Supply chain issues, quality problems, technical failures..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Competitive Risks</label>
        <textarea
          value={formData.risks.competitiveRisks}
          onChange={(e) => handleChange('risks', 'competitiveRisks', e.target.value)}
          placeholder="New competitors, price wars, market saturation..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Mitigation Strategies *</label>
        <textarea
          value={formData.risks.mitigationStrategies}
          onChange={(e) => handleChange('risks', 'mitigationStrategies', e.target.value)}
          placeholder="How will you address and mitigate these risks?"
          rows="4"
          required
        />
      </div>
    </div>
  );

  return (
    <div className="feasibility-form-container">
      <div className="form-card">
        {renderProgressBar()}

        <form onSubmit={handleSubmit}>
          {renderStep()}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-navigation">
            {currentStep > 1 && (
              <button type="button" onClick={prevStep} className="btn btn-secondary">
                Previous
              </button>
            )}

            {currentStep < 7 ? (
              <button type="button" onClick={nextStep} className="btn btn-primary">
                Next
              </button>
            ) : (
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Generating Report...' : 'Generate Report'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeasibilityForm;
