import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Products } from './components/Products';
import { DashboardPreview } from './components/DashboardPreview';
import { Comparison } from './components/Comparison';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LiveChat } from './components/LiveChat';
import { SupportModal } from './components/SupportModal';

const App: React.FC = () => {
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Products />
        <DashboardPreview />
        <Comparison />
        <Stats />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <LiveChat onOpenSupport={() => setIsSupportOpen(true)} />
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
};

export default App;
