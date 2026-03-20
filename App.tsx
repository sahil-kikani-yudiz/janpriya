
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductExplorer from './components/ProductExplorer';
import ExperienceSection from './components/ExperienceSection';
import ProcessAndBenefits from './components/ProcessAndBenefits';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import Cart from './components/Cart';

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
 
  return (
    <Router>
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Header onOpenCart={() => setIsCartOpen(true)} />
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <ProductExplorer />
                <ExperienceSection />
                <ProcessAndBenefits />
                <Testimonials />
              </>
            } />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
