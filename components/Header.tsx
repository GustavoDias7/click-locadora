
import React, { useState } from 'react';
import { SearchIcon, UserIcon, CartIcon, ChevronDownIcon, ClickLocadoraLogo } from './Icons';
import { useCart } from '../contexts/CartContext';
import CartSidebar from './CartSidebar';
import { Page } from '../App';


interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, setSearchTerm, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileSubMenu, setOpenMobileSubMenu] = useState<string | null>(null);
  const { cartItems, total } = useCart();

  const servicesLinks = [
    { name: 'Perguntas Frequentes', href: '#', page: 'faq' as const },
    { name: 'Contato e Localização', href: '#', page: 'contact' as const },
    { name: 'Como Alugar', href: '#', page: 'how-to-rent' as const },
    { name: 'Click Delivery', href: '#', page: 'delivery' as const },
  ];

  const navCategories = [
    { name: 'ACESSÓRIOS' },
    { name: 'ÁUDIO' },
    { name: 'CÂMERAS' },
    { name: 'INFORMÁTICA' },
    { name: 'KITS' },
    { name: 'LENTES' },
    { name: 'LIVE STREAM' },
    { name: 'LUZ' },
    { name: 'MONITORAMENTO' },
    { name: 'COMUNICAÇÃO' },
  ];

  const toggleMobileSubMenu = (categoryName: string) => {
    setOpenMobileSubMenu(openMobileSubMenu === categoryName ? null : categoryName);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setSearchTerm('');
    setCurrentPage('home');
  };
  
  const handleNavClick = (e: React.MouseEvent, page: Page | undefined) => {
    if (page) {
      e.preventDefault();
      setCurrentPage(page);
      setIsMenuOpen(false); // Close mobile menu if open
      setOpenDropdown(null);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 shadow-lg">
        {/* Top Header */}
        <div className="bg-black text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-24">
              {/* Logo */}
              <div className="flex-shrink-0">
                <a href="/" onClick={handleLogoClick}>
                  <ClickLocadoraLogo />
                </a>
              </div>

              {/* Search Bar */}
              <div className="flex-1 mx-8 hidden md:flex justify-center">
                <div className="relative w-full max-w-lg">
                  <input
                    type="text"
                    placeholder="Pesquisar equipamento..."
                    className="bg-white text-gray-900 rounded-full py-3 pl-6 pr-12 w-full focus:outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Cart */}
              <div className="hidden md:flex items-center space-x-6">
                <button onClick={() => setIsCartOpen(true)} className="flex items-center space-x-3 text-sm hover:text-gray-300 text-left">
                  <div className="relative">
                      <CartIcon className="w-8 h-8"/>
                      <span className="absolute -top-1 -right-2 bg-mov-charcoal text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartItems.length}</span>
                  </div>
                  <div>
                    <p>Meu carrinho</p>
                    <p className="font-bold">R$ {total.toFixed(2)}</p>
                  </div>
                </button>
              </div>

              {/* Mobile Hamburger */}
              <div className="md:hidden flex items-center space-x-4">
                 <button onClick={() => setIsCartOpen(true)} className="text-white relative">
                    <CartIcon className="w-8 h-8"/>
                    <span className="absolute -top-1 -right-2 bg-mov-charcoal text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartItems.length}</span>
                </button>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Services Bar */}
        <div className="bg-white text-black hidden md:block border-b border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-center h-10 space-x-8">
                {servicesLinks.map((item) => (
                <li key={item.name}>
                    <a 
                    href={item.href} 
                    onClick={(e) => handleNavClick(e, item.page)} 
                    className="text-sm font-medium text-gray-700 hover:text-black transition-colors duration-200"
                    >
                    {item.name}
                    </a>
                </li>
                ))}
            </ul>
            </div>
        </div>
        
        {/* Navigation Bar */}
        <nav className="bg-mov-charcoal text-white hidden md:block">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center justify-center h-12">
              {navCategories.map((cat) => (
                <li 
                  key={cat.name}
                  className="relative"
                >
                  <a href="#" className="flex items-center font-semibold px-4 py-2 hover:bg-black hover:bg-opacity-20 rounded-md transition-colors duration-200 h-12">
                    {cat.name}
                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-mov-charcoal text-white">
            <ul className="flex flex-col items-center">
              {servicesLinks.map((item) => (
                <li key={item.name} className="w-full text-center border-b border-white/10">
                    <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.page)}
                    className="flex items-center justify-center font-semibold px-4 py-3 hover:bg-black hover:bg-opacity-20 w-full transition-colors duration-200"
                    >
                    {item.name}
                    </a>
                </li>
              ))}
              {navCategories.map((cat) => (
                <li key={cat.name} className="w-full text-center border-b border-white/10 last:border-b-0">
                  <a href="#" className="flex items-center justify-center font-semibold px-4 py-3 hover:bg-black hover:bg-opacity-20 w-full transition-colors duration-200">
                    {cat.name}
                    <ChevronDownIcon className="w-4 h-4 ml-1" />
                  </a>
                </li>
              ))}
            </ul>
             <div className="p-4 border-t border-white/10">
                <div className="relative w-full">
                    <input
                    type="text"
                    placeholder="Pesquisar equipamento..."
                    className="bg-white text-gray-900 rounded-full py-2 pl-4 pr-10 w-full focus:outline-none text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </div>
          </div>
        )}
      </header>
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;