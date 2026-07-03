import React, { useState, useEffect } from 'react';
import ProgressMap from './components/ProgressMap';
import StudyPage from './components/StudyPage';
import IntroPage from './components/IntroPage';
import DictionaryPage from './components/DictionaryPage';
import ProfilePage from './components/ProfilePage';
import { getLevels } from './data/esmaData';
import NetworkPage from './components/NetworkPage';
import { Compass, BookOpen, User, Users } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState({ type: 'map' });
  const [completedLevels, setCompletedLevels] = useState({});
  const levels = getLevels();

  // Load progress on mount
  useEffect(() => {
    try {
      const savedCompleted = localStorage.getItem('esma_completed_levels');
      if (savedCompleted) {
        setCompletedLevels(JSON.parse(savedCompleted));
      } else {
        // Migration from legacy names progress
        const legacyNames = localStorage.getItem('esma_memorized');
        const introCompleted = localStorage.getItem('esma_intro_completed') === 'true';
        const initialCompleted = {};
        
        if (introCompleted) {
          initialCompleted[0] = true;
        }
        
        if (legacyNames) {
          const namesMap = JSON.parse(legacyNames);
          levels.forEach(lvl => {
            if (lvl.level > 0 && lvl.items.length > 0) {
              const allItemsMemorized = lvl.items.every(item => !!namesMap[item.name]);
              if (allItemsMemorized) {
                initialCompleted[lvl.level] = true;
              }
            }
          });
        }
        
        if (Object.keys(initialCompleted).length > 0) {
          localStorage.setItem('esma_completed_levels', JSON.stringify(initialCompleted));
          setCompletedLevels(initialCompleted);
        }
      }
    } catch (e) {
      console.error('Failed to load progress', e);
    }
  }, []);

  // Calculate statistics (excluding Intro level 0)
  const completedStudyLevelsCount = levels.filter(lvl => lvl.level > 0 && completedLevels[lvl.level]).length;
  const totalStudyLevels = levels.length - 1;
  const progressPercent = totalStudyLevels > 0 ? Math.round((completedStudyLevelsCount / totalStudyLevels) * 100) : 0;

  // Select level from map
  const handleSelectLevel = (lvl) => {
    if (lvl.level === 0) {
      setActiveView({ type: 'intro' });
    } else {
      setActiveView({ type: 'study', levelObj: lvl });
    }
  };

  // Complete introduction
  const handleCompleteIntro = () => {
    setCompletedLevels(prev => {
      const updated = { ...prev, 0: true };
      localStorage.setItem('esma_completed_levels', JSON.stringify(updated));
      return updated;
    });
    setActiveView({ type: 'map' });
  };

  // Complete study level
  const handleCompleteLevel = (lvl) => {
    setCompletedLevels(prev => {
      const updated = { ...prev, [lvl.level]: true };
      localStorage.setItem('esma_completed_levels', JSON.stringify(updated));
      return updated;
    });

    // Success notice and navigation back
    setTimeout(() => {
      if (lvl.level === levels.length - 1) {
        alert('Tebrikler! Ezber yolculuğundaki tüm seviyeleri başarıyla tamamladınız.');
      }
      setActiveView({ type: 'map' });
    }, 300);
  };

  // Reset all progress
  const handleResetProgress = () => {
    if (window.confirm('Tüm ezber ilerlemenizi sıfırlamak istediğinizden emin misiniz?')) {
      setCompletedLevels({});
      localStorage.removeItem('esma_completed_levels');
      localStorage.removeItem('esma_memorized');
      localStorage.removeItem('esma_intro_completed');
      setActiveView({ type: 'map' });
    }
  };

  // Simple view routing
  const renderView = () => {
    switch (activeView.type) {
      case 'intro':
        return (
          <IntroPage 
            onBack={() => setActiveView({ type: 'map' })} 
            onComplete={handleCompleteIntro} 
          />
        );
        
      case 'study':
        const lvl = activeView.levelObj;
        return (
          <StudyPage
            level={lvl.level}
            levelName={lvl.levelName}
            subCategory={lvl.subCategory}
            mainCategory={lvl.mainCategory}
            names={lvl.items}
            onCompleteLevel={() => handleCompleteLevel(lvl)}
            onBack={() => setActiveView({ type: 'map' })}
          />
        );
        
      case 'dictionary':
        return <DictionaryPage completedLevels={completedLevels} />;

      case 'profile':
        return <ProfilePage onResetProgress={handleResetProgress} />;

      case 'network':
        return <NetworkPage />;

      case 'map':
      default:
        return (
          <ProgressMap
            completedLevels={completedLevels}
            onSelectLevel={handleSelectLevel}
            progressPercent={progressPercent}
          />
        );
    }
  };

  const showBottomBar = activeView.type === 'map' || activeView.type === 'dictionary' || activeView.type === 'network' || activeView.type === 'profile';

  return (
    <div className="app-main-layout" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {renderView()}
      </div>
      {showBottomBar && (
        <div className="bottom-bar">
          <button 
            className={`bottom-bar-btn ${activeView.type === 'network' ? 'active' : ''}`}
            onClick={() => setActiveView({ type: 'network' })}
          >
            <Users size={20} />
            <span>Ağım</span>
          </button>
          <button 
            className={`bottom-bar-btn ${activeView.type === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveView({ type: 'profile' })}
          >
            <User size={20} />
            <span>Profil</span>
          </button>
          <button 
            className={`bottom-bar-btn ${activeView.type === 'dictionary' ? 'active' : ''}`}
            onClick={() => setActiveView({ type: 'dictionary' })}
          >
            <BookOpen size={20} />
            <span>Kütüphanem</span>
          </button>
          <button 
            className={`bottom-bar-btn ${activeView.type === 'map' ? 'active' : ''}`}
            onClick={() => setActiveView({ type: 'map' })}
          >
            <Compass size={20} />
            <span>Keşfet</span>
          </button>
        </div>
      )}
    </div>
  );
}

