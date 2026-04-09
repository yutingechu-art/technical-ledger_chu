/*
 * Home.tsx — Technical Ledger Homepage
 * Design: Precision Instrument Dashboard
 * Layout: Hero section + 6 topic cards in asymmetric grid
 * No dates shown, only "Last Updated" metadata
 */

import { Link } from 'wouter';
import { ArrowRight, ExternalLink } from 'lucide-react';
import TopicCard, { type TopicCardData } from '@/components/TopicCard';
import { ALL_ARTICLES } from '@/lib/articles';

// Convert articles to TopicCardData
const FEATURED_CARDS: TopicCardData[] = ALL_ARTICLES.map(article => ({
  id: article.id,
  section: article.section,
  sectionLabel: article.sectionLabel,
  title: article.title,
  subtitle: article.subtitle,
  tags: article.tags,
  excerpt: article.excerpt,
  lastUpdated: article.lastUpdated,
  path: `${article.sectionPath}/${article.id}`,
}));

const SECTION_OVERVIEW = [
  {
    number: '01',
    label: '技術解構',
    sublabel: 'Technical Ledger',
    description: '深度分析技術邊界，直擊商業化痛點',
    path: '/technical',
    count: 2,
  },
  {
    number: '02',
    label: '產業觀察',
    sublabel: 'Field Reports',
    description: '展會觀察與市場缺口的第一手筆記',
    path: '/field',
    count: 2,
  },
  {
    number: '03',
    label: '工作系統',
    sublabel: 'Logic & Tools',
    description: 'AI 工具整合與專案管理的實務邏輯',
    path: '/tools',
    count: 2,
  },
];

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F5F7' }}>

      {/* ===== HERO SECTION ===== */}
      <div style={{
        padding: 'clamp(4rem, 8vw, 3.5rem) clamp(1rem, 5vw, 2.5rem) 2.5rem',
        borderBottom: '1px solid #E5E7EB',
        backgroundColor: '#F5F5F7',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          background: 'linear-gradient(135deg, transparent 60%, rgba(26,43,60,0.03) 100%)',
          pointerEvents: 'none'
        }} />

        {/* Eyebrow */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.25rem'
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            fontWeight: 700,
            color: '#FF5733',
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}>
            TECHNICAL LEDGER
          </span>
          <span style={{ height: '1px', width: '40px', backgroundColor: '#FF5733', opacity: 0.4 }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            color: '#9CA3AF',
            letterSpacing: '0.1em'
          }}>
            技術與執行存檔
          </span>
        </div>

        {/* Main title */}
        <h1 style={{
          fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
          color: '#1A2B3C',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          maxWidth: '680px',
          marginBottom: '1.25rem'
        }}>
          對技術邊界的觀察，<br />
          <span style={{ color: '#FF5733' }}>與產業實務的邏輯拆解</span>
        </h1>

        {/* Description */}
        <p style={{
          fontFamily: "'Noto Sans TC', sans-serif",
          fontSize: '1rem',
          color: '#4B5563',
          lineHeight: 1.75,
          maxWidth: '560px',
          marginBottom: '2rem'
        }}>
          採用「專題卷宗」結構。核心問題不是「技術能做什麼」，
          而是「在什麼市場條件下，這項技術的邊際成本低於現有解決方案」。
        </p>

        {/* Section quick links */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {SECTION_OVERVIEW.map(section => (
            <Link key={section.number} href={section.path}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0.875rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = '#FF5733';
                (e.currentTarget as HTMLElement).style.backgroundColor = '#FFFAF9';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = '#E5E7EB';
                (e.currentTarget as HTMLElement).style.backgroundColor = '#FFFFFF';
              }}
              >
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  color: '#FF5733'
                }}>
                  {section.number}
                </span>
                <span style={{
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: '#1A2B3C'
                }}>
                  {section.label}
                </span>
                <ArrowRight size={12} style={{ color: '#9CA3AF' }} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ===== SECTION OVERVIEW STRIP ===== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        borderBottom: '1px solid #E5E7EB'
      }}>
        {SECTION_OVERVIEW.map((section, i) => (
          <Link key={section.number} href={section.path}>
            <div style={{
              padding: '1.25rem 2rem',
              borderRight: i < 2 ? '1px solid #E5E7EB' : 'none',
              cursor: 'pointer',
              transition: 'background-color 0.15s',
              backgroundColor: '#FFFFFF'
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#FAFAFA';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#FFFFFF';
            }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.375rem' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: '#1A2B3C',
                  lineHeight: 1
                }}>
                  {section.number}
                </span>
                <span style={{
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  color: '#1A2B3C'
                }}>
                  {section.label}
                </span>
              </div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.5625rem',
                color: '#FF5733',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}>
                {section.sublabel}
              </div>
              <p style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontSize: '0.8125rem',
                color: '#6B7280',
                lineHeight: 1.5,
                margin: 0
              }}>
                {section.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* ===== TOPIC CARDS GRID ===== */}
      <div style={{ padding: 'clamp(1.5rem, 5vw, 2.5rem) clamp(1rem, 5vw, 2.5rem)' }}>
        {/* Section header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}>
          <h2 style={{
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontWeight: 700,
            fontSize: '0.9375rem',
            color: '#1A2B3C',
            margin: 0,
            letterSpacing: '-0.01em'
          }}>
            核心專題
          </h2>
          <span style={{ flex: 1, height: '1px', backgroundColor: '#E5E7EB' }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            color: '#9CA3AF',
            letterSpacing: '0.08em'
          }}>
            {ALL_ARTICLES.length} ENTRIES
          </span>
        </div>

        {/* Cards grid — asymmetric layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1rem'
        }}
        className="stagger-children"
        >
          {FEATURED_CARDS.map((card, i) => (
            <div
              key={card.id}
              className="animate-fade-in-up"
              style={{ opacity: 0 }}
            >
              <TopicCard card={card} featured={i === 0} />
            </div>
          ))}
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer style={{
        borderTop: '1px solid #E5E7EB',
        padding: '1.5rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.625rem',
          color: '#9CA3AF',
          letterSpacing: '0.08em'
        }}>
          JIUNN-TYNG'S TECHNICAL LEDGER · 技術與執行存檔
        </div>
        <a
          href="https://www.linkedin.com/in/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            color: '#FF5733',
            textDecoration: 'none',
            letterSpacing: '0.08em'
          }}
        >
          LINKEDIN <ExternalLink size={10} />
        </a>
      </footer>
    </div>
  );
}
