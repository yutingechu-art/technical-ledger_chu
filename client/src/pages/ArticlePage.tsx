/*
 * ArticlePage.tsx — Technical Ledger
 * Renders a single article with full markdown content
 * Design: Clean engineering document layout
 */

import { Link } from 'wouter';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import type { Article } from '@/lib/articles';

interface ArticlePageProps {
  article: Article;
  backPath: string;
  backLabel: string;
}

export default function ArticlePage({ article, backPath, backLabel }: ArticlePageProps) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F5F7' }}>

      {/* Page header */}
      <div style={{
        padding: 'clamp(3.5rem, 8vw, 1.75rem) clamp(1rem, 5vw, 2.5rem) 1.5rem',
        borderBottom: '1px solid #E5E7EB',
        backgroundColor: '#FFFFFF'
      }}>
        {/* Back navigation */}
        <Link href={backPath}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            marginBottom: '1.25rem',
            cursor: 'pointer',
            color: '#6B7280',
            transition: 'color 0.15s'
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#FF5733'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#6B7280'}
          >
            <ArrowLeft size={14} />
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6875rem',
              letterSpacing: '0.05em'
            }}>
              {backLabel}
            </span>
          </div>
        </Link>

        {/* Section tag */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.875rem'
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            fontWeight: 700,
            color: '#FF5733',
            letterSpacing: '0.12em',
            textTransform: 'uppercase'
          }}>
            {article.section} / {article.sectionLabel}
          </span>
        </div>

        {/* Article title */}
        <h1 style={{
          fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(1.375rem, 3vw, 1.875rem)',
          color: '#1A2B3C',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          marginBottom: article.subtitle ? '0.625rem' : '1rem',
          maxWidth: '760px'
        }}>
          {article.title}
        </h1>

        {/* Subtitle */}
        {article.subtitle && (
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: '#6B7280',
            letterSpacing: '0.02em',
            marginBottom: '1rem'
          }}>
            {article.subtitle}
          </div>
        )}

        {/* Meta row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          {/* Tags */}
          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
            {article.tags.map(tag => (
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

          <span style={{ height: '12px', width: '1px', backgroundColor: '#E5E7EB' }} />

          {/* Last updated */}
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.5625rem',
            color: '#9CA3AF',
            letterSpacing: '0.08em'
          }}>
            LAST UPDATED: {article.lastUpdated}
          </span>
        </div>
      </div>

      {/* Article content */}
      <div style={{
        maxWidth: '760px',
        margin: '0 auto',
        padding: 'clamp(1.5rem, 5vw, 2.5rem) clamp(1rem, 5vw, 2.5rem) 4rem',
      }}>
        <MarkdownRenderer content={article.content} />
      </div>

      {/* Article footer */}
      <div style={{
        borderTop: '1px solid #E5E7EB',
        padding: '1.5rem 2.5rem',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <Link href={backPath}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            cursor: 'pointer',
            color: '#6B7280',
            transition: 'color 0.15s',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.6875rem',
            letterSpacing: '0.05em'
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#FF5733'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#6B7280'}
          >
            <ArrowLeft size={14} />
            返回 {backLabel}
          </div>
        </Link>

        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.5625rem',
          color: '#9CA3AF',
          letterSpacing: '0.08em'
        }}>
          LAST UPDATED: {article.lastUpdated}
        </div>
      </div>
    </div>
  );
}
