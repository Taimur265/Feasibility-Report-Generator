import React from 'react';
import jsPDF from 'jspdf';
import './ReportView.css';

const ReportView = ({ report, onBack, onNewReport }) => {
  const {
    businessName,
    businessInfo,
    marketAnalysis,
    technicalFeasibility,
    financialData,
    organizational,
    legal,
    risks,
    calculations,
    analysis
  } = report;

  const getFeasibilityLevel = (score) => {
    if (score >= 80) return { text: 'Excellent', class: 'excellent' };
    if (score >= 70) return { text: 'Good', class: 'good' };
    if (score >= 50) return { text: 'Moderate', class: 'moderate' };
    return { text: 'Needs Improvement', class: 'poor' };
  };

  const feasibilityLevel = getFeasibilityLevel(calculations.feasibilityScore);

  const downloadPDF = () => {
    const doc = new jsPDF();
    let yPos = 20;

    // Title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('FEASIBILITY REPORT', 105, yPos, { align: 'center' });

    yPos += 10;
    doc.setFontSize(16);
    doc.text(businessName, 105, yPos, { align: 'center' });

    yPos += 15;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(new Date().toLocaleDateString(), 105, yPos, { align: 'center' });

    yPos += 20;

    // Executive Summary
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('EXECUTIVE SUMMARY', 20, yPos);
    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const summaryLines = doc.splitTextToSize(analysis?.executiveSummary || 'N/A', 170);
    doc.text(summaryLines, 20, yPos);
    yPos += summaryLines.length * 5 + 10;

    // Financial Metrics
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('FINANCIAL METRICS', 20, yPos);
    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`ROI: ${calculations.roi}%`, 20, yPos);
    yPos += 7;
    doc.text(`Payback Period: ${calculations.paybackPeriod} months`, 20, yPos);
    yPos += 7;
    doc.text(`NPV: $${calculations.npv?.toLocaleString()}`, 20, yPos);
    yPos += 7;
    doc.text(`IRR: ${calculations.irr}%`, 20, yPos);
    yPos += 7;
    doc.text(`Break-Even Point: ${calculations.breakEvenPoint} units`, 20, yPos);
    yPos += 15;

    // Feasibility Score
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`OVERALL FEASIBILITY SCORE: ${calculations.feasibilityScore}/100`, 105, yPos, { align: 'center' });
    yPos += 10;
    doc.text(`Status: ${feasibilityLevel.text.toUpperCase()}`, 105, yPos, { align: 'center' });

    doc.save(`Feasibility_Report_${businessName}.pdf`);
  };

  return (
    <div className="report-view-container">
      <div className="report-header">
        <div className="report-actions">
          <button onClick={onBack} className="btn btn-secondary">
            ← Back to Form
          </button>
          <button onClick={downloadPDF} className="btn btn-primary">
            📥 Download PDF
          </button>
          <button onClick={onNewReport} className="btn btn-success">
            ➕ New Report
          </button>
        </div>
      </div>

      <div className="report-card">
        <div className="report-title-section">
          <h1 className="report-main-title">FEASIBILITY REPORT</h1>
          <h2 className="report-business-name">{businessName}</h2>
          <p className="report-date">{new Date().toLocaleDateString()}</p>
        </div>

        {/* Feasibility Score Card */}
        <div className={`feasibility-score-card ${feasibilityLevel.class}`}>
          <h3>Overall Feasibility Score</h3>
          <div className="score-display">
            <div className="score-number">{calculations.feasibilityScore}</div>
            <div className="score-outof">/100</div>
          </div>
          <div className="score-status">{feasibilityLevel.text}</div>
          <div className="score-recommendation">
            {calculations.feasibilityScore >= 70 ? '✓ RECOMMENDED' :
             calculations.feasibilityScore >= 50 ? '⚠ PROCEED WITH CAUTION' :
             '✗ NOT RECOMMENDED'}
          </div>
        </div>

        {/* Executive Summary */}
        <section className="report-section">
          <h2 className="section-heading">📋 Executive Summary</h2>
          <div className="section-content">
            <p>{analysis?.executiveSummary}</p>
          </div>
        </section>

        {/* Business Information */}
        <section className="report-section">
          <h2 className="section-heading">🏢 Business Information</h2>
          <div className="section-content">
            <div className="info-grid">
              <div className="info-item">
                <strong>Industry:</strong>
                <span>{businessInfo.industry}</span>
              </div>
              <div className="info-item">
                <strong>Business Type:</strong>
                <span>{businessInfo.businessType}</span>
              </div>
              <div className="info-item">
                <strong>Location:</strong>
                <span>{businessInfo.location}</span>
              </div>
              <div className="info-item">
                <strong>Owner:</strong>
                <span>{businessInfo.ownerName}</span>
              </div>
            </div>
            {businessInfo.description && (
              <div className="subsection">
                <h4>Description</h4>
                <p>{businessInfo.description}</p>
              </div>
            )}
            {businessInfo.mission && (
              <div className="subsection">
                <h4>Mission</h4>
                <p>{businessInfo.mission}</p>
              </div>
            )}
            {businessInfo.vision && (
              <div className="subsection">
                <h4>Vision</h4>
                <p>{businessInfo.vision}</p>
              </div>
            )}
          </div>
        </section>

        {/* Market Analysis */}
        <section className="report-section">
          <h2 className="section-heading">📊 Market Analysis</h2>
          <div className="section-content">
            <div className="info-grid">
              <div className="info-item">
                <strong>Market Size:</strong>
                <span>${marketAnalysis.marketSize?.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <strong>Growth Rate:</strong>
                <span>{marketAnalysis.marketGrowthRate}%</span>
              </div>
            </div>
            {marketAnalysis.targetMarket && (
              <div className="subsection">
                <h4>Target Market</h4>
                <p>{marketAnalysis.targetMarket}</p>
              </div>
            )}
            {marketAnalysis.competitiveAdvantage && (
              <div className="subsection">
                <h4>Competitive Advantage</h4>
                <p>{marketAnalysis.competitiveAdvantage}</p>
              </div>
            )}
            {marketAnalysis.pricingStrategy && (
              <div className="subsection">
                <h4>Pricing Strategy</h4>
                <p>{marketAnalysis.pricingStrategy}</p>
              </div>
            )}
          </div>
        </section>

        {/* Technical Feasibility */}
        <section className="report-section">
          <h2 className="section-heading">⚙️ Technical Feasibility</h2>
          <div className="section-content">
            {technicalFeasibility.technologyRequired && (
              <div className="subsection">
                <h4>Technology Required</h4>
                <p>{technicalFeasibility.technologyRequired}</p>
              </div>
            )}
            {technicalFeasibility.infrastructure && (
              <div className="subsection">
                <h4>Infrastructure</h4>
                <p>{technicalFeasibility.infrastructure}</p>
              </div>
            )}
            {technicalFeasibility.productionCapacity && (
              <div className="info-item">
                <strong>Production Capacity:</strong>
                <span>{technicalFeasibility.productionCapacity.toLocaleString()} units/month</span>
              </div>
            )}
          </div>
        </section>

        {/* Financial Analysis */}
        <section className="report-section">
          <h2 className="section-heading">💰 Financial Analysis</h2>
          <div className="section-content">
            <div className="financial-grid">
              <div className="financial-card">
                <div className="financial-label">Initial Investment</div>
                <div className="financial-value">${financialData.initialInvestment?.toLocaleString()}</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">Monthly Revenue</div>
                <div className="financial-value">${financialData.monthlyRevenue?.toLocaleString()}</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">Profit Margin</div>
                <div className="financial-value">{financialData.profitMargin}%</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">ROI</div>
                <div className="financial-value">{calculations.roi}%</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">Payback Period</div>
                <div className="financial-value">{calculations.paybackPeriod} months</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">NPV</div>
                <div className="financial-value">${calculations.npv?.toLocaleString()}</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">IRR</div>
                <div className="financial-value">{calculations.irr}%</div>
              </div>
              <div className="financial-card">
                <div className="financial-label">Break-Even Point</div>
                <div className="financial-value">{calculations.breakEvenPoint} units</div>
              </div>
            </div>
            <div className="subsection">
              <p>{analysis?.financialAnalysis}</p>
            </div>
          </div>
        </section>

        {/* Organizational Structure */}
        <section className="report-section">
          <h2 className="section-heading">👥 Organizational Structure</h2>
          <div className="section-content">
            {organizational.managementTeam && (
              <div className="subsection">
                <h4>Management Team</h4>
                <p>{organizational.managementTeam}</p>
              </div>
            )}
            {organizational.organizationalStructure && (
              <div className="subsection">
                <h4>Structure</h4>
                <p>{organizational.organizationalStructure}</p>
              </div>
            )}
          </div>
        </section>

        {/* Legal & Regulatory */}
        <section className="report-section">
          <h2 className="section-heading">⚖️ Legal & Regulatory</h2>
          <div className="section-content">
            <div className="info-item">
              <strong>Business Structure:</strong>
              <span>{legal.businessStructure}</span>
            </div>
            {legal.licenses && (
              <div className="subsection">
                <h4>Licenses & Permits</h4>
                <p>{legal.licenses}</p>
              </div>
            )}
            {legal.regulations && (
              <div className="subsection">
                <h4>Regulatory Compliance</h4>
                <p>{legal.regulations}</p>
              </div>
            )}
          </div>
        </section>

        {/* Risk Analysis */}
        <section className="report-section">
          <h2 className="section-heading">⚠️ Risk Analysis</h2>
          <div className="section-content">
            {risks.marketRisks && (
              <div className="subsection">
                <h4>Market Risks</h4>
                <p>{risks.marketRisks}</p>
              </div>
            )}
            {risks.financialRisks && (
              <div className="subsection">
                <h4>Financial Risks</h4>
                <p>{risks.financialRisks}</p>
              </div>
            )}
            {risks.operationalRisks && (
              <div className="subsection">
                <h4>Operational Risks</h4>
                <p>{risks.operationalRisks}</p>
              </div>
            )}
            {risks.mitigationStrategies && (
              <div className="subsection">
                <h4>Mitigation Strategies</h4>
                <p>{risks.mitigationStrategies}</p>
              </div>
            )}
          </div>
        </section>

        {/* Conclusion */}
        <section className="report-section conclusion">
          <h2 className="section-heading">🎯 Conclusion & Recommendations</h2>
          <div className="section-content">
            <p>{analysis?.conclusion}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ReportView;
