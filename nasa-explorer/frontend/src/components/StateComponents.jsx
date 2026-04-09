import React from 'react';

export const LoadingState = ({ message = 'Loading data from NASA...' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '300px',
    gap: '20px',
  }}>
    <div style={{ position: 'relative' }}>
      <div className="spinner" style={{ width: 48, height: 48 }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
      }}>🛸</div>
    </div>
    <p style={{
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-mono)',
      fontSize: '13px',
      animation: 'pulse-glow 2s ease infinite',
    }}>{message}</p>
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
    gap: '16px',
  }}>
    <div className="error-box" style={{ maxWidth: 480, width: '100%', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', gap: '12px' }}>
      <span style={{ fontSize: '28px' }}>⚠️</span>
      <p>{message || 'Failed to load data'}</p>
      {onRetry && (
        <button className="btn btn-ghost" onClick={onRetry} style={{ marginTop: '4px' }}>
          ↺ Try Again
        </button>
      )}
    </div>
  </div>
);

export const EmptyState = ({ message = 'No data found', icon = '🔭' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
    gap: '12px',
    color: 'var(--text-dim)',
  }}>
    <span style={{ fontSize: '40px' }}>{icon}</span>
    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{message}</p>
  </div>
);
