import React, { useState } from 'react';
import { epicApi } from '../utils/api';
import useFetch from '../hooks/useFetch';
import { LoadingState, ErrorState } from '../components/StateComponents';

const EarthPage = () => {
  const [imageType, setImageType] = useState('natural');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [imgLoaded, setImgLoaded] = useState({});

  const { data, loading, error, refetch } = useFetch(
    () => epicApi.getLatest(imageType),
    [imageType],
    { immediate: true }
  );

  const images = data || [];

  const handleTypeChange = (type) => {
    setImageType(type);
    setImgLoaded({});
  };

  return (
    <div style={{ paddingTop: '88px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-blue)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            NASA · Earth Polychromatic Imaging Camera
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Earth from <span style={{ color: 'var(--accent-cyan)' }}>Deep Space</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '15px', maxWidth: '600px' }}>
            Full-disc imagery of Earth captured by the EPIC camera aboard NOAA's DSCOVR spacecraft, orbiting at the L1 Lagrange point — 1.5 million km from Earth.
          </p>
        </div>

        {/* Type Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', alignItems: 'center', flexWrap: 'wrap' }}>
          {[
            { id: 'natural', label: '🌍 Natural Colour' },
            { id: 'enhanced', label: '🔬 Enhanced Colour' },
          ].map(({ id, label }) => (
            <button
              key={id}
              className={`btn ${imageType === id ? 'btn-active' : 'btn-ghost'}`}
              onClick={() => handleTypeChange(id)}
              style={imageType === id ? { borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)', background: 'rgba(0,229,255,0.1)' } : {}}
            >
              {label}
            </button>
          ))}

          <div style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-dim)' }}>
            {images.length > 0 && `${images.length} images · ${images[0]?.date?.split(' ')[0]}`}
          </div>
        </div>

        {/* Context info */}
        <div className="card" style={{
          padding: '16px 20px',
          marginBottom: '28px',
          display: 'flex',
          gap: '24px',
          alignItems: 'center',
          flexWrap: 'wrap',
          borderColor: 'rgba(0,229,255,0.15)',
        }}>
          {[
            { icon: '🛸', label: 'Spacecraft', value: 'DSCOVR' },
            { icon: '📡', label: 'Camera', value: 'EPIC (Earth Polychromatic Imaging Camera)' },
            { icon: '📍', label: 'Orbit Point', value: 'L1 Lagrange (~1.5M km from Earth)' },
            { icon: '🔄', label: 'Cadence', value: 'Images every ~2 hours' },
          ].map(({ icon, label, value }) => (
            <div key={label} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '20px' }}>{icon}</span>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                <div style={{ fontSize: '13px', fontWeight: 600 }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Image grid */}
        {loading ? (
          <LoadingState message="Receiving imagery from deep space..." />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}>
            {images.map((img, i) => (
              <div
                key={img.identifier}
                className="card"
                onClick={() => setLightboxImg(img)}
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  animation: `fadeInUp ${0.2 + i * 0.05}s ease forwards`,
                  opacity: 0,
                  animationFillMode: 'forwards',
                  position: 'relative',
                }}
              >
                {/* Loading placeholder */}
                {!imgLoaded[img.identifier] && (
                  <div style={{
                    height: '260px',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <div className="spinner" />
                  </div>
                )}
                <img
                  src={img.thumb_url}
                  alt={img.caption || 'Earth from EPIC'}
                  onLoad={() => setImgLoaded(prev => ({ ...prev, [img.identifier]: true }))}
                  style={{
                    width: '100%',
                    height: '260px',
                    objectFit: 'cover',
                    display: imgLoaded[img.identifier] ? 'block' : 'none',
                    transition: 'transform 0.3s ease',
                  }}
                  loading="lazy"
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(4,5,13,0.9) 0%, transparent 60%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '14px',
                  opacity: 0,
                  transition: 'opacity 0.2s ease',
                }}
                  className="card-overlay"
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent-cyan)' }}>
                    {img.date?.split(' ')[1]}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {img.centroid_coordinates ? `${img.centroid_coordinates.lat?.toFixed(1)}°, ${img.centroid_coordinates.lon?.toFixed(1)}°` : ''}
                  </div>
                </div>
                <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>
                    {img.date?.split(' ')[0]}
                  </div>
                  {img.centroid_coordinates && (
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>
                      Centre: {img.centroid_coordinates.lat?.toFixed(2)}°N, {img.centroid_coordinates.lon?.toFixed(2)}°E
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.95)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '100%', textAlign: 'center' }}>
            <img
              src={lightboxImg.image_url}
              alt="Earth EPIC"
              style={{
                width: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: '50%',
                boxShadow: '0 0 80px rgba(0, 229, 255, 0.25), 0 0 200px rgba(41,121,255,0.1)',
              }}
            />
            <div style={{ marginTop: '20px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent-cyan)', marginBottom: '4px' }}>
                {lightboxImg.date}
              </div>
              {lightboxImg.caption && (
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 16px' }}>
                  {lightboxImg.caption}
                </p>
              )}
              <button className="btn btn-ghost" onClick={() => setLightboxImg(null)}>
                ✕ Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .card:hover .card-overlay { opacity: 1 !important; }
      `}</style>
    </div>
  );
};

export default EarthPage;
