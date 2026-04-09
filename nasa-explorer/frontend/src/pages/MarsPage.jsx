import React, { useState } from 'react';
import { marsApi } from '../utils/api';
import useFetch from '../hooks/useFetch';
import { LoadingState, ErrorState, EmptyState } from '../components/StateComponents';

const ROVERS = [
  { id: 'curiosity', name: 'Curiosity', status: 'active', landed: 'Aug 6, 2012', emoji: '🤖' },
  { id: 'perseverance', name: 'Perseverance', status: 'active', landed: 'Feb 18, 2021', emoji: '🔬' },
  { id: 'opportunity', name: 'Opportunity', status: 'complete', landed: 'Jan 25, 2004', emoji: '⚡' },
  { id: 'spirit', name: 'Spirit', status: 'complete', landed: 'Jan 4, 2004', emoji: '👻' },
];

const CAMERAS = {
  curiosity: [
    { id: 'fhaz', label: 'Front Hazard' },
    { id: 'rhaz', label: 'Rear Hazard' },
    { id: 'mast', label: 'Mast' },
    { id: 'chemcam', label: 'ChemCam' },
    { id: 'navcam', label: 'Navigation' },
    { id: 'mahli', label: 'MAHLI' },
  ],
  perseverance: [
    { id: 'navcam_left', label: 'Nav Left' },
    { id: 'navcam_right', label: 'Nav Right' },
    { id: 'mcz_left', label: 'Mastcam-Z Left' },
    { id: 'mcz_right', label: 'Mastcam-Z Right' },
    { id: 'front_hazcam_left_a', label: 'Front Haz Left' },
    { id: 'rear_hazcam_left', label: 'Rear Haz Left' },
  ],
  opportunity: [
    { id: 'fhaz', label: 'Front Hazard' },
    { id: 'rhaz', label: 'Rear Hazard' },
    { id: 'navcam', label: 'Navigation' },
    { id: 'pancam', label: 'Panoramic' },
  ],
  spirit: [
    { id: 'fhaz', label: 'Front Hazard' },
    { id: 'rhaz', label: 'Rear Hazard' },
    { id: 'navcam', label: 'Navigation' },
    { id: 'pancam', label: 'Panoramic' },
  ],
};

const DEFAULT_SOLS = { curiosity: 1000, perseverance: 200, opportunity: 500, spirit: 500 };

const MarsPage = () => {
  const [selectedRover, setSelectedRover] = useState('curiosity');
  const [selectedCamera, setSelectedCamera] = useState('');
  const [sol, setSol] = useState(DEFAULT_SOLS['curiosity']);
  const [lightboxImg, setLightboxImg] = useState(null);

  const { data, loading, error, refetch } = useFetch(
    () => marsApi.getPhotos({ rover: selectedRover, sol, camera: selectedCamera || undefined }),
    [],
    { immediate: true }
  );

  const manifestFetch = useFetch(
    () => marsApi.getManifest(selectedRover),
    [selectedRover],
    { immediate: true }
  );

  const handleRoverChange = (roverId) => {
    setSelectedRover(roverId);
    setSelectedCamera('');
    setSol(DEFAULT_SOLS[roverId]);
  };

  const handleSearch = () => {
    refetch();
  };

  const photos = data?.photos || [];
  const manifest = manifestFetch.data;

  return (
    <div style={{ paddingTop: '88px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-blue)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            NASA · Mars Exploration Program
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Mars <span style={{ color: '#ff6b35' }}>Rover</span> Photos
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '15px', maxWidth: '520px' }}>
            Browse raw images captured by NASA's Mars rovers — a photographic chronicle of another world.
          </p>
        </div>

        {/* Rover Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '28px' }}>
          {ROVERS.map(rover => (
            <button
              key={rover.id}
              onClick={() => handleRoverChange(rover.id)}
              style={{
                background: selectedRover === rover.id ? 'rgba(255, 107, 53, 0.12)' : 'var(--bg-card)',
                border: `1px solid ${selectedRover === rover.id ? 'rgba(255, 107, 53, 0.5)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                padding: '14px 16px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s ease',
                color: 'var(--text-primary)',
              }}
            >
              <div style={{ fontSize: '22px', marginBottom: '6px' }}>{rover.emoji}</div>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '2px' }}>{rover.name}</div>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span className={`badge ${rover.status === 'active' ? 'badge-green' : 'badge-amber'}`}>
                  {rover.status}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-dim)', marginTop: '4px' }}>
                Landed {rover.landed}
              </div>
            </button>
          ))}
        </div>

        {/* Manifest Stats */}
        {manifest && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '12px',
            marginBottom: '24px',
          }}>
            {[
              { label: 'Total Photos', value: manifest.total_photos?.toLocaleString(), icon: '📸' },
              { label: 'Max Sol', value: manifest.max_sol?.toLocaleString(), icon: '☀️' },
              { label: 'Mission Status', value: manifest.status, icon: '📡' },
              { label: 'Launch Date', value: manifest.launch_date, icon: '🚀' },
            ].map(stat => (
              <div key={stat.label} className="card" style={{ padding: '14px 16px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>{stat.icon}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 700, color: '#ff6b35' }}>{stat.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="card" style={{ padding: '20px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '6px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sol (Martian Day)</label>
              <input
                type="number"
                className="input"
                value={sol}
                onChange={e => setSol(parseInt(e.target.value) || 0)}
                min="0"
                max={manifest?.max_sol || 9999}
                style={{ width: '140px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '6px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Camera</label>
              <select
                className="select"
                value={selectedCamera}
                onChange={e => setSelectedCamera(e.target.value)}
                style={{ minWidth: '160px' }}
              >
                <option value="">All Cameras</option>
                {(CAMERAS[selectedRover] || []).map(cam => (
                  <option key={cam.id} value={cam.id}>{cam.label}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" onClick={handleSearch} style={{ background: '#ff6b35' }}>
              → Search Photos
            </button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <LoadingState message={`Downloading images from ${selectedRover}...`} />
        ) : error ? (
          <ErrorState message={error} onRetry={handleSearch} />
        ) : photos.length === 0 ? (
          <EmptyState message={`No photos found for ${selectedRover} on Sol ${sol}`} icon="🔭" />
        ) : (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                Showing <span style={{ color: '#ff6b35', fontWeight: 700 }}>{photos.length}</span> photos · Sol {sol}
              </p>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '12px',
            }}>
              {photos.slice(0, 48).map((photo, i) => (
                <div
                  key={photo.id}
                  className="card"
                  style={{
                    overflow: 'hidden',
                    cursor: 'pointer',
                    animation: `fadeInUp ${0.2 + (i % 12) * 0.04}s ease forwards`,
                    opacity: 0,
                    animationFillMode: 'forwards',
                  }}
                  onClick={() => setLightboxImg(photo)}
                >
                  <img
                    src={photo.img_src}
                    alt={`Mars photo by ${photo.rover?.name}`}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                  />
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-dim)' }}>
                      {photo.camera?.full_name} · {photo.earth_date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '900px', width: '100%' }}>
            <img
              src={lightboxImg.img_src}
              alt="Mars"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', display: 'block', maxHeight: '70vh', objectFit: 'contain' }}
            />
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{lightboxImg.camera?.full_name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  {lightboxImg.rover?.name} · Sol {lightboxImg.sol} · {lightboxImg.earth_date}
                </div>
              </div>
              <button
                className="btn btn-ghost"
                onClick={() => setLightboxImg(null)}
              >
                ✕ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarsPage;
