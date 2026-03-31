import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AnimatedSection, MorphImage, fromLeft, fromRight, fromTop, fromBottom } from '../animations';
import heroImg from '../assets/heroes/codesnap.png';
import {
  userProfile, currentSnippet, themes, aiExplanation, historySnaps
} from '../data/codesnap-data';

export default function CodeSnap() {
  const [activeThemeId, setActiveThemeId] = useState('aurora');
  const [padding, setPadding] = useState('32px');
  
  const theme = themes.find(t => t.id === activeThemeId) || themes[0];

  return (
    <div className="page-wrapper" style={{ background: '#07090f' }}>
      <div className="bg-noise" />
      <div className="bg-gradient">
        <div className="bg-orb" style={{ width: 600, height: 600, background: 'rgba(34,211,238,0.06)', top: '5%', left: '15%' }} />
        <div className="bg-orb" style={{ width: 400, height: 400, background: 'rgba(168,85,247,0.05)', bottom: '-15%', right: '5%', animationDelay: '-5s' }} />
      </div>

      <div className="page-content" style={{ padding: '20px 40px' }}>
        {/* === NAV === */}
        <AnimatedSection variants={fromTop} delay={0}>
          <nav className="nav">
            <div className="nav-brand">
              <div className="nav-icon" style={{ background: 'linear-gradient(135deg, #22d3ee, #3b82f6)' }}>📸</div>
              <span className="nav-name">CodeSnap</span>
            </div>
            <ul className="nav-links">
              <li><a href="#">Trình xem</a></li>
              <li><a href="#">Cộng đồng</a></li>
              <li><a href="#">VS Code Ext</a></li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>💻 {userProfile.platform}</span>
              <button className="nav-cta" style={{ background: 'linear-gradient(135deg, #22d3ee, #3b82f6)', color: '#fff' }}>Export Image</button>
            </div>
          </nav>
        </AnimatedSection>

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="hero-section" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.6fr 0.9fr', gap: 24, alignItems: 'start' }}>

          {/* ====== LEFT COLUMN: Settings ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedSection variants={fromLeft} delay={0.1}>
              <div className="badge" style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)', color: '#67e8f9', marginBottom: 12 }}>
                📸 Code to Image
              </div>
              <h1 className="hero-title" style={{ fontSize: '2.4rem', marginBottom: 10 }}>
                Chia sẻ code<br />
                <span style={{ background: 'linear-gradient(135deg, #22d3ee, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>đẳng cấp</span>
              </h1>
              <p className="hero-desc" style={{ fontSize: '0.85rem', maxWidth: 300, marginBottom: 0 }}>
                Biến những đoạn code thô cứng thành những tác phẩm nghệ thuật để đăng lên X, LinkedIn hoặc Dev.to.
              </p>
            </AnimatedSection>

            {/* Themes Selector */}
            <AnimatedSection variants={fromLeft} delay={0.25}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>🎨 Giao diện (Theme)</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {themes.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setActiveThemeId(t.id)}
                      style={{
                        padding: '10px 14px', borderRadius: 10, cursor: 'pointer', textAlign: 'left',
                        background: t.id === activeThemeId ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.02)',
                        border: t.id === activeThemeId ? '1px solid rgba(34,211,238,0.3)' : '1px solid transparent',
                        color: t.id === activeThemeId ? '#fff' : 'rgba(255,255,255,0.6)', transition: 'all 0.2s',
                        fontSize: '0.75rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}
                    >
                      {t.name}
                      <div style={{ width: 16, height: 16, borderRadius: '50%', background: t.bg, border: '1px solid rgba(255,255,255,0.2)' }} />
                    </button>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Settings */}
            <AnimatedSection variants={fromLeft} delay={0.35}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>⚙️ Tùy chỉnh Window</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Padding</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {['16px', '32px', '64px'].map(p => (
                        <button key={p} onClick={()=>setPadding(p)} style={{ 
                          background: padding === p ? 'rgba(34,211,238,0.2)' : 'rgba(255,255,255,0.05)', border: 'none', color: padding === p ? '#67e8f9' : '#fff',
                          fontSize: '0.65rem', padding: '4px 8px', borderRadius: 4, cursor: 'pointer' 
                        }}>{p}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Shadow Blur</span>
                    <input type="range" disabled defaultValue={50} style={{ width: 80 }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Watermark</span>
                    <div style={{ width: 32, height: 16, borderRadius: 8, background: '#22d3ee', position: 'relative' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', position: 'absolute', right: 2, top: 2 }} />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== CENTER COLUMN: Code View ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <AnimatedSection variants={fromBottom} delay={0.3} style={{ width: '100%' }}>
              <div style={{
                background: theme.bg, padding: padding, borderRadius: 24, boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
                border: theme.darkText ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.1)', transition: 'all 0.5s'
              }}>
                <div style={{
                  background: theme.darkText ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.4)', borderRadius: 12, overflow: 'hidden', backdropFilter: 'blur(10px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                }}>
                  {/* MacOS Window Header */}
                  <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: theme.darkText ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
                    </div>
                    <div style={{ margin: '0 auto', fontSize: '0.7rem', color: theme.darkText ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
                      {currentSnippet.title}
                    </div>
                  </div>

                  {/* Code Editor Body */}
                  <div style={{ padding: '20px 24px', fontSize: '0.85rem', lineHeight: '1.6', fontFamily: 'monospace' }}>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                      {currentSnippet.tokens.map((tok, i) => (
                        <span key={i} style={{ color: theme.syntax[tok.type] }}>{tok.text}</span>
                      ))}
                    </pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection variants={fromBottom} delay={0.5}>
              <div style={{ display: 'flex', gap: 12 }}>
                <button style={{ 
                  background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)',
                  padding: '10px 20px', borderRadius: 10, fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer'
                }}>📋 Copy Text</button>
                <button style={{ 
                  background: 'linear-gradient(135deg, #22d3ee, #3b82f6)', color: '#fff', border: 'none',
                  padding: '10px 20px', borderRadius: 10, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 24px rgba(34,211,238,0.2)'
                }}>💾 Tải ảnh PNG</button>
              </div>
            </AnimatedSection>
          </div>

          {/* ====== RIGHT COLUMN: Insights ====== */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
             {/* AI Explanation */}
             <AnimatedSection variants={fromRight} delay={0.2}>
              <div className="fp-card" style={{ borderColor: 'rgba(168,85,247,0.2)' }}>
                <div className="fp-card-header">
                  <span>🤖 AI Giải thích Code</span>
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: 8, color: '#e9d5ff' }}>
                  {aiExplanation.summary}
                </div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                  {aiExplanation.details.map((l, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{l}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <textarea 
                    placeholder="Hỏi AI thêm về đoạn code này..."
                    style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, color: '#fff', fontSize: '0.7rem', outline: 'none', resize: 'none' }}
                  />
                  <button style={{ width: '100%', marginTop: 6, padding: '6px', background: 'rgba(168,85,247,0.15)', color: '#d8b4fe', border: 'none', borderRadius: 6, fontSize: '0.65rem', fontWeight: 700, cursor: 'pointer' }}>Gửi AI</button>
                </div>
              </div>
            </AnimatedSection>

            {/* History */}
            <AnimatedSection variants={fromRight} delay={0.4}>
              <div className="fp-card">
                <div className="fp-card-header">
                  <span>📚 Nháp gần đây</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {historySnaps.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 8px', background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '0.9rem' }}>{h.icon}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{h.title}</span>
                      </div>
                      <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <Link to="/" className="back-link">← Quay lại</Link>
    </div>
  );
}
