import React, { useState } from 'react';
import './App.css';
import FeasibilityForm from './components/FeasibilityForm';
import ReportView from './components/ReportView';
import Header from './components/Header';

function App() {
  const [currentReport, setCurrentReport] = useState(null);
  const [showReport, setShowReport] = useState(false);

  const handleReportGenerated = (report) => {
    setCurrentReport(report);
    setShowReport(true);
  };

  const handleBackToForm = () => {
    setShowReport(false);
  };

  const handleNewReport = () => {
    setCurrentReport(null);
    setShowReport(false);
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        {!showReport ? (
          <FeasibilityForm onReportGenerated={handleReportGenerated} />
        ) : (
          <ReportView
            report={currentReport}
            onBack={handleBackToForm}
            onNewReport={handleNewReport}
          />
        )}
      </main>
      <footer className="footer">
        <p>&copy; 2024 Feasibility Report Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
