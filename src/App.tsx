import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Services } from './pages/Services';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { QuickInquiryModal } from './components/QuickInquiryModal';
import { WhatsAppButton } from './components/WhatsAppButton';

// Helper component to scroll to top on route navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

export default function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProductForInquiry, setSelectedProductForInquiry] = useState<string>('');

  const handleOpenInquiry = (productName?: string) => {
    setSelectedProductForInquiry(productName || '');
    setInquiryModalOpen(true);
  };

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-theme-canvas text-theme-body selection:bg-theme-primary selection:text-white transition-colors duration-300">
          <Navbar 
            onOpenInquiry={handleOpenInquiry} 
          />

          <main className="flex-1">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    onOpenInquiry={handleOpenInquiry} 
                  />
                } 
              />
              <Route 
                path="/about" 
                element={<About onOpenInquiry={handleOpenInquiry} />} 
              />
              <Route 
                path="/products" 
                element={
                  <Products 
                    onOpenInquiry={handleOpenInquiry} 
                  />
                } 
              />
              <Route 
                path="/services" 
                element={
                  <Services 
                    onOpenInquiry={handleOpenInquiry} 
                  />
                } 
              />
              <Route 
                path="/gallery" 
                element={<Gallery onOpenInquiry={handleOpenInquiry} />} 
              />
              <Route 
                path="/contact" 
                element={<Contact />} 
              />
            </Routes>
          </main>

          <Footer onOpenInquiry={handleOpenInquiry} />

          {/* Floating WhatsApp Action Button */}
          <WhatsAppButton phoneNumber="918999024800" />

          {/* Global Modals */}
          <QuickInquiryModal
            isOpen={inquiryModalOpen}
            onClose={() => setInquiryModalOpen(false)}
            initialProduct={selectedProductForInquiry}
          />
        </div>
      </Router>
    </ThemeProvider>
  );
}
