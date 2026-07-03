import React from 'react';
import { ArrowLeft, BookOpen, Sparkles, User, Globe } from 'lucide-react';

export default function IntroPage({ onBack, onComplete }) {
  return (
    <div className="page-container intro-page-layout">
      <header className="page-header">
        <button onClick={onBack} className="icon-btn" title="Haritaya Dön">
          <ArrowLeft size={18} />
        </button>
        <span className="header-title">Giriş Rehberi</span>
        <div style={{ width: 38 }}></div> {/* Spacer */}
      </header>

      <main className="page-content scrollable">
        <div className="intro-hero">
          <div className="hero-glow-icon">
            <BookOpen size={40} className="gold-text" />
          </div>
          <h1>Esmâ-i Hüsna Portalı</h1>
          <p className="hero-subtitle">Yapısal Tasnif Matrisi ile Ezber ve Tefekkür Yolculuğu</p>
        </div>

        <div className="intro-sections">
          <div className="intro-card">
            <div className="intro-card-icon zati-icon">
              <Sparkles size={20} />
            </div>
            <div className="intro-card-body">
              <h3>1. Zâtî İsimler</h3>
              <p>Allah'ın mutlak zatına ve birliğine işaret eden isimlerdir. Varlığın özünü idrak etmenin ilk adımıdır. <strong>Hû & Allah</strong> ile başlar, <strong>Rahmânî</strong> ve <strong>Zâtî</strong> tecellilerle devam eder.</p>
            </div>
          </div>

          <div className="intro-card">
            <div className="intro-card-icon esref-icon">
              <User size={20} />
            </div>
            <div className="intro-card-body">
              <h3>2. İnsanî İsimler</h3>
              <p>İnsanın ahlakî gelişimine, adalet ve merhamet duygularına temas eden isimlerdir. Karakterin olgunlaşması ve kalbin arınması bu mertebededir.</p>
            </div>
          </div>

          <div className="intro-card">
            <div className="intro-card-icon mahlukat-icon">
              <Globe size={20} />
            </div>
            <div className="intro-card-body">
              <h3>3. Kevnî İsimler</h3>
              <p>Fiziksel evreni, yaratılış sırlarını ve ilahî iradenin dış dünyadaki tecellilerini temaşa etme mertebesidir. Yaratılış nizamındaki izleri okuma safhasıdır.</p>
            </div>
          </div>
        </div>

        <div className="intro-instructions">
          <h3>Ezber Usulü</h3>
          <ul>
            <li>Haritadaki her seviye belirli sayıda mukaddes esmâdan oluşur.</li>
            <li>Esmâların anlamlarını tefekkür edin; Arapça yazılış ve okunuşlarına odaklanın.</li>
            <li>Ezberlediğiniz esmânın üzerine tıklayarak Arapçasını açabilir veya gizleyebilirsiniz.</li>
            <li>"Seviyeyi Tamamla" butonuna bastığınızda o bölüm tamamlanır ve bir sonraki seviye açılır.</li>
          </ul>
        </div>
      </main>

      <footer className="page-footer-action">
        <button onClick={onComplete} className="btn btn-primary btn-complete">
          Yolculuğa Başla
        </button>
      </footer>
    </div>
  );
}
