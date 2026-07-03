import React, { useState, useMemo } from 'react';
import { Shuffle } from 'lucide-react';
import { getLevels, ESMA_DATA, AR_NAMES } from '../data/esmaData';

// Tirmidhi Order mapping list
const tirmidhiOrder = [
  "Hû", "Allah", "Rahmân", "Rahîm", "Melik", "Kuddûs", "Selâm", "Mumin", "Müheymin", "Azîz", "Cebbâr",
  "Mütekebbir", "Hâlik", "Bâri’", "Musavvir", "Gaffar", "Kahhâr", "Vehhab", "Rezzâk", "Fettah", "Alîm",
  "Kābiz", "Bâsıt", "Hafid", "Râfi‘", "Muiz", "Muzil", "Semî‘", "Basir", "Hakem", "Adl",
  "Latif", "Habîr", "Halim", "Azîm", "Gafur", "Şekur", "Alî", "Kebîr", "Hafîz", "Mukīt",
  "Hasib", "Celîl", "Kerîm", "Rakib", "Mucib", "Vâsi‘", "Hakîm", "Vedud", "Mecîd", "Bâis",
  "Şehîd", "Hak", "Vekîl", "Kavî", "Metîn", "Veli", "Hamîd", "Muhsî", "Mübdî’", "Muîd",
  "Muhyî", "Mümît", "Hay", "Kayyûm", "Vâcid", "Mâcid", "Vâhid", "Samed", "Kādîr", "Muktedir",
  "Mukaddim", "Muahhir", "Evvel", "Âhir", "Zâhir", "Bâtın", "Vâlî", "Müteâlî", "Ber", "Tevvab",
  "Muntakim", "Afüv", "Raûf", "Mâlikü’l-Mülk", "Zü’l-Celâli ve’l-İkrâm", "Muksit", "Câmi‘", "Ganî", "Muğnî", "Mânî‘",
  "Dâr (Zâr)", "Nâfi‘", "Nûr", "Hadi", "Bedî‘", "Bâkī", "Vâris", "Reşîd", "Sabur"
];

export default function DictionaryPage({ completedLevels = {} }) {
  const [activeFilter, setActiveFilter] = useState('tirmizi'); // 'tirmizi', 'ezberlediklerim', 'zati', 'esref', 'mahlukat'
  const [shuffledList, setShuffledList] = useState(null);

  // 1. Flatten all names from ESMA_DATA and inject "Hû"
  const allNames = useMemo(() => {
    const list = [];
    
    // Add Hû
    list.push({
      name: "Hû",
      meaning: "O (Mutlak ve eşsiz varlık).",
      category: "Zâtî İsimler",
      subcategory: "Hû ve Allah"
    });

    ESMA_DATA.hierarchical.forEach(cat => {
      cat.subcategories.forEach(sub => {
        sub.items.forEach(item => {
          // Avoid duplicate
          if (list.some(el => el.name === item.name)) return;
          list.push({
            ...item,
            category: cat.category,
            subcategory: sub.subcategory
          });
        });
      });
    });

    return list;
  }, []);

  // Compute set of completed names
  const completedNamesSet = useMemo(() => {
    const set = new Set();
    const levels = getLevels();
    levels.forEach(lvl => {
      if (completedLevels[lvl.level]) {
        lvl.items.forEach(item => {
          set.add(item.name);
        });
      }
    });
    return set;
  }, [completedLevels]);

  // 2. Filter & Sort list based on activeFilter
  const processedNames = useMemo(() => {
    if (shuffledList) return shuffledList;

    let filtered = [...allNames];

    if (activeFilter === 'ezberlediklerim') {
      filtered = filtered.filter(item => completedNamesSet.has(item.name));
    } else if (activeFilter === 'zati') {
      filtered = filtered.filter(item => item.category === "Zâtî İsimler");
    } else if (activeFilter === 'esref') {
      filtered = filtered.filter(item => item.category === "İnsanla İlgili İsimler");
    } else if (activeFilter === 'mahlukat') {
      filtered = filtered.filter(item => item.category === "Kevnî İsimler");
    }

    // Sort by Tirmidhi Order
    filtered.sort((a, b) => {
      const idxA = tirmidhiOrder.indexOf(a.name);
      const idxB = tirmidhiOrder.indexOf(b.name);
      const posA = idxA !== -1 ? idxA : 999;
      const posB = idxB !== -1 ? idxB : 999;
      return posA - posB;
    });

    return filtered;
  }, [allNames, activeFilter, shuffledList, completedNamesSet]);

  // Handle filter change
  const handleFilterChange = (filterType) => {
    setActiveFilter(filterType);
    setShuffledList(null); // Reset shuffle
  };

  // Shuffle current filtered list
  const handleShuffle = () => {
    const arr = [...processedNames];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setShuffledList(arr);
  };

  return (
    <div className="page-container dictionary-page-layout">
      {/* Filter Bar with Shuffle */}
      <div className="dictionary-filter-bar">
        <button 
          onClick={handleShuffle}
          className="icon-btn shuffle-btn" 
          title="Karıştır"
        >
          <Shuffle size={18} />
        </button>

        <div className="filter-chips-scroll">
          <button 
            className={`filter-chip ${activeFilter === 'tirmizi' ? 'active' : ''}`}
            onClick={() => handleFilterChange('tirmizi')}
          >
            Tırmizi Sıralama
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'ezberlediklerim' ? 'active' : ''}`}
            onClick={() => handleFilterChange('ezberlediklerim')}
          >
            Ezberlediklerim
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'zati' ? 'active' : ''}`}
            onClick={() => handleFilterChange('zati')}
          >
            Zati
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'esref' ? 'active' : ''}`}
            onClick={() => handleFilterChange('esref')}
          >
            Eşref-i Mahlukat'a
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'mahlukat' ? 'active' : ''}`}
            onClick={() => handleFilterChange('mahlukat')}
          >
            Mahlukata
          </button>
        </div>
      </div>

      {/* Main List */}
      <main className="page-content scrollable">
        {processedNames.length === 0 ? (
          <div className="empty-state" style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <span style={{ fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>
              {activeFilter === 'ezberlediklerim' 
                ? "Henüz tamamlanmış bir seviyeniz bulunmadığı için ezberlenmiş esmâ gösterilemiyor." 
                : "Listelenecek esmâ bulunamadı."}
            </span>
          </div>
        ) : (
          <div className="day-card">
            {processedNames.map((item, index) => {
              const arName = AR_NAMES[item.name] || item.name;

              // Styling based on category (always emerald green)
              const badgeClass = "chip-rahmani";

              return (
                <div 
                  key={`${item.name}-${index}`}
                  className="name-item dictionary-item"
                  style={{ cursor: 'default' }}
                >
                  <div className="name-info-col">
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span className="dictionary-index">{index + 1}.</span>
                      <h3 className="dictionary-name-title">{item.name}</h3>
                    </div>
                    <span className="meaning-question" style={{ fontSize: '0.9rem', marginTop: '2px' }}>
                      {item.meaning}
                    </span>
                    <div className="chips-container">
                      {item.subcategory && (
                        <span className={`name-chip ${badgeClass}`}>{item.subcategory}</span>
                      )}
                      {item.kelam && (
                        <span className={`name-chip ${badgeClass}`}>{item.kelam}</span>
                      )}
                      {item.tecelli && (
                        <span className={`name-chip ${badgeClass}`}>{item.tecelli}</span>
                      )}
                    </div>
                  </div>
                  <div className="name-arabic-col">
                    <div className="arabic-reveal-box">
                      <span className="arabic-char">{arName}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
