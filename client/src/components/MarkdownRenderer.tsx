/*
 * MarkdownRenderer.tsx — Technical Ledger
 * Renders markdown content with engineering documentation styling
 * Uses react-markdown + remark-gfm for GFM support (tables, strikethrough, etc.)
 */

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const components: Components = {
  // Custom table rendering
  table: ({ children }) => (
    <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead style={{ backgroundColor: '#1A2B3C', color: '#FFFFFF' }}>
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th style={{
      padding: '0.625rem 1rem',
      textAlign: 'left',
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      fontSize: '0.8125rem',
      letterSpacing: '0.03em',
      textTransform: 'uppercase',
      color: '#FFFFFF',
      whiteSpace: 'nowrap'
    }}>
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td style={{
      padding: '0.625rem 1rem',
      color: '#1D1D1F',
      borderBottom: '1px solid #E5E7EB',
      fontSize: '0.9rem',
      lineHeight: 1.6
    }}>
      {children}
    </td>
  ),
  tr: ({ children }) => (
    <tr style={{ transition: 'background-color 0.15s' }}>
      {children}
    </tr>
  ),

  // Code blocks
  code: ({ className, children, ...props }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.8125rem',
            backgroundColor: '#EEF0F3',
            color: '#1A2B3C',
            padding: '0.125rem 0.375rem',
            borderRadius: '3px'
          }}
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code
        className={className}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.8125rem',
          lineHeight: 1.6
        }}
        {...props}
      >
        {children}
      </code>
    );
  },

  pre: ({ children }) => (
    <pre style={{
      backgroundColor: '#1A2B3C',
      borderRadius: '4px',
      padding: '1.25rem',
      overflowX: 'auto',
      margin: '1.5rem 0',
      border: '1px solid rgba(255,255,255,0.08)'
    }}>
      {children}
    </pre>
  ),

  // Blockquote
  blockquote: ({ children }) => (
    <blockquote style={{
      borderLeft: '3px solid #FF5733',
      padding: '0.75rem 1.25rem',
      margin: '1.5rem 0',
      backgroundColor: 'rgba(255, 87, 51, 0.04)',
      color: '#374151',
      fontStyle: 'italic'
    }}>
      {children}
    </blockquote>
  ),

  // Links
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      style={{
        color: '#FF5733',
        textDecoration: 'underline',
        textUnderlineOffset: '3px',
        transition: 'opacity 0.15s'
      }}
    >
      {children}
    </a>
  ),

  // Headings
  h1: ({ children }) => (
    <h1 style={{
      fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
      fontWeight: 800,
      fontSize: '1.875rem',
      color: '#1A2B3C',
      marginTop: '2.5rem',
      marginBottom: '1rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.2
    }}>
      {children}
    </h1>
  ),

  h2: ({ children }) => (
    <h2 style={{
      fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
      fontWeight: 700,
      fontSize: '1.375rem',
      color: '#1A2B3C',
      marginTop: '2.5rem',
      marginBottom: '0.75rem',
      paddingBottom: '0.5rem',
      borderBottom: '1px solid #E5E7EB',
      letterSpacing: '-0.01em'
    }}>
      {children}
    </h2>
  ),

  h3: ({ children }) => (
    <h3 style={{
      fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
      fontWeight: 700,
      fontSize: '1.125rem',
      color: '#1A2B3C',
      marginTop: '2rem',
      marginBottom: '0.5rem'
    }}>
      {children}
    </h3>
  ),

  h4: ({ children }) => (
    <h4 style={{
      fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
      fontWeight: 600,
      fontSize: '1rem',
      color: '#374151',
      marginTop: '1.5rem',
      marginBottom: '0.5rem'
    }}>
      {children}
    </h4>
  ),

  // Lists
  ul: ({ children }) => (
    <ul style={{
      listStyle: 'none',
      paddingLeft: 0,
      marginBottom: '1.25rem'
    }}>
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol style={{
      listStyle: 'none',
      counterReset: 'ol-counter',
      paddingLeft: 0,
      marginBottom: '1.25rem'
    }}>
      {children}
    </ol>
  ),

  li: ({ children, ...props }) => {
    // Check if parent is ordered list via className or index
    return (
      <li style={{
        position: 'relative',
        paddingLeft: '1.75rem',
        marginBottom: '0.5rem',
        color: '#1D1D1F',
        lineHeight: 1.75
      }}>
        <span style={{
          position: 'absolute',
          left: 0,
          color: '#FF5733',
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.875rem'
        }}>
          —
        </span>
        {children}
      </li>
    );
  },

  // Horizontal rule
  hr: () => (
    <hr style={{
      border: 'none',
      borderTop: '1px solid #E5E7EB',
      margin: '2rem 0'
    }} />
  ),

  // Strong / emphasis
  strong: ({ children }) => (
    <strong style={{ fontWeight: 700, color: '#1A2B3C' }}>
      {children}
    </strong>
  ),

  em: ({ children }) => (
    <em style={{ fontStyle: 'italic', color: '#4B5563' }}>
      {children}
    </em>
  ),

  // Paragraph
  p: ({ children }) => (
    <p style={{
      marginBottom: '1.25rem',
      color: '#1D1D1F',
      lineHeight: 1.875
    }}>
      {children}
    </p>
  ),
};

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`article-content ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
