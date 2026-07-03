import React, { useEffect, useRef } from 'react';
import { BookOpen, Star, Lock, Check, RotateCcw } from 'lucide-react';
import { getLevels } from '../data/esmaData';

export default function ProgressMap({ 
  completedLevels, 
  onSelectLevel, 
  progressPercent 
}) {
  const levels = getLevels();
  const mapContainerRef = useRef(null);
  const activeNodeRef = useRef(null);

  // Helper to determine if a level is completed
  const isLevelCompleted = (levelObj) => {
    return !!completedLevels[levelObj.level];
  };

  // Find first incomplete level (the active level)
  let activeLevelIndex = 0;
  for (let i = 0; i < levels.length; i++) {
    if (!isLevelCompleted(levels[i])) {
      activeLevelIndex = i;
      break;
    }
    // If all levels are completed, activeLevelIndex stays levels.length - 1
    activeLevelIndex = levels.length - 1;
  }

  // Helper to check if level is unlocked
  const isLevelUnlocked = (levelIndex) => {
    if (levelIndex === 0) return true;
    return !!completedLevels[levelIndex - 1];
  };


  // Scroll active node into view on load
  useEffect(() => {
    if (activeNodeRef.current) {
      activeNodeRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [activeLevelIndex]);

  // Construct map items with absolute positions
  const mapItems = [];
  let currentY = 70; // top padding
  const rowHeight = 110;
  const bannerHeight = 90;

  // Node 0: Giriş
  mapItems.push({
    type: 'node',
    levelObj: levels[0],
    y: currentY,
    x: 50
  });
  currentY += rowHeight;

  // Banner 1: Zâtî İsimler
  mapItems.push({
    type: 'banner',
    title: 'ZÂTÎ İSİMLER',
    subtitle: 'Zâtın ve Sıfatların Tecellîleri',
    y: currentY
  });
  currentY += bannerHeight;

  // Levels 1 to 13 (Zâtî İsimler)
  for (let i = 1; i <= 13; i++) {
    const x = 50 + 32 * Math.sin(((i - 1) * Math.PI) / 2.5);
    mapItems.push({
      type: 'node',
      levelObj: levels[i],
      y: currentY,
      x: x
    });
    currentY += rowHeight;
  }

  // Banner 2: İnsanî İsimler
  mapItems.push({
    type: 'banner',
    title: 'İNSANÎ İSİMLER',
    subtitle: 'Ahlâkî Hakikatler ve Karakter',
    y: currentY
  });
  currentY += bannerHeight;

  // Levels 14 to 19 (Eşref-i Mahlukat)
  for (let i = 14; i <= 19; i++) {
    const x = 50 + 32 * Math.sin(((i - 14) * Math.PI) / 2.5);
    mapItems.push({
      type: 'node',
      levelObj: levels[i],
      y: currentY,
      x: x
    });
    currentY += rowHeight;
  }

  // Banner 3: Kevnî İsimler
  mapItems.push({
    type: 'banner',
    title: 'KEVNÎ İSİMLER',
    subtitle: 'Kâinat, Yaratılış ve Düzen',
    y: currentY
  });
  currentY += bannerHeight;

  // Levels 20 to 25 (Mahlukat)
  for (let i = 20; i <= 25; i++) {
    const x = 50 + 32 * Math.sin(((i - 20) * Math.PI) / 2.5);
    mapItems.push({
      type: 'node',
      levelObj: levels[i],
      y: currentY,
      x: x
    });
    currentY += rowHeight;
  }

  // Extra height padding at bottom
  const containerHeight = currentY + 30;

  // Generate SVG path coordinates
  const nodes = mapItems.filter(item => item.type === 'node');
  
  // 1. Inactive/Background Path (entire curve)
  let backgroundD = '';
  if (nodes.length > 0) {
    backgroundD = `M ${nodes[0].x * 10} ${nodes[0].y}`;
    for (let i = 0; i < nodes.length - 1; i++) {
      const p0 = nodes[i];
      const p1 = nodes[i + 1];
      const dy = (p1.y - p0.y) / 2;
      backgroundD += ` C ${p0.x * 10} ${p0.y + dy}, ${p1.x * 10} ${p1.y - dy}, ${p1.x * 10} ${p1.y}`;
    }
  }

  // 2. Active Path (up to current active level)
  let activeD = '';
  if (nodes.length > 0) {
    activeD = `M ${nodes[0].x * 10} ${nodes[0].y}`;
    for (let i = 0; i < activeLevelIndex; i++) {
      const p0 = nodes[i];
      const p1 = nodes[i + 1];
      const dy = (p1.y - p0.y) / 2;
      activeD += ` C ${p0.x * 10} ${p0.y + dy}, ${p1.x * 10} ${p1.y - dy}, ${p1.x * 10} ${p1.y}`;
    }
  }

  return (
    <div className="map-view-layout">
      {/* Scrollable Map Area */}
      <div className="map-scroll-container" ref={mapContainerRef}>
        <div className="map-canvas" style={{ height: `${containerHeight}px` }}>
          
          {/* Dynamic Winding Path SVG */}
          <svg 
            className="map-svg-path"
            viewBox={`0 0 1000 ${containerHeight}`}
            preserveAspectRatio="none"
          >
            {/* Background Path (Locked/Dim) */}
            <path 
              d={backgroundD} 
              fill="none" 
              stroke="rgba(255, 255, 255, 0.05)" 
              strokeWidth="10" 
              strokeLinecap="round"
            />
            {/* Active Path (Glowing/Unlocked) */}
            <path 
              d={activeD} 
              fill="none" 
              stroke="var(--accent-gold)" 
              strokeWidth="8" 
              strokeLinecap="round"
              className="active-glowing-path"
            />
          </svg>

          {/* Render Banners and Nodes */}
          {mapItems.map((item, index) => {
            if (item.type === 'banner') {
              return (
                <div 
                  key={`banner-${index}`}
                  className="map-section-banner"
                  style={{ top: `${item.y}px` }}
                >
                  <div className="banner-content">
                    <h4>{item.title}</h4>
                    <span className="banner-sub">{item.subtitle}</span>
                  </div>
                </div>
              );
            }

            const lvl = item.levelObj;
            const completed = isLevelCompleted(lvl);
            const unlocked = isLevelUnlocked(lvl.level);
            const active = lvl.level === activeLevelIndex;

            let nodeClass = "map-node";
            if (completed) nodeClass += " completed";
            if (active) nodeClass += " active";
            if (!unlocked) nodeClass += " locked";

            return (
              <div
                key={`node-${lvl.level}`}
                ref={active ? activeNodeRef : null}
                className={nodeClass}
                style={{ 
                  left: `${item.x}%`, 
                  top: `${item.y}px`
                }}
                onClick={() => {
                  if (unlocked) {
                    onSelectLevel(lvl);
                  }
                }}
              >
                {/* Visual Circle Button */}
                <div className="node-circle" title={lvl.levelName}>
                  {completed ? (
                    <Check size={22} className="check-icon" />
                  ) : !unlocked ? (
                    <Lock size={18} className="lock-icon" />
                  ) : lvl.level === 0 ? (
                    <BookOpen size={20} className="book-icon" />
                  ) : (
                    <Star size={20} className="star-icon" />
                  )}
                </div>

                {/* Level Tag/Label */}
                <div className="node-label-card">
                  <span className="node-title">
                    {lvl.level === 0 ? "Giriş" : lvl.subCategory}
                  </span>
                  {lvl.level > 0 && (
                    <span className="node-details">
                      Seviye {lvl.level}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Static Footer Statistics */}
      <footer className="app-footer">
        <div className="stat-box">
          <span className="stat-value">%{progressPercent}</span>
          <span className="stat-desc">Ezber İlerlemesi</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </footer>
    </div>
  );
}
