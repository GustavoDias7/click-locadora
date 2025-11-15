import React from 'react';

const CtaSection: React.FC = () => {
  return (
    <section 
      className="py-24 bg-cover bg-center bg-fixed relative" 
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=12')" }}
    >
      <div className="absolute inset-0 bg-mov-blue bg-opacity-80"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          PRONTO PARA SUA PRÓXIMA VIAGEM?
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
          Faça sua reserva online de forma rápida e segura. O carro ideal para você está a apenas um clique de distância.
        </p>
        <a
          href="#"
          className="bg-mov-yellow text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 inline-block"
        >
          SOLICITAR ORÇAMENTO
        </a>
      </div>
    </section>
  );
};

export default CtaSection;