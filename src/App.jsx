import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import BottomNav from './components/layout/BottomNav';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('inicio');

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'inicio':
        return <Dashboard />;
      case 'transacciones':
        return (
          <div className="min-h-screen bg-dark-bg flex items-center justify-center pb-24">
            <p className="text-text-secondary">Transacciones (Próximamente)</p>
          </div>
        );
      case 'explorar':
        return (
          <div className="min-h-screen bg-dark-bg flex items-center justify-center pb-24">
            <p className="text-text-secondary">Explorar (Próximamente)</p>
          </div>
        );
      case 'tramites':
        return (
          <div className="min-h-screen bg-dark-bg flex items-center justify-center pb-24">
            <p className="text-text-secondary">Trámites (Próximamente)</p>
          </div>
        );
      case 'ajustes':
        return (
          <div className="min-h-screen bg-dark-bg flex items-center justify-center pb-24">
            <p className="text-text-secondary">Ajustes (Próximamente)</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="relative">
      {renderContent()}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}

export default App;
