import React from 'react';
import { RotateCcw, User, Palette, LogIn, ShoppingBag, MessageSquare } from 'lucide-react';

export default function ProfilePage({ onResetProgress }) {
  return (
    <div className="page-container profile-page-layout">
      <main className="page-content scrollable" style={{ padding: '24px' }}>
        <div className="day-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
          
          {/* User Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '2px solid var(--border-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-gold)'
            }}>
              <User size={36} />
            </div>

            <div style={{ textAlign: 'center', width: '100%' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', color: 'var(--text-primary)' }}>Misafir Kullanıcı</h3>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>İlerlemeniz tarayıcınızda kalıcı olarak saklanır.</p>
            </div>
          </div>

          {/* Passive Menu Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '20px' }}>
            
            <button 
              className="btn btn-secondary-glow" 
              style={{ justifyContent: 'flex-start', opacity: 0.6, cursor: 'not-allowed' }}
              disabled
            >
              <Palette size={18} />
              <span>Tema Seçimi (Yakında)</span>
            </button>

            <button 
              className="btn btn-secondary-glow" 
              style={{ justifyContent: 'flex-start', opacity: 0.6, cursor: 'not-allowed' }}
              disabled
            >
              <LogIn size={18} />
              <span>Kayıt Ol / Giriş Yap (Yakında)</span>
            </button>

            <button 
              className="btn btn-secondary-glow" 
              style={{ justifyContent: 'flex-start', opacity: 0.6, cursor: 'not-allowed' }}
              disabled
            >
              <ShoppingBag size={18} />
              <span>Cep Kitabı Sipariş Et (Yakında)</span>
            </button>

            <button 
              className="btn btn-secondary-glow" 
              style={{ justifyContent: 'flex-start', opacity: 0.6, cursor: 'not-allowed' }}
              disabled
            >
              <MessageSquare size={18} />
              <span>İletişime Geç (Yakında)</span>
            </button>

          </div>

          {/* Reset Progress Action */}
          <div style={{ marginTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '20px' }}>
            <button 
              onClick={onResetProgress} 
              className="btn btn-danger"
              style={{ width: '100%' }}
            >
              <RotateCcw size={16} />
              <span>Ezber İlerlemesini Sıfırla</span>
            </button>
          </div>

        </div>

        {/* Footer Plain Text Metadata */}
        <div style={{ 
          marginTop: '30px', 
          textAlign: 'center', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px',
          color: 'var(--text-secondary)',
          fontSize: '0.75rem',
          opacity: 0.6
        }}>
          <span>Kaynak: https://islamansiklopedisi.org.tr/esma-i-husna</span>
          <span>#milliteknolojihamlesi | IGD</span>
        </div>
      </main>
    </div>
  );
}
