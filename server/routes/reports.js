const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Import model (handle if mongoose not connected)
let Report;
try {
  Report = require('../models/Report');
} catch (error) {
  console.log('Running without database model');
}

const {
  calculateFinancials,
  calculateFeasibilityScore,
  generateReportAnalysis
} = require('../utils/calculations');

// Create new feasibility report
router.post('/generate', async (req, res) => {
  try {
    const reportData = req.body;
    const reportId = uuidv4();

    // Perform calculations
    const calculations = calculateFinancials(reportData.financialData);
    const feasibilityScore = calculateFeasibilityScore(reportData, calculations);
    const analysis = generateReportAnalysis(reportData, calculations, feasibilityScore);

    const completeReport = {
      reportId,
      ...reportData,
      calculations: {
        ...calculations,
        feasibilityScore
      },
      analysis,
      createdAt: new Date()
    };

    // Save to database if available
    if (Report) {
      try {
        const report = new Report(completeReport);
        await report.save();
      } catch (dbError) {
        console.log('Database save failed, continuing without persistence:', dbError.message);
      }
    }

    res.json({
      success: true,
      report: completeReport
    });
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating report',
      error: error.message
    });
  }
});

// Get report by ID
router.get('/:reportId', async (req, res) => {
  try {
    if (!Report) {
      return res.status(404).json({
        success: false,
        message: 'Database not configured'
      });
    }

    const report = await Report.findOne({ reportId: req.params.reportId });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching report',
      error: error.message
    });
  }
});

// Get all reports
router.get('/', async (req, res) => {
  try {
    if (!Report) {
      return res.json({
        success: true,
        reports: []
      });
    }

    const reports = await Report.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      reports
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching reports',
      error: error.message
    });
  }
});

// Generate PDF
router.post('/pdf/:reportId', async (req, res) => {
  try {
    const { reportData } = req.body;

    // Create reports directory if it doesn't exist
    const reportsDir = path.join(__dirname, '../../reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const pdfPath = path.join(reportsDir, `${req.params.reportId}.pdf`);
    const doc = new PDFDocument({ margin: 50, size: 'A4' });

    doc.pipe(fs.createWriteStream(pdfPath));

    // Generate PDF content
    generatePDFContent(doc, reportData);

    doc.end();

    // Wait for PDF to be written
    doc.on('finish', () => {
      res.download(pdfPath, `Feasibility_Report_${reportData.businessName}.pdf`, (err) => {
        if (err) {
          console.error('Error downloading PDF:', err);
        }
        // Clean up - delete file after download
        fs.unlinkSync(pdfPath);
      });
    });

  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating PDF',
      error: error.message
    });
  }
});

function generatePDFContent(doc, reportData) {
  const { businessName, businessInfo, marketAnalysis, technicalFeasibility,
          financialData, organizational, legal, risks, calculations, analysis } = reportData;

  // Title Page
  doc.fontSize(24).font('Helvetica-Bold').text('FEASIBILITY REPORT', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(18).text(businessName, { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(12).font('Helvetica').text(new Date().toLocaleDateString(), { align: 'center' });
  doc.moveDown(2);

  // Executive Summary
  addSection(doc, 'EXECUTIVE SUMMARY');
  doc.fontSize(10).font('Helvetica')
    .text(analysis?.executiveSummary || `This feasibility report analyzes the viability of ${businessName}. ` +
      `Based on comprehensive analysis across market, technical, financial, organizational, and legal aspects, ` +
      `the overall feasibility score is ${calculations?.feasibilityScore || 'N/A'}/100.`);
  doc.moveDown();

  // Business Description
  addSection(doc, '1. BUSINESS DESCRIPTION');
  addSubSection(doc, 'Overview');
  doc.text(`Business Name: ${businessName}`);
  if (businessInfo) {
    doc.text(`Industry: ${businessInfo.industry || 'N/A'}`);
    doc.text(`Business Type: ${businessInfo.businessType || 'N/A'}`);
    doc.text(`Location: ${businessInfo.location || 'N/A'}`);
    doc.text(`Owner: ${businessInfo.ownerName || 'N/A'}`);
    doc.moveDown(0.5);
    if (businessInfo.description) {
      addSubSection(doc, 'Description');
      doc.text(businessInfo.description);
      doc.moveDown(0.5);
    }
    if (businessInfo.mission) {
      addSubSection(doc, 'Mission');
      doc.text(businessInfo.mission);
      doc.moveDown(0.5);
    }
    if (businessInfo.vision) {
      addSubSection(doc, 'Vision');
      doc.text(businessInfo.vision);
      doc.moveDown(0.5);
    }
  }

  // Market Analysis
  addSection(doc, '2. MARKET ANALYSIS');
  if (marketAnalysis) {
    if (marketAnalysis.targetMarket) {
      addSubSection(doc, 'Target Market');
      doc.text(marketAnalysis.targetMarket);
      doc.moveDown(0.5);
    }
    if (marketAnalysis.marketSize) {
      doc.text(`Market Size: $${formatNumber(marketAnalysis.marketSize)}`);
      doc.text(`Growth Rate: ${marketAnalysis.marketGrowthRate || 'N/A'}%`);
      doc.moveDown(0.5);
    }
    if (marketAnalysis.competitiveAdvantage) {
      addSubSection(doc, 'Competitive Advantage');
      doc.text(marketAnalysis.competitiveAdvantage);
      doc.moveDown(0.5);
    }
    if (marketAnalysis.pricingStrategy) {
      addSubSection(doc, 'Pricing Strategy');
      doc.text(marketAnalysis.pricingStrategy);
      doc.moveDown(0.5);
    }
  }

  // Technical Feasibility
  doc.addPage();
  addSection(doc, '3. TECHNICAL FEASIBILITY');
  if (technicalFeasibility) {
    if (technicalFeasibility.technologyRequired) {
      addSubSection(doc, 'Technology Requirements');
      doc.text(technicalFeasibility.technologyRequired);
      doc.moveDown(0.5);
    }
    if (technicalFeasibility.infrastructure) {
      addSubSection(doc, 'Infrastructure');
      doc.text(technicalFeasibility.infrastructure);
      doc.moveDown(0.5);
    }
    if (technicalFeasibility.productionCapacity) {
      doc.text(`Production Capacity: ${formatNumber(technicalFeasibility.productionCapacity)} units`);
      doc.moveDown(0.5);
    }
  }

  // Financial Feasibility
  addSection(doc, '4. FINANCIAL FEASIBILITY');
  if (financialData) {
    addSubSection(doc, 'Investment Requirements');
    doc.text(`Initial Investment: $${formatNumber(financialData.initialInvestment || 0)}`);
    doc.text(`Equipment Costs: $${formatNumber(financialData.equipmentCosts || 0)}`);
    doc.text(`Fixed Costs (Monthly): $${formatNumber(financialData.fixedCosts || 0)}`);
    doc.text(`Variable Costs (Monthly): $${formatNumber(financialData.variableCosts || 0)}`);
    doc.moveDown(0.5);

    addSubSection(doc, 'Revenue Projections');
    doc.text(`Projected Monthly Revenue: $${formatNumber(financialData.monthlyRevenue || 0)}`);
    doc.text(`Profit Margin: ${financialData.profitMargin || 0}%`);
    doc.moveDown(0.5);
  }

  if (calculations) {
    addSubSection(doc, 'Financial Metrics');
    doc.text(`Return on Investment (ROI): ${calculations.roi?.toFixed(2) || 'N/A'}%`);
    doc.text(`Payback Period: ${calculations.paybackPeriod?.toFixed(2) || 'N/A'} months`);
    doc.text(`Net Present Value (NPV): $${formatNumber(calculations.npv || 0)}`);
    doc.text(`Internal Rate of Return (IRR): ${calculations.irr?.toFixed(2) || 'N/A'}%`);
    doc.text(`Break-Even Point: ${formatNumber(calculations.breakEvenPoint || 0)} units`);
    doc.moveDown(0.5);
  }

  // Organizational Feasibility
  doc.addPage();
  addSection(doc, '5. ORGANIZATIONAL FEASIBILITY');
  if (organizational) {
    if (organizational.managementTeam) {
      addSubSection(doc, 'Management Team');
      doc.text(organizational.managementTeam);
      doc.moveDown(0.5);
    }
    if (organizational.organizationalStructure) {
      addSubSection(doc, 'Organizational Structure');
      doc.text(organizational.organizationalStructure);
      doc.moveDown(0.5);
    }
  }

  // Legal & Regulatory
  addSection(doc, '6. LEGAL & REGULATORY FEASIBILITY');
  if (legal) {
    if (legal.businessStructure) {
      doc.text(`Business Structure: ${legal.businessStructure}`);
    }
    if (legal.licenses) {
      addSubSection(doc, 'Licenses & Permits');
      doc.text(legal.licenses);
      doc.moveDown(0.5);
    }
    if (legal.regulations) {
      addSubSection(doc, 'Regulatory Compliance');
      doc.text(legal.regulations);
      doc.moveDown(0.5);
    }
  }

  // Risk Analysis
  addSection(doc, '7. RISK ANALYSIS');
  if (risks) {
    if (risks.marketRisks) {
      addSubSection(doc, 'Market Risks');
      doc.text(risks.marketRisks);
      doc.moveDown(0.5);
    }
    if (risks.financialRisks) {
      addSubSection(doc, 'Financial Risks');
      doc.text(risks.financialRisks);
      doc.moveDown(0.5);
    }
    if (risks.operationalRisks) {
      addSubSection(doc, 'Operational Risks');
      doc.text(risks.operationalRisks);
      doc.moveDown(0.5);
    }
    if (risks.mitigationStrategies) {
      addSubSection(doc, 'Mitigation Strategies');
      doc.text(risks.mitigationStrategies);
      doc.moveDown(0.5);
    }
  }

  // Conclusion
  doc.addPage();
  addSection(doc, '8. CONCLUSION & RECOMMENDATIONS');
  doc.text(analysis?.conclusion || `Based on the comprehensive analysis, this business venture shows ` +
    `${calculations?.feasibilityScore >= 70 ? 'strong' : calculations?.feasibilityScore >= 50 ? 'moderate' : 'limited'} feasibility. ` +
    `Key recommendations include careful monitoring of financial metrics, maintaining competitive advantages, ` +
    `and implementing robust risk mitigation strategies.`);
  doc.moveDown();

  if (calculations?.feasibilityScore) {
    doc.fontSize(14).font('Helvetica-Bold');
    doc.text(`Overall Feasibility Score: ${calculations.feasibilityScore}/100`, { align: 'center' });
    doc.fontSize(10).font('Helvetica');
    doc.moveDown(0.5);

    const recommendation = calculations.feasibilityScore >= 70 ? 'RECOMMENDED' :
                          calculations.feasibilityScore >= 50 ? 'PROCEED WITH CAUTION' :
                          'NOT RECOMMENDED';
    doc.text(`Recommendation: ${recommendation}`, { align: 'center' });
  }
}

function addSection(doc, title) {
  doc.moveDown(0.5);
  doc.fontSize(14).font('Helvetica-Bold').text(title);
  doc.moveDown(0.3);
  doc.fontSize(10).font('Helvetica');
}

function addSubSection(doc, title) {
  doc.fontSize(11).font('Helvetica-Bold').text(title);
  doc.fontSize(10).font('Helvetica');
}

function formatNumber(num) {
  return num?.toLocaleString() || '0';
}

module.exports = router;
