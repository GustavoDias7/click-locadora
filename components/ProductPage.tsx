
import React, { useState } from 'react';
import { Product } from './Hero';
import { Page } from '../App';
import { useCart } from '../contexts/CartContext';

interface ProductPageProps {
  product: Product;
  setCurrentPage: (page: Page) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState<'description' | 'included' | 'additional'>('description');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  
  const { 
    addToCart,
    pickupDate: globalPickupDate,
    setPickupDate: setGlobalPickupDate,
    returnDate: globalReturnDate,
    setReturnDate: setGlobalReturnDate,
    useSameDates,
    setUseSameDates
  } = useCart();

  const [localPickupDate, setLocalPickupDate] = useState('');
  const [localReturnDate, setLocalReturnDate] = useState('');

  const pickupDateForInput = useSameDates ? globalPickupDate : localPickupDate;
  const returnDateForInput = useSameDates ? globalReturnDate : localReturnDate;

  const handlePickupDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (useSameDates) {
          setGlobalPickupDate(e.target.value);
      } else {
          setLocalPickupDate(e.target.value);
      }
  };
  const handleReturnDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (useSameDates) {
          setGlobalReturnDate(e.target.value);
      } else {
          setLocalReturnDate(e.target.value);
      }
  };

  const handleAddToCart = () => {
    const datesSelected = useSameDates ? (globalPickupDate && globalReturnDate) : (localPickupDate && localReturnDate);
    if (!datesSelected) {
        alert('Por favor, selecione o período da locação para continuar.');
        return;
    }
    
    const individualDates = useSameDates ? undefined : { pickupDate: localPickupDate, returnDate: localReturnDate };
    addToCart(product, quantity, individualDates);
    
    alert(`${product.name} foi adicionado ao carrinho!`);
  };

  const handleNavClick = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  const TabButton: React.FC<{tabName: 'description' | 'included' | 'additional', label: string}> = ({ tabName, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`py-3 px-6 text-sm font-semibold border-b-2 transition-colors duration-300 ${activeTab === tabName ? 'border-mov-charcoal text-mov-charcoal' : 'border-transparent text-gray-500 hover:text-mov-charcoal'}`}
    >
      {label}
    </button>
  );

  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <ol className="list-none p-0 inline-flex space-x-2">
            <li><a href="#" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-mov-charcoal">Início</a></li>
            <li><span>&gt;</span></li>
            <li><a href="#" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-mov-charcoal">Produtos</a></li>
            <li><span>&gt;</span></li>
            <li className="text-gray-700 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image Gallery */}
          <div>
            <img src={selectedImage} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-lg border border-gray-200 mb-4 aspect-square" />
            <div className="grid grid-cols-5 gap-2">
                {product.images.map((img, index) => (
                    <img 
                        key={index}
                        src={img} 
                        alt={`${product.name} thumbnail ${index + 1}`} 
                        onClick={() => setSelectedImage(img)}
                        className={`w-full h-24 object-cover rounded-md cursor-pointer border-2 transition-all ${selectedImage === img ? 'border-mov-charcoal scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    />
                ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>
            <p className="text-lg text-gray-600 italic mb-6">{product.subtitle}</p>
            
            <div className="space-y-4 mb-8">
                <p><span className="font-semibold text-gray-800">Disponibilidade:</span> <span className="text-green-600 font-medium">{product.availability}</span></p>
                <p><span className="font-semibold text-gray-800">Tempo mínimo de locação:</span> {product.minRental}</p>
                <p className="text-2xl font-bold text-mov-charcoal">{product.price}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                    <label htmlFor="pickup" className="block text-sm font-medium text-gray-700 mb-1">Data de Retirada</label>
                    <input type="datetime-local" id="pickup" value={pickupDateForInput} onChange={handlePickupDateChange} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                </div>
                 <div>
                    <label htmlFor="return" className="block text-sm font-medium text-gray-700 mb-1">Data de Devolução</label>
                    <input type="datetime-local" id="return" value={returnDateForInput} onChange={handleReturnDateChange} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                </div>
            </div>
            
            <div className="flex items-center mb-6">
                <input 
                    type="checkbox" 
                    id="same-dates" 
                    checked={useSameDates}
                    onChange={(e) => setUseSameDates(e.target.checked)}
                    className="h-4 w-4 text-mov-charcoal border-gray-300 rounded focus:ring-mov-charcoal"
                />
                <label htmlFor="same-dates" className="ml-2 block text-sm text-gray-900">
                    Marcar todos os equipamentos para retirada e devolução na mesma data
                </label>
            </div>

             <div className="mb-6">
                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">Quantidade</label>
                <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} min="1" className="w-32 border-gray-300 rounded-md shadow-sm text-sm" />
            </div>
            
            <button 
                onClick={handleAddToCart}
                className="w-full bg-green-500 text-white font-bold py-4 px-6 rounded-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 text-lg"
            >
                Adicionar ao Carrinho
            </button>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              <TabButton tabName="description" label="Descrição" />
              <TabButton tabName="included" label="Itens Inclusos" />
              <TabButton tabName="additional" label="Informações Adicionais" />
            </nav>
          </div>
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {product.description.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            )}
            {activeTab === 'included' && (
              <ul className="list-disc list-inside space-y-2 text-gray-700 pl-4">
                {product.includedItems.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            )}
            {activeTab === 'additional' && (
              <div className="text-gray-700">
                <p><span className="font-semibold">SKU:</span> {product.additionalInfo.sku}</p>
                <p><span className="font-semibold">Categorias:</span> {product.additionalInfo.categories.join(', ')}</p>
                <p><span className="font-semibold">Marca:</span> {product.additionalInfo.brand}</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProductPage;
