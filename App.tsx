import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen text-gray-800 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}