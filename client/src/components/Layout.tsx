/*
 * Layout.tsx — Technical Ledger
 * Main layout wrapper: Sidebar (fixed left) + Main content area
 * Handles mobile responsive sidebar toggle
 */

import { useState, useEffect } from 'react';
import Sidebar, { MobileMenuButton } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close sidebar on route change (via window location)
  useEffect(() => {
    setMobileOpen(false);
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileToggle={() => setMobileOpen(prev => !prev)}
      />

      {/* Mobile hamburger */}
      <MobileMenuButton
        onClick={() => setMobileOpen(prev => !prev)}
        isOpen={mobileOpen}
      />

      {/* Main content */}
      <main
        className="main-content"
        style={{ flex: 1, minWidth: 0 }}
      >
        {children}
      </main>
    </div>
  );
}
