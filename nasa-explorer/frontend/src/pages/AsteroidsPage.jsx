import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ScatterController,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Scatter } from 'react-chartjs-2';
import { neowsApi } from '../utils/api';
import useFetch from '../hooks/useFetch';
import { LoadingState, ErrorState } from '../components/StateComponents';

ChartJS.register(CategoryScale, LinearScale, BarElement, ScatterController, PointElement, LineElement, Tooltip, Legend);

const formatKm = (n) => {
  if (!n) return 'N/A';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M km`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K km`;
  return `${n.toFixed(0)} km`;
};

const formatSpeed = (n) => n ? `${Math.round(n).toLocaleString()} km/h` : 'N/A';

const AsteroidsPage = () => {
  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 6 * 86400000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(weekAgo);
  const [endDate, setEndDate] = useState(today);
  const [activeView, setActiveView] = useState('list'); // list | velocity | size
  const [hazardFilter, setHazardFilter] = useState('all');

  const { data, loading, error, refetch } = useFetch(
    () => neowsApi.getFeed(startDate, endDate),
    [],
    { immediate: true }
  );

  const handleSearch = (e) => {
    e.preventDefault();
    refetch();
  };

  const neos = data?.neos || [];
  const filteredNeos = hazardFilter === 'all' ? neos
    : hazardFilter === 'hazardous' ? neos.filter(n => n.is_potentially_hazardous)
    : neos.filter(n => !n.is_potentially_hazardous);

  const hazardousCount = neos.filter(n => n.is_potentially_hazardous).length;

  // Chart data — velocity distribution
  const velocityChartData = {
    labels: filteredNeos.slice(0, 20).map(n => n.name.replace(/[()]/g, '')),
    datasets: [{
      label: 'Velocity (km/h)',
      data: filteredNeos.slice(0, 20).map(n => Math.round(n.relative_velocity_kmh)),
      backgroundColor: filteredNeos.slice(0, 20).map(n =>
        n.is_potentially_hazardous ? 'rgba(255, 23, 68, 0.7)' : 'rgba(41, 121, 255, 0.7)'
      ),
      borderColor: filteredNeos.slice(0, 20).map(n =>
        n.is_potentially_hazardous ? '#ff1744' : '#2979ff'
      ),
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  // Scatter — size vs distance
  const scatterData = {
    datasets: [
      {
        label: 'Hazardous',
        data: neos.filter(n => n.is_potentially_hazardous).map(n => ({
          x: n.miss_distance_km / 1_000_000,
          y: ((n.diameter_min_km + n.diameter_max_km) / 2) * 1000,
        })),
        backgroundColor: 'rgba(255, 23, 68, 0.65)',
        pointRadius: 6,
        pointHoverRadius: 9,
      },
      {
        label: 'Safe',
        data: neos.filter(n => !n.is_potentially_hazardous).map(n => ({
          x: n.miss_distance_km / 1_000_000,
          y: ((n.diameter_min_km + n.diameter_max_km) / 2) * 1000,
        })),
        backgroundColor: 'rgba(41, 121, 255, 0.55)',
        pointRadius: 5,
        pointHoverRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#8892b0', font: { family: 'Space Mono' } } },
      tooltip: { titleFont: { family: 'Syne' }, bodyFont: { family: 'Space Mono' } },
    },
    scales: {
      x: { ticks: { color: '#8892b0', font: { family: 'Space Mono', size: 10 }, maxRotation: 45 }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { ticks: { color: '#8892b0', font: { family: 'Space Mono', size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
    },
  };

  const scatterOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#8892b0', font: { family: 'Space Mono' } } },
      tooltip: {
        callbacks: {
          label: (ctx) => [`Distance: ${ctx.parsed.x.toFixed(2)}M km`, `Size: ${ctx.parsed.y.toFixed(1)} m`],
        },
        titleFont: { family: 'Syne' },
        bodyFont: { family: 'Space Mono' },
      },
    },
    scales: {
      x: { title: { display: true, text: 'Miss Distance (Million km)', color: '#8892b0' }, ticks: { color: '#8892b0', font: { family: 'Space Mono', size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { title: { display: true, text: 'Estimated Size (metres)', color: '#8892b0' }, ticks: { color: '#8892b0', font: { family: 'Space Mono', size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
    },
  };

  return (
    <div style={{ paddingTop: '88px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent-blue)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            NASA · Near Earth Object Web Service
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Asteroid <span style={{ color: 'var(--accent-red)' }}>Tracker</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '15px', maxWidth: '520px' }}>
            Track near-Earth objects, visualise approach distances, velocities, and hazard classifications from NASA's NeoWs database.
          </p>
        </div>

        {/* Date filter */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '6px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Start Date</label>
            <input type="date" className="input" value={startDate} onChange={e => setStartDate(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '6px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>End Date</label>
            <input type="date" className="input" value={endDate} onChange={e => setEndDate(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ background: 'var(--accent-red)' }}>
            → Scan Skies
          </button>
        </form>

        {loading ? (
          <LoadingState message="Scanning near-Earth space..." />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : neos.length > 0 ? (
          <>
            {/* Summary Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '28px' }}>
              {[
                { label: 'Total Objects', value: data.element_count, icon: '☄️', color: 'var(--accent-cyan)' },
                { label: 'Hazardous', value: hazardousCount, icon: '⚠️', color: 'var(--accent-red)' },
                { label: 'Safe', value: neos.length - hazardousCount, icon: '✅', color: 'var(--accent-green)' },
                { label: 'Closest', value: formatKm(neos[0]?.miss_distance_km), icon: '🎯', color: 'var(--accent-amber)' },
              ].map(stat => (
                <div key={stat.label} className="card" style={{ padding: '16px', textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '6px' }}>{stat.icon}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* View Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {[
                { id: 'list', label: '◈ Object List' },
                { id: 'velocity', label: '◉ Velocity Chart' },
                { id: 'scatter', label: '✦ Size vs Distance' },
              ].map(({ id, label }) => (
                <button
                  key={id}
                  className={`btn ${activeView === id ? 'btn-active' : 'btn-ghost'}`}
                  onClick={() => setActiveView(id)}
                >
                  {label}
                </button>
              ))}

              {/* Hazard filter only on list view */}
              {activeView === 'list' && (
                <select
                  className="select"
                  value={hazardFilter}
                  onChange={e => setHazardFilter(e.target.value)}
                  style={{ marginLeft: 'auto' }}
                >
                  <option value="all">All Objects</option>
                  <option value="hazardous">Hazardous Only</option>
                  <option value="safe">Safe Only</option>
                </select>
              )}
            </div>

            {/* List View */}
            {activeView === 'list' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filteredNeos.map((neo, i) => (
                  <div
                    key={neo.id}
                    className="card"
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      gap: '16px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      animation: `fadeInUp ${0.1 + i * 0.03}s ease forwards`,
                      opacity: 0,
                      animationFillMode: 'forwards',
                      borderColor: neo.is_potentially_hazardous ? 'rgba(255,23,68,0.2)' : undefined,
                    }}
                  >
                    <div style={{ flexShrink: 0, fontSize: '20px' }}>
                      {neo.is_potentially_hazardous ? '☄️' : '🪨'}
                    </div>
                    <div style={{ flex: 1, minWidth: '180px' }}>
                      <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>{neo.name}</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <span className={`badge ${neo.is_potentially_hazardous ? 'badge-red' : 'badge-blue'}`}>
                          {neo.is_potentially_hazardous ? '⚠ Hazardous' : '✓ Safe'}
                        </span>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
                          {neo.date}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: '8px 24px', textAlign: 'right' }}>
                      {[
                        { label: 'Miss Distance', value: formatKm(neo.miss_distance_km) },
                        { label: 'Velocity', value: formatSpeed(neo.relative_velocity_kmh) },
                        { label: 'Diameter', value: neo.diameter_max_km ? `~${(((neo.diameter_min_km + neo.diameter_max_km) / 2) * 1000).toFixed(0)}m` : 'N/A' },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{value}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>{label}</div>
                        </div>
                      ))}
                    </div>
                    <a href={neo.nasa_jpl_url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '12px', padding: '7px 12px', flexShrink: 0 }}>
                      JPL →
                    </a>
                  </div>
                ))}
              </div>
            )}

            {/* Velocity Chart */}
            {activeView === 'velocity' && (
              <div className="card" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '20px', fontSize: '16px' }}>Velocity Comparison — Top 20 Objects</h3>
                <Bar data={velocityChartData} options={{ ...chartOptions, indexAxis: 'y' }} height={400} />
                <p style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                  <span style={{ color: 'var(--accent-red)' }}>■</span> Potentially hazardous &nbsp;
                  <span style={{ color: 'var(--accent-blue)' }}>■</span> Non-hazardous
                </p>
              </div>
            )}

            {/* Scatter Chart */}
            {activeView === 'scatter' && (
              <div className="card" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '8px', fontSize: '16px' }}>Size vs Miss Distance</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Each point represents one NEO. Closer to the left = nearer approach. Higher = larger object.
                </p>
                <Scatter data={scatterData} options={scatterOptions} />
              </div>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
            Select a date range and click Scan Skies
          </div>
        )}
      </div>
    </div>
  );
};

export default AsteroidsPage;
