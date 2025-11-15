import React from 'react';
import { CarIcon, ServiceIcon, PriceIcon } from './Icons';

const features = [
  {
    icon: <CarIcon className="w-16 h-16 text-mov-yellow mb-4" />,
    title: 'FROTA NOVA E REVISADA',
    description: 'Veículos novos e periodicamente revisados para garantir sua segurança e conforto.',
  },
  {
    icon: <ServiceIcon className="w-16 h-16 text-mov-yellow mb-4" />,
    title: 'ATENDIMENTO PERSONALIZADO',
    description: 'Nossa equipe está pronta para te ajudar a escolher o melhor veículo e oferecer suporte 24h.',
  },
  {
    icon: <PriceIcon className="w-16 h-16 text-mov-yellow mb-4" />,
    title: 'MELHORES PREÇOS',
    description: 'Oferecemos as melhores tarifas do mercado, com transparência e sem taxas escondidas.',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-mov-light-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-mov-blue mb-4">POR QUE ESCOLHER A CLICK LOCADORA?</h2>
        <div className="w-24 h-1 bg-mov-yellow mx-auto mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center p-6">
              {feature.icon}
              <h3 className="text-xl font-semibold text-mov-blue mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;