
import React from 'react';
import { WhatsAppIcon, InstagramIcon, MailIcon, LocationIcon, ClickLocadoraLogo } from './Icons';
import { Page } from '../App';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const whatsappNumber = "5521995634018";
  const message = "Olá! Vim pelo site da Click Locadora e gostaria de solicitar um orçamento.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  const handleNavClick = (e: React.MouseEvent, page: Page) => {
    e.preventDefault();
    setCurrentPage(page);
    window.scrollTo(0, 0); // Scroll to top for better UX
  };

  return (
    <footer className="bg-mov-dark text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* About */}
          <div>
            <ClickLocadoraLogo className="items-start mb-4" />
            <p className="text-gray-400">
              Aluguel de equipamentos de comunicação, audiovisual e informática no Rio de Janeiro.
              <br />
              Atendemos empresas, artistas, produtores e eventos por horas, dias ou pelo tempo que você precisar.
              <br />
              Prático, rápido e em poucos cliques — faça sua reserva!
            </p>
          </div>
          
          {/* Contact Info */}
          <div className="md:mt-8">
            <h4 className="text-xl font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" onClick={(e) => handleNavClick(e, 'contact')} className="flex items-start hover:underline">
                    <LocationIcon className="w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <span>Rua Alfredo Ceschiatti, 55 - Barra Olímpica, Rio de Janeiro - RJ, 22775-045</span>
                </a>
              </li>
               <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:underline">
                    <WhatsAppIcon className="w-5 h-5 mr-3" />
                    <span>(21) 99563-4018</span>
                </a>
              </li>
              <li>
                 <a href="#" onClick={(e) => handleNavClick(e, 'contact')} className="flex items-center hover:underline">
                    <MailIcon className="w-5 h-5 mr-3" />
                    <span>contato.clicklocadora@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/click.locadora/" target="_blank" rel="noopener noreferrer" className="flex items-center hover:underline">
                    <InstagramIcon className="w-5 h-5 mr-3" />
                    <span>@click.locadora</span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
      <div className="bg-black bg-opacity-20 py-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Click Locadora. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
