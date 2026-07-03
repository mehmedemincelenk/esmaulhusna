import React, { useState, useEffect } from 'react';
import { ArrowLeft, Eye, EyeOff, CheckCircle, Star } from 'lucide-react';
import { AR_NAMES } from '../data/esmaData';

export default function StudyPage({ 
  level, 
  levelName, 
  subCategory, 
  mainCategory, 
  names, 
  onCompleteLevel, 
  onBack 
}) {
  const [showAllNames, setShowAllNames] = useState(false);
  const [revealedNames, setRevealedNames] = useState({});

  // Reset eye visibility state on level change
  useEffect(() => {
    setShowAllNames(false);
    setRevealedNames({});
  }, [level]);

  const handleNameClick = (name) => {
    setRevealedNames(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  let headerTitle = mainCategory;

  return (
    <div className="page-container study-page-layout">
      <header className="page-header">
        <button onClick={onBack} className="icon-btn" title="Haritaya Dön">
          <ArrowLeft size={18} />
        </button>
        <div className="header-text">
          <span className="header-title">{headerTitle}</span>
        </div>
        <button 
          onClick={() => setShowAllNames(!showAllNames)} 
          className="icon-btn" 
          title={showAllNames ? "Tüm isimleri gizle" : "Tüm isimleri göster"}
        >
          {showAllNames ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </header>
      <main className="page-content scrollable">
        <div className="study-meta">
          <span className="level-badge-gamified">
            <Star size={11} fill="currentColor" className="star-icon-spin" />
            <span>SEVİYE {level}</span>
          </span>
        </div>

        <div className="day-card" id="day-card">
          {names.map(item => {
            const arName = AR_NAMES[item.name] || item.name;
            const isRevealed = showAllNames || !!revealedNames[item.name];
            
            const chipClass = "name-chip chip-rahmani";
            const subChipClass = "name-chip chip-rahmani";

            return (
              <div 
                key={item.name}
                className="name-item"
                onClick={() => handleNameClick(item.name)}
              >
                <div className="name-info-col">
                  <span className="meaning-question">{item.meaning}</span>
                  <div className="chips-container">
                    {subCategory && (
                      <span className={subChipClass}>{subCategory}</span>
                    )}
                    {item.kelam && (
                      <span className={chipClass}>{item.kelam}</span>
                    )}
                    {item.tecelli && (
                      <span className={chipClass}>{item.tecelli}</span>
                    )}
                  </div>
                </div>
                <div className="name-arabic-col">
                  <div className={`arabic-reveal-box ${isRevealed ? "" : "masked"}`}>
                    <span className="arabic-char">{arName}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="page-footer-action">
        <button 
          onClick={onCompleteLevel} 
          className="btn btn-primary btn-complete"
          title="Seviyeyi tamamla ve ezbere devam et"
        >
          <CheckCircle size={16} />
          <span>Seviyeyi Tamamla</span>
        </button>
      </footer>
    </div>
  );
}

