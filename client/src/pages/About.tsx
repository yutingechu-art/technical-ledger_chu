/*
 * About.tsx — Section 04: 關於 / 聯絡 (Profile)
 * Includes: LinkedIn link, site architecture notes, AI tool disclosure
 */

import { ExternalLink, Linkedin } from 'lucide-react';

export default function About() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F5F7' }}>

      {/* Page header */}
      <div style={{
        padding: 'clamp(4rem, 8vw, 2.5rem) clamp(1rem, 5vw, 2.5rem) 2rem',
        borderBottom: '1px solid #E5E7EB',
        backgroundColor: '#FFFFFF'
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.875rem', marginBottom: '0.75rem' }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: '3rem',
            color: '#1A2B3C',
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}>
            04
          </span>
          <div>
            <h1 style={{
              fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
              fontWeight: 800,
              fontSize: '1.5rem',
              color: '#1A2B3C',
              margin: 0,
              letterSpacing: '-0.02em'
            }}>
              關於 / 聯絡
            </h1>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6875rem',
              color: '#FF5733',
              letterSpacing: '0.08em',
              marginTop: '0.125rem'
            }}>
              PROFILE
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '760px', padding: 'clamp(1.5rem, 5vw, 2.5rem) clamp(1rem, 5vw, 2.5rem) 4rem' }}>

        {/* Profile section */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontWeight: 700,
            fontSize: '1.125rem',
            color: '#1A2B3C',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #E5E7EB'
          }}>
            Jiunn-Tyng
          </h2>

          <p style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontSize: '1rem',
            color: '#1D1D1F',
            lineHeight: 1.875,
            marginBottom: '1.25rem'
          }}>
            專注於生醫檢測技術的商業化分析與產業策略。背景橫跨技術研發與市場開發（BD），
            核心關注點在於技術落地的結構性障礙——不是「技術能做什麼」，
            而是「在什麼市場條件下，這項技術的邊際成本低於現有解決方案」。
          </p>

          <p style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontSize: '1rem',
            color: '#1D1D1F',
            lineHeight: 1.875,
            marginBottom: '1.5rem'
          }}>
            本站的內容不追求即時性，而追求<strong style={{ color: '#1A2B3C' }}>長效性</strong>——
            每篇分析都試圖建立一個可複用的思考框架，而非對單一事件的評論。
          </p>

          {/* LinkedIn CTA */}
          <a
            href="https://www.linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              padding: '0.75rem 1.25rem',
              backgroundColor: '#1A2B3C',
              color: '#FFFFFF',
              textDecoration: 'none',
              borderRadius: '3px',
              transition: 'background-color 0.15s',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.875rem',
              fontWeight: 600
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#243548'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#1A2B3C'}
          >
            <Linkedin size={16} />
            LinkedIn 聯絡
            <ExternalLink size={13} style={{ opacity: 0.7 }} />
          </a>
        </section>

        {/* Site architecture section */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontWeight: 700,
            fontSize: '1.125rem',
            color: '#1A2B3C',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #E5E7EB'
          }}>
            本站架構
          </h2>

          {/* Tech summary box */}
          <div style={{
            backgroundColor: '#EEF0F3',
            border: '1px solid #D1D5DB',
            borderLeft: '3px solid #1A2B3C',
            borderRadius: '4px',
            padding: '1rem 1.25rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.8125rem',
            lineHeight: 1.7,
            color: '#1A2B3C',
            marginBottom: '1.5rem'
          }}>
            <div style={{ marginBottom: '0.25rem' }}>
              <span style={{ color: '#6B7280' }}>框架</span>
              {'    '}React 19 + TypeScript + Vite
            </div>
            <div style={{ marginBottom: '0.25rem' }}>
              <span style={{ color: '#6B7280' }}>樣式</span>
              {'    '}Tailwind CSS 4 + 自訂 CSS 設計系統
            </div>
            <div style={{ marginBottom: '0.25rem' }}>
              <span style={{ color: '#6B7280' }}>路由</span>
              {'    '}Wouter (輕量 client-side routing)
            </div>
            <div style={{ marginBottom: '0.25rem' }}>
              <span style={{ color: '#6B7280' }}>Markdown</span>
              {' '}react-markdown + remark-gfm
            </div>
            <div style={{ marginBottom: '0.25rem' }}>
              <span style={{ color: '#6B7280' }}>部署</span>
              {'    '}Cloudflare Pages (靜態部署)
            </div>
            <div>
              <span style={{ color: '#6B7280' }}>字體</span>
              {'    '}Inter + Noto Sans TC + JetBrains Mono
            </div>
          </div>

          <p style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontSize: '1rem',
            color: '#1D1D1F',
            lineHeight: 1.875,
            marginBottom: '1.25rem'
          }}>
            本站從設計到開發，全程使用 AI 工具（Manus / Claude / Cursor）獨立完成。
            設計理念參考「精密儀器面板」美學：深色側邊欄作為導航系統，
            冷灰主區域作為內容畫布，工程橘作為唯一彩色點綴。
          </p>

          <p style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontSize: '1rem',
            color: '#1D1D1F',
            lineHeight: 1.875
          }}>
            所有內容以 Markdown 格式撰寫，直接儲存在程式碼中，無需資料庫。
            這個設計選擇反映了一個原則：<strong style={{ color: '#1A2B3C' }}>工具應該服務於內容，而非反過來</strong>。
          </p>
        </section>

        {/* Design philosophy */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontWeight: 700,
            fontSize: '1.125rem',
            color: '#1A2B3C',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #E5E7EB'
          }}>
            內容原則
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              {
                title: '無日期設計',
                desc: '全站不顯示發布時間，只顯示「最後更新」。內容的價值不應由發布時間決定。'
              },
              {
                title: '批判性優先',
                desc: '每篇分析都試圖找出技術或市場論述中的結構性矛盾，而非重複既有觀點。'
              },
              {
                title: '框架可複用',
                desc: '分析框架比結論更重要。好的框架在不同技術、不同市場中都能適用。'
              },
              {
                title: '長效性設計',
                desc: '避免對單一事件的即時評論，專注於可以持續數年有效的結構性分析。'
              }
            ].map(item => (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px'
                }}
              >
                <span style={{
                  color: '#FF5733',
                  fontWeight: 700,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '1rem',
                  flexShrink: 0,
                  marginTop: '0.125rem'
                }}>
                  —
                </span>
                <div>
                  <div style={{
                    fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9375rem',
                    color: '#1A2B3C',
                    marginBottom: '0.25rem'
                  }}>
                    {item.title}
                  </div>
                  <div style={{
                    fontFamily: "'Noto Sans TC', sans-serif",
                    fontSize: '0.875rem',
                    color: '#4B5563',
                    lineHeight: 1.6
                  }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 style={{
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontWeight: 700,
            fontSize: '1.125rem',
            color: '#1A2B3C',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #E5E7EB'
          }}>
            聯絡方式
          </h2>

          <p style={{
            fontFamily: "'Noto Sans TC', sans-serif",
            fontSize: '1rem',
            color: '#1D1D1F',
            lineHeight: 1.875,
            marginBottom: '1.5rem'
          }}>
            如果您對生醫檢測技術的商業化、產業策略或 PM/BD 職能有興趣交流，
            歡迎透過 LinkedIn 聯繫。
          </p>

          <a
            href="https://www.linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.625rem',
              color: '#FF5733',
              textDecoration: 'none',
              fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
              fontSize: '0.9375rem',
              fontWeight: 600,
              borderBottom: '1px solid rgba(255,87,51,0.3)',
              paddingBottom: '0.125rem',
              transition: 'border-color 0.15s'
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = '#FF5733'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,87,51,0.3)'}
          >
            LinkedIn Profile
            <ExternalLink size={14} />
          </a>
        </section>
      </div>
    </div>
  );
}
