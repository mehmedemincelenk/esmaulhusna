import React, { useState } from 'react';

export default function NetworkPage() {
  const [activeTab, setActiveTab] = useState('lobi'); // 'lobi', 'arkadaslar'

  return (
    <div className="page-container network-page-layout">
      {/* Toggle Button Segment */}
      <div className="toggle-container">
        <button 
          className={`toggle-btn ${activeTab === 'lobi' ? 'active' : ''}`}
          onClick={() => setActiveTab('lobi')}
        >
          Lobi
        </button>
        <button 
          className={`toggle-btn ${activeTab === 'arkadaslar' ? 'active' : ''}`}
          onClick={() => setActiveTab('arkadaslar')}
        >
          Arkadaşlar
        </button>
      </div>

      <main className="page-content scrollable" style={{ padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: '0.9rem' }}>
            {activeTab === 'lobi' 
              ? "Lobi detayları ve sıralama yakında aktif edilecektir." 
              : "Arkadaş ekleme ve yönetim alanı yakında aktif edilecektir."}
          </p>
        </div>
      </main>
    </div>
  );
}
