
import React, { useState } from 'react';
import Header from './components/Header';
import Hero, { Product } from './components/Hero';
import Footer from './components/Footer';
import { CartProvider } from './contexts/CartContext';
import WhatsAppButton from './components/WhatsAppButton';
import ContactPage from './components/ContactPage';
import ClickDeliveryPage from './components/ClickDeliveryPage';
import HowToRentPage from './components/HowToRentPage';
import RentalRequirementsPage from './components/RentalRequirementsPage';
import FaqPage from './components/FaqPage';
import ProductPage from './components/ProductPage';

export type Page = 'home' | 'contact' | 'delivery' | 'how-to-rent' | 'rental-requirements' | 'faq' | 'product';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  return (
    <CartProvider>
      <div className="bg-mov-light-gray font-sans text-mov-dark">
        <Header 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          setCurrentPage={setCurrentPage} 
        />
        <main>
          {currentPage === 'home' && <Hero searchTerm={searchTerm} onProductSelect={handleProductSelect} />}
          {currentPage === 'product' && selectedProduct && <ProductPage product={selectedProduct} setCurrentPage={setCurrentPage} />}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'delivery' && <ClickDeliveryPage />}
          {currentPage === 'how-to-rent' && <HowToRentPage setCurrentPage={setCurrentPage} />}
          {currentPage === 'rental-requirements' && <RentalRequirementsPage setCurrentPage={setCurrentPage} />}
          {currentPage === 'faq' && <FaqPage setCurrentPage={setCurrentPage} />}
        </main>
        <Footer setCurrentPage={setCurrentPage} />
        <WhatsAppButton />
      </div>
    </CartProvider>
  );
};

export default App;