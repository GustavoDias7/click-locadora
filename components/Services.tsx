import React from 'react';

const servicesData = [
  {
    title: 'ALUGUEL DE CARROS',
    description: 'Aluguel de carros para pessoas físicas, com planos diários, semanais e mensais.',
    image: 'https://picsum.photos/400/300?random=9', // Imagem de uma pessoa recebendo a chave do carro
  },
  {
    title: 'TERCEIRIZAÇÃO DE FROTA',
    description: 'Soluções completas para empresas que precisam de uma frota de veículos à disposição.',
    image: 'https://picsum.photos/400/300?random=10', // Imagem de vários carros iguais em um pátio
  },
  {
    title: 'MOTORISTA PARTICULAR',
    description: 'Conte com motoristas experientes para suas viagens de negócios ou passeios turísticos com total conforto.',
    image: 'https://picsum.photos/400/300?random=11', // Imagem de um motorista profissional
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-mov-blue mb-4">SERVIÇOS</h2>
          <div className="w-24 h-1 bg-mov-yellow mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Soluções completas para sua mobilidade</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div key={index} className="rounded-lg shadow-xl overflow-hidden group">
              <div className="relative">
                <img src={service.image} alt={service.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="absolute bottom-0 left-0 p-6">
                   <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                </div>
              </div>
              <div className="p-6 bg-white">
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;