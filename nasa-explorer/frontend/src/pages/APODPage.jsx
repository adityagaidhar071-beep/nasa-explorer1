import React, { useState } from 'react';
import { apodApi } from '../utils/api';
import useFetch from '../hooks/useFetch';
import { LoadingState, ErrorState } from '../components/StateComponents';

const APODPage = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [viewMode, setViewMode] = useState('today'); // today | gallery | search

  const todayFetch = useFetch(() => apodApi.getToday(), [], { immediate: viewMode === 'today' });
  const galleryFetch = useFetch(() => apodApi.getGallery(), [], { immediate: false });
  const searchFetch = useFetch(() => apodApi.getByDate(selectedDate), [selectedDate], { immediate: false });

  const handleViewChange = (mode) => {
    setViewMode(mode);
    if (mode === 'gallery' && !galleryFetch.data) galleryFetch.refetch();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedDate) searchFetch.refetch();
  };

  const renderHero = (apod) => (
    <div style={{ animation: 'fadeInUp 0.6s ease forwards' }}>
      <div style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        marginBottom: '28px',
        border: '1px solid var(--border)',
        boxShadow: '0 0 60px rgba(41, 121, 255, 0.15)',
      }}>
        {apod.media_type === 'image' ? (
          <img
            src={apod.hdurl || apod.url}
            alt={apod.title}
            style={{
              width: '100%',
              maxHeight: '600px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          <div style={{ position: 'relative', paddingBottom: '56.25%', background: '#000' }}>
            <iframe
              src={apod.url}
              title={apod.title}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
              allowFullScreen
            />
          </div>
        )}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(to top, rgba(4,5,13,0.97) 0%, rgba(4,5,13,0.6) 60%, transparent 100%)',
          padding: '40px 28px 28px',
        }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
            <span className="badge badge-blue">APOD</span>
            <span className="badge badge-amber" style={{ fontFamily: 'var(--font-mono)' }}>{apod.date}</span>
            {apod.copyright && <span className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>© {apod.copyright.trim()}</span>}
          </div>
          <h1 style={{ fontSize: 'clamp(18px, 3vw, 28px)', fontWeight: 800, marginBottom: '8px', lineHeight: 1.2 }}>
            {apod.title}
          </h1>
        </div>
      </div>

      <div className="card" style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span style={{ color: 'var(--accent-cyan)', fontSize: '12px' }}>◆</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Explanation</span>
        </div>
        <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', fontSize: '15px' }}>{apod.explanation}</p>
      </div>
    </div>
  );

  const renderGallery = (items) => (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px',
      }}>
        {items.map((item, i) => (
          <div key={item.date} className="card" style={{
            overflow: 'hidden',
            cursor: 'pointer',
            animation: `fadeInUp ${0.3 + i * 0.05}s ease forwards`,
            opacity: 0,
            animationFillMode: 'forwards',
          }}
            onClick={() => { setSelectedDate(item.date); setViewMode('search'); searchFetch.refetch(item.date); }}
          >
            {item.media_type === 'image' ? (
              <img
                src={item.url}
                alt={item.title}
                style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <div style={{ height: '180px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
                🎥
              </div>
            )}
            <div style={{ padding: '14px 16px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent-cyan)', marginBottom: '4px' }}>{item.date}</div>
              <h3 style={{ fontSize: '13px', fontWeight: 600, lineHeight: 1.4, color: 'var(--text-primary)' }}>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: '88px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-blue)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            NASA · Astronomy Picture of the Day
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Picture of the <span style={{ color: 'var(--accent-blue)' }} className="glow-text">Universe</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '15px', maxWidth: '520px' }}>
            Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer.
          </p>
        </div>

        {/* View toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', flexWrap: 'wrap' }}>
          {[
            { mode: 'today', label: '✦ Today' },
            { mode: 'gallery', label: '◈ Gallery' },
            { mode: 'search', label: '◉ By Date' },
          ].map(({ mode, label }) => (
            <button
              key={mode}
              className={`btn ${viewMode === mode ? 'btn-active' : 'btn-ghost'}`}
              onClick={() => handleViewChange(mode)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Date search */}
        {viewMode === 'search' && (
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
            <input
              type="date"
              className="input"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              min="1995-06-16"
              style={{ flex: 1, maxWidth: 220 }}
            />
            <button type="submit" className="btn btn-primary" disabled={!selectedDate}>
              → Fetch
            </button>
          </form>
        )}

        {/* Content */}
        {viewMode === 'today' && (
          todayFetch.loading ? <LoadingState message="Fetching today's cosmic wonder..." /> :
          todayFetch.error ? <ErrorState message={todayFetch.error} onRetry={todayFetch.refetch} /> :
          todayFetch.data ? renderHero(todayFetch.data) : null
        )}

        {viewMode === 'gallery' && (
          galleryFetch.loading ? <LoadingState message="Loading the cosmos gallery..." /> :
          galleryFetch.error ? <ErrorState message={galleryFetch.error} onRetry={galleryFetch.refetch} /> :
          galleryFetch.data ? renderGallery(galleryFetch.data) :
          <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '60px' }}>Click Gallery to load</div>
        )}

        {viewMode === 'search' && (
          searchFetch.loading ? <LoadingState message="Traveling through time..." /> :
          searchFetch.error ? <ErrorState message={searchFetch.error} onRetry={searchFetch.refetch} /> :
          searchFetch.data ? renderHero(searchFetch.data) :
          <div style={{
            textAlign: 'center',
            padding: '60px',
            color: 'var(--text-dim)',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
          }}>
            Select a date (Jun 16, 1995 → today) and press Fetch
          </div>
        )}
      </div>
    </div>
  );
};

export default APODPage;
