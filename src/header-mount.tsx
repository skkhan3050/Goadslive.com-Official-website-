import React from 'react';
import ReactDOM from 'react-dom/client';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import './index.css';

// 1. Mount Global Header
const headerContainer = document.getElementById('header-root');
if (headerContainer) {
  const root = ReactDOM.createRoot(headerContainer);
  root.render(
    <React.StrictMode>
      <Header />
    </React.StrictMode>
  );
}

// 2. Mount Modern Hero Section on Home Page
const heroContainer = document.getElementById('hero-root');
if (heroContainer) {
  const heroRoot = ReactDOM.createRoot(heroContainer);
  heroRoot.render(
    <React.StrictMode>
      <Hero />
    </React.StrictMode>
  );
}

