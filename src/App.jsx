import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';
import PortfolioTable from './components/PortfolioTable';
import PortfolioCharts from './components/PortfolioCharts';
import './App.css'; // We will move styles here or index.css

function App() {
  // Initialize state from LocalStorage if available
  const [portfolioData, setPortfolioData] = useState(() => {
    const savedData = localStorage.getItem('portfolioData');
    return savedData ? JSON.parse(savedData) : [];
  });

  // Save to LocalStorage whenever portfolioData changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
  }, [portfolioData]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🇯🇵 Stock Portfolio Manager</h1>
        {portfolioData.length > 0 && (
          <button className="reset-btn" onClick={() => setPortfolioData([])}>
            データをリセット
          </button>
        )}
      </header>

      <main>
        {portfolioData.length === 0 ? (
          <FileUpload onDataLoaded={setPortfolioData} />
        ) : (
          <>
            <Dashboard data={portfolioData} />
            <PortfolioCharts data={portfolioData} />
            <PortfolioTable data={portfolioData} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
