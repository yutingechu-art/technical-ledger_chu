/*
 * TopicCard.tsx — Technical Ledger
 * Design: White card with left orange border on hover, engineering tag system
 * Used on homepage and section index pages
 */

import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export interface TopicCardData {
  id: string;
  section: string;       // e.g. "01"
  sectionLabel: string;  // e.g. "技術解構"
  title: string;
  subtitle?: string;
  tags: string[];
  excerpt: string;
  lastUpdated: string;
  path: string;
}

interface TopicCardProps {
  card: TopicCardData;
  featured?: boolean;
}

export default function TopicCard({ card, featured = false }: TopicCardProps) {
  return (
    <Link href={card.path}>
      <div
        className="topic-card"
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}
      >
        {/* Section tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            fontWeight: 700,
            color: '#FF5733',
            letterSpacing: '0.12em',
            textTransform: 'uppercase'
          }}>
            {card.section} / {card.sectionLabel}
          </span>
          <span style={{
            height: '1px',
            flex: 1,
            backgroundColor: '#E5E7EB'
          }} />
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
          fontWeight: featured ? 800 : 700,
          fontSize: featured ? '1.25rem' : '1.0625rem',
          color: '#1A2B3C',
          lineHeight: 1.3,
          letterSpacing: '-0.01em',
          margin: 0
        }}>
          {card.title}
        </h3>

        {/* Subtitle */}
        {card.subtitle && (
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.6875rem',
            color: '#6B7280',
            letterSpacing: '0.03em'
          }}>
            {card.subtitle}
          </div>
        )}

        {/* Excerpt */}
        <p style={{
          fontFamily: "'Noto Sans TC', sans-serif",
          fontSize: '0.875rem',
          color: '#4B5563',
          lineHeight: 1.7,
          margin: 0,
          flex: 1,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {card.excerpt}
        </p>

        {/* Footer: tags + arrow */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '0.75rem',
          borderTop: '1px solid #F3F4F6'
        }}>
          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
            {card.tags.map(tag => (
              <span
                key={tag}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.5625rem',
                  fontWeight: 700,
                  color: '#6B7280',
                  backgroundColor: '#F3F4F6',
                  padding: '0.1875rem 0.5rem',
                  borderRadius: '2px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <ArrowRight
            size={14}
            style={{ color: '#FF5733', flexShrink: 0, marginLeft: '0.5rem' }}
          />
        </div>
      </div>
    </Link>
  );
}
