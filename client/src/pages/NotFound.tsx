import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F5F5F7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '480px', width: '100%' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.625rem',
          fontWeight: 700,
          color: '#FF5733',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '1rem'
        }}>
          ERROR / 404
        </div>

        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          fontSize: '6rem',
          color: '#1A2B3C',
          lineHeight: 1,
          letterSpacing: '-0.04em',
          marginBottom: '1rem',
          opacity: 0.15
        }}>
          404
        </div>

        <h1 style={{
          fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
          fontWeight: 700,
          fontSize: '1.375rem',
          color: '#1A2B3C',
          marginBottom: '0.75rem',
          letterSpacing: '-0.01em'
        }}>
          頁面不存在
        </h1>

        <p style={{
          fontFamily: "'Noto Sans TC', sans-serif",
          fontSize: '0.9375rem',
          color: '#4B5563',
          lineHeight: 1.75,
          marginBottom: '2rem'
        }}>
          您請求的頁面不存在或已被移除。請返回首頁或使用左側導航瀏覽其他內容。
        </p>

        <div style={{
          backgroundColor: '#EEF0F3',
          border: '1px solid #D1D5DB',
          borderLeft: '3px solid #1A2B3C',
          borderRadius: '4px',
          padding: '0.875rem 1.125rem',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.75rem',
          lineHeight: 1.6,
          color: '#6B7280',
          marginBottom: '1.5rem'
        }}>
          <div>STATUS: 404 Not Found</div>
          <div>ACTION: Navigate to valid route</div>
        </div>

        <Link href="/">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.625rem 1.125rem',
            backgroundColor: '#1A2B3C',
            color: '#FFFFFF',
            borderRadius: '3px',
            cursor: 'pointer',
            fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
            fontSize: '0.875rem',
            fontWeight: 600
          }}>
            <ArrowLeft size={14} />
            返回首頁
          </div>
        </Link>
      </div>
    </div>
  );
}
