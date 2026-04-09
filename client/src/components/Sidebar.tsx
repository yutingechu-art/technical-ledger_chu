/*
 * Sidebar.tsx — Technical Ledger Navigation
 * Design: Deep Oxford Blue (#1A2B3C) sidebar with Safety Orange (#FF5733) active indicators
 * Layout: Fixed left sidebar, 240px wide on desktop, slide-in drawer on mobile
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';

interface NavItem {
  number: string;
  label: string;
  sublabel: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { number: '01', label: '技術解構', sublabel: 'Technical Ledger', path: '/technical' },
  { number: '02', label: '產業觀察', sublabel: 'Field Reports', path: '/field' },
  { number: '03', label: '工作系統', sublabel: 'Logic & Tools', path: '/tools' },
  { number: '04', label: '關於 / 聯絡', sublabel: 'Profile', path: '/about' },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileToggle: () => void;
}

export default function Sidebar({ mobileOpen, onMobileToggle }: SidebarProps) {
  const [location] = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onMobileToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}
        style={{ backgroundColor: '#1A2B3C' }}
      >
        {/* Logo / Site Identity */}
        <div style={{ padding: '1.75rem 1.25rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Link href="/" onClick={() => mobileOpen && onMobileToggle()}>
            <div style={{ cursor: 'pointer' }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.625rem',
                fontWeight: 700,
                color: '#FF5733',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '0.375rem'
              }}>
                TECHNICAL LEDGER
              </div>
              <div style={{
                fontFamily: "'Inter', 'Noto Sans TC', sans-serif",
                fontSize: '0.9375rem',
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.3,
                letterSpacing: '-0.01em'
              }}>
                Jiunn-Tyng
              </div>
              <div style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 400,
                color: '#6B8BA4',
                marginTop: '0.125rem'
              }}>
                技術與執行存檔
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, paddingTop: '0.75rem' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.5625rem',
            fontWeight: 700,
            color: '#3D5A73',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '0.5rem 1.25rem 0.375rem'
          }}>
            NAVIGATION
          </div>

          {NAV_ITEMS.map((item) => {
            const isActive = location === item.path ||
              (item.path !== '/' && location.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => mobileOpen && onMobileToggle()}
              >
                <div
                  className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="sidebar-nav-number">{item.number}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontFamily: "'Noto Sans TC', 'Inter', sans-serif",
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? '#FFFFFF' : '#8FA3B8',
                      lineHeight: 1.3,
                      transition: 'color 0.15s'
                    }}>
                      {item.label}
                    </div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.625rem',
                      color: isActive ? 'rgba(255,87,51,0.8)' : '#3D5A73',
                      letterSpacing: '0.05em',
                      marginTop: '0.0625rem',
                      transition: 'color 0.15s'
                    }}>
                      {item.sublabel}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{
          padding: '1rem 1.25rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.5625rem',
            color: '#3D5A73',
            letterSpacing: '0.08em',
            lineHeight: 1.6
          }}>
            <div>LAST UPDATED</div>
            <div style={{ color: '#6B8BA4', marginTop: '0.125rem' }}>2025 Q2</div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* Mobile hamburger button */
export function MobileMenuButton({ onClick, isOpen }: { onClick: () => void; isOpen: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'fixed',
        top: '1rem',
        left: '1rem',
        zIndex: 60,
        width: '40px',
        height: '40px',
        backgroundColor: '#1A2B3C',
        border: 'none',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
      }}
      className="md:hidden"
      aria-label="Toggle navigation"
    >
      {isOpen ? (
        <X size={18} color="#FFFFFF" />
      ) : (
        <Menu size={18} color="#FFFFFF" />
      )}
    </button>
  );
}
