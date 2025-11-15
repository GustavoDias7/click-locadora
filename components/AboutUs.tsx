import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Recomenda-se usar uma imagem da equipe ou do escritório */}
            <img src="https://picsum.photos/600/400?random=4" alt="Nossa equipe" className="rounded-lg shadow-xl w-full" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-mov-blue mb-4">SOBRE NÓS</h2>
            <div className="w-24 h-1 bg-mov-yellow mb-6"></div>
            <p className="text-gray-600 mb-4 leading-relaxed">
              A MOV é uma empresa especializada em locação de veículos. Somos comprometidos em oferecer uma experiência de aluguel de carros com qualidade, segurança e excelência no atendimento.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
             Com uma frota diversificada, que vai de carros econômicos a executivos, atendemos turistas, viajantes a negócios e empresas que buscam soluções de mobilidade eficientes.
            </p>
            <a
              href="#"
              className="bg-mov-blue text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              SAIBA MAIS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;