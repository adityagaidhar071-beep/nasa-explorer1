import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import Navbar from './components/Navbar';
import APODPage from './pages/APODPage';
import MarsPage from './pages/MarsPage';
import AsteroidsPage from './pages/AsteroidsPage';
import EarthPage from './pages/EarthPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<APODPage />} />
          <Route path="/mars" element={<MarsPage />} />
          <Route path="/asteroids" element={<AsteroidsPage />} />
          <Route path="/earth" element={<EarthPage />} />
          <Route path="*" element={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '12px' }}>
              <span style={{ fontSize: '60px' }}>🌌</span>
              <h1 style={{ fontSize: '32px', fontWeight: 800 }}>404 — Lost in Space</h1>
              <a href="/" style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>← Return to Earth</a>
            </div>
          } />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
