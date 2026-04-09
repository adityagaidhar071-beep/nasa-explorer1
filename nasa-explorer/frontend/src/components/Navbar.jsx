import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/', label: 'APOD', icon: '✦' },
  { path: '/mars', label: 'Mars', icon: '◉' },
  { path: '/asteroids', label: 'Asteroids', icon: '◈' },
  { path: '/earth', label: 'Earth', icon: '◎' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(4, 5, 13, 0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, #2979ff, #00e5ff)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px',
          boxShadow: '0 0 16px rgba(41, 121, 255, 0.4)',
        }}>🛸</div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '16px', letterSpacing: '-0.02em' }}>
          COSMOS<span style={{ color: 'var(--accent-blue)' }}>X</span>
        </span>
      </div>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', gap: '4px' }} className="desktop-nav">
        {NAV_LINKS.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(41, 121, 255, 0.12)' : 'transparent',
              border: `1px solid ${isActive ? 'rgba(41, 121, 255, 0.3)' : 'transparent'}`,
              transition: 'all 0.2s ease',
            })}
          >
            <span style={{ fontSize: '10px' }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </div>

      {/* NASA badge */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: 'var(--text-dim)',
        letterSpacing: '0.08em',
      }} className="desktop-nav">
        POWERED BY <span style={{ color: 'var(--accent-blue)' }}>NASA API</span>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          fontSize: '20px',
        }}
        className="mobile-menu-btn"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          background: 'rgba(8, 12, 26, 0.98)',
          backdropFilter: 'blur(16px)',
          padding: '16px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}>
          {NAV_LINKS.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                color: isActive ? 'var(--accent-blue)' : 'var(--text-primary)',
                background: isActive ? 'rgba(41, 121, 255, 0.1)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              })}
            >
              <span>{icon}</span>{label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
