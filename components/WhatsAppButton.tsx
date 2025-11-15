import React from 'react';
import { WhatsAppIcon } from './Icons';

const WhatsAppButton: React.FC = () => {
  const whatsappNumber = "5521995634018";
  const message = "Olá! Vim pelo site da Click Locadora e gostaria de solicitar um orçamento.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-8 right-8 z-40 flex items-center justify-center bg-green-500 text-white rounded-full p-4 shadow-lg hover:bg-green-600 transition-all duration-300 ease-in-out"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8 flex-shrink-0" />
      <span className="w-0 overflow-hidden whitespace-nowrap group-hover:w-32 group-hover:ml-2 transition-all duration-300 ease-in-out font-semibold text-base">
        Fale Conosco
      </span>
    </a>
  );
};

export default WhatsAppButton;