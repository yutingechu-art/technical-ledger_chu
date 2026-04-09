/*
 * SectionIndex.tsx — Technical Ledger
 * Generic section index page (used for all 3 sections)
 * Shows section header + list of articles as cards
 */

import TopicCard, { type TopicCardData } from '@/components/TopicCard';
import type { Article } from '@/lib/articles';

interface SectionIndexProps {
  number: string;
  label: string;
  sublabel: string;
  description: string;
  articles: Article[];
}

export default function SectionIndex({
  number,
  label,
  sublabel,
  description,
  articles
}: SectionIndexProps) {

  const cards: TopicCardData[] = articles.map(article => ({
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

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F5F7' }}>

      {/* Section header */}
      <div style={{
        padding: 'clamp(4rem, 8vw, 2.5rem) clamp(1rem, 5vw, 2.5rem) 2rem',
        borderBottom: '1px solid #E5E7EB',
        backgroundColor: '#FFFFFF'
      }}>
        {/* Number + label */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.875rem', marginBottom: '0.75rem' }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: '3rem',
            color: '#1A2B3C',
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}>
            {number}
          </span>
          <div>
            <h1 style={{
              fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
              fontWeight: 800,
              fontSize: '1.5rem',
              color: '#1A2B3C',
              margin: 0,
              letterSpacing: '-0.02em',
              lineHeight: 1.2
            }}>
              {label}
            </h1>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6875rem',
              color: '#FF5733',
              letterSpacing: '0.08em',
              marginTop: '0.125rem'
            }}>
              {sublabel}
            </div>
          </div>
        </div>

        <p style={{
          fontFamily: "'Noto Sans TC', sans-serif",
          fontSize: '0.9375rem',
          color: '#4B5563',
          lineHeight: 1.75,
          maxWidth: '600px',
          margin: 0
        }}>
          {description}
        </p>
      </div>

      {/* Articles list */}
      <div style={{ padding: 'clamp(1.25rem, 4vw, 2rem) clamp(1rem, 5vw, 2.5rem)' }}>
        {/* Count */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            color: '#9CA3AF',
            letterSpacing: '0.08em'
          }}>
            {articles.length} {articles.length === 1 ? 'ENTRY' : 'ENTRIES'}
          </span>
          <span style={{ flex: 1, height: '1px', backgroundColor: '#E5E7EB' }} />
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1rem'
          }}
          className="stagger-children"
        >
          {cards.map((card, i) => (
            <div
              key={card.id}
              className="animate-fade-in-up"
              style={{ opacity: 0 }}
            >
              <TopicCard card={card} featured={i === 0} />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {articles.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#9CA3AF'
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              marginBottom: '0.5rem'
            }}>
              NO ENTRIES YET
            </div>
            <div style={{
              fontFamily: "'Noto Sans TC', sans-serif",
              fontSize: '0.875rem'
            }}>
              內容準備中
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
