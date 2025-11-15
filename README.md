# Feasibility Report Generator for SME Businesses

A comprehensive web-based application for generating detailed feasibility reports for Small and Medium Enterprise (SME) businesses. This tool helps entrepreneurs and business analysts evaluate the viability of business ventures across multiple dimensions.

## Features

### Comprehensive Feasibility Analysis

The application covers all standard aspects of feasibility reporting:

1. **Executive Summary** - Automated generation of executive summaries
2. **Business Description** - Complete business information and context
3. **Market Analysis** - Target market, size, growth rate, and competitive landscape
4. **Technical Feasibility** - Technology requirements and production capacity
5. **Financial Feasibility** - Complete financial projections and metrics including:
   - Return on Investment (ROI)
   - Payback Period
   - Net Present Value (NPV)
   - Internal Rate of Return (IRR)
   - Break-Even Analysis
6. **Organizational Feasibility** - Management structure and human resources
7. **Legal & Regulatory** - Business structure, licenses, and compliance
8. **Risk Analysis** - Comprehensive risk assessment and mitigation strategies
9. **Overall Feasibility Score** - Intelligent scoring system (0-100)

### Key Features

- **Multi-step Form Interface** - User-friendly guided input process
- **Real-time Calculations** - Automatic calculation of financial metrics
- **PDF Report Generation** - Download professional PDF reports
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Visual Dashboard** - Beautiful data presentation with charts and metrics
- **Intelligent Scoring** - Weighted scoring algorithm across all feasibility dimensions

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - Database (optional - works without DB)
- **Mongoose** - MongoDB ODM
- **PDFKit** - PDF generation

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **jsPDF** - Client-side PDF generation
- **CSS3** - Modern styling with gradients and animations

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (optional - application works without database)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/feasibility-report-generator.git
cd feasibility-report-generator
```

### Step 2: Install Dependencies

Install both server and client dependencies:

```bash
npm run install-all
```

Or install separately:

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/feasibility-reports
NODE_ENV=development
```

**Note:** MongoDB is optional. The application will work without a database connection.

### Step 4: Start the Application

#### Development Mode (Both Frontend & Backend)

```bash
npm run dev
```

This starts:
- Backend server on `http://localhost:5000`
- React frontend on `http://localhost:3000`

#### Production Mode

```bash
# Build the React app
npm run build

# Start the server
npm start
```

## Usage Guide

### Creating a Feasibility Report

1. **Navigate to the Application**
   - Open your browser and go to `http://localhost:3000`

2. **Complete the Multi-Step Form**

   **Step 1: Business Information**
   - Enter basic business details
   - Provide mission and vision statements
   - Contact information

   **Step 2: Market Analysis**
   - Define target market
   - Enter market size and growth rate
   - Identify competitive advantages
   - Describe pricing strategy

   **Step 3: Technical Feasibility**
   - Outline technology requirements
   - Define infrastructure needs
   - Specify production capacity

   **Step 4: Financial Projections**
   - Enter initial investment amounts
   - Provide revenue and cost projections
   - Specify profit margins

   **Step 5: Organizational Structure**
   - Describe management team
   - Define organizational hierarchy
   - Outline human resources plan

   **Step 6: Legal & Regulatory**
   - Select business structure
   - List required licenses and permits
   - Describe compliance requirements

   **Step 7: Risk Analysis**
   - Identify various risk categories
   - Provide mitigation strategies

3. **Generate Report**
   - Review your inputs
   - Click "Generate Report"
   - View comprehensive feasibility analysis

4. **Download PDF**
   - Click "Download PDF" to save the report
   - Share with stakeholders

### Understanding the Feasibility Score

The application calculates an overall feasibility score (0-100) based on:

- **Financial Feasibility (35%)** - ROI, payback period, NPV, profit margins
- **Market Feasibility (25%)** - Market size, growth rate, competitive advantage
- **Technical Feasibility (20%)** - Technology readiness, capacity planning
- **Organizational Feasibility (10%)** - Management team, structure
- **Legal & Risk (10%)** - Compliance, risk mitigation

**Score Interpretation:**
- **80-100**: Excellent - Highly recommended
- **70-79**: Good - Recommended
- **50-69**: Moderate - Proceed with caution
- **0-49**: Poor - Needs significant improvement

## API Endpoints

### Generate Report
```
POST /api/reports/generate
Content-Type: application/json

Body: {
  businessName: string,
  businessInfo: {...},
  marketAnalysis: {...},
  technicalFeasibility: {...},
  financialData: {...},
  organizational: {...},
  legal: {...},
  risks: {...}
}

Response: {
  success: boolean,
  report: {...}
}
```

### Get All Reports
```
GET /api/reports

Response: {
  success: boolean,
  reports: [...]
}
```

### Get Report by ID
```
GET /api/reports/:reportId

Response: {
  success: boolean,
  report: {...}
}
```

### Generate PDF
```
POST /api/reports/pdf/:reportId
Content-Type: application/json

Body: {
  reportData: {...}
}

Response: PDF file download
```

## Project Structure

```
feasibility-report-generator/
├── client/                      # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Header.css
│   │   │   ├── FeasibilityForm.js
│   │   │   ├── FeasibilityForm.css
│   │   │   ├── ReportView.js
│   │   │   └── ReportView.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                      # Express backend
│   ├── models/
│   │   └── Report.js           # MongoDB schema
│   ├── routes/
│   │   └── reports.js          # API routes
│   ├── utils/
│   │   └── calculations.js     # Financial calculations
│   └── index.js                # Server entry point
├── .env.example                # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Financial Calculations Explained

### Return on Investment (ROI)
```
ROI = (Annual Profit / Total Investment) × 100
```

### Payback Period
```
Payback Period = Total Investment / Monthly Net Profit
```

### Net Present Value (NPV)
```
NPV = -Initial Investment + Σ(Cash Flow / (1 + Discount Rate)^year)
```

### Internal Rate of Return (IRR)
The discount rate that makes NPV = 0, calculated using iterative methods.

### Break-Even Point
```
Break-Even Point = Fixed Costs / (Selling Price - Variable Cost per Unit)
```

## Customization

### Modifying Feasibility Scoring

Edit `server/utils/calculations.js` to adjust:
- Scoring weights for different sections
- Threshold values for score categories
- Calculation formulas

### Styling Customization

- **Color Scheme**: Edit CSS variables in component stylesheets
- **Layout**: Modify React components in `client/src/components/`
- **Typography**: Update font families in CSS files

## Deployment

### Heroku Deployment

1. Create a Heroku app:
```bash
heroku create your-app-name
```

2. Add MongoDB addon (optional):
```bash
heroku addons:create mongolab
```

3. Deploy:
```bash
git push heroku main
```

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:14
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN cd client && npm install && npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t feasibility-report-generator .
docker run -p 5000:5000 feasibility-report-generator
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `sudo systemctl start mongod`
- Check connection string in `.env`
- Application works without database - reports won't be persisted

### Port Already in Use
- Change PORT in `.env` file
- Kill process using port: `lsof -ti:5000 | xargs kill -9`

### Build Errors
- Clear node_modules: `rm -rf node_modules client/node_modules`
- Reinstall dependencies: `npm run install-all`
- Clear cache: `npm cache clean --force`

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Acknowledgments

- Built for SME entrepreneurs and business analysts
- Incorporates standard feasibility analysis frameworks
- Designed with user experience and comprehensive analysis in mind

---

**Made with ❤️ for Small and Medium Enterprises**