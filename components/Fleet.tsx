import React from 'react';
import { CheckIcon } from './Icons';

const carData = [
  {
    name: 'ECONÔMICOS',
    image: 'https://picsum.photos/400/300?random=5', // Imagem de um carro econômico (ex: Fiat Mobi)
    features: ['Ar Condicionado', 'Direção Hidráulica', 'Baixo Consumo', 'Ideal para Cidades'],
  },
  {
    name: 'SEDANS',
    image: 'https://picsum.photos/400/300?random=6', // Imagem de um sedan (ex: Toyota Corolla)
    features: ['Câmbio Automático', 'Porta-malas Amplo', 'Conforto Superior', 'Perfeito para Viagens'],
  },
  {
    name: 'SUVs',
    image: 'https://picsum.photos/400/300?random=7', // Imagem de um SUV (ex: Jeep Compass)
    features: ['Espaço para Família', 'Tecnologia Embarcada', 'Segurança Avançada', 'Versatilidade'],
  },
   {
    name: 'EXECUTIVOS',
    image: 'https://picsum.photos/400/300?random=8', // Imagem de um carro executivo (ex: BMW 320i)
    features: ['Design Premium', 'Alto Desempenho', 'Bancos de Couro', 'Exclusividade'],
  },
];

interface CarCardProps {
    item: {
        name: string;
        image: string;
        features: string[];
    }
}

const CarCard: React.FC<CarCardProps> = ({ item }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex-shrink-0 w-full transform hover:-translate-y-2 transition-transform duration-300">
        <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
        <div className="p-6">
            <h3 className="text-xl font-bold text-mov-blue mb-4">{item.name}</h3>
            <ul className="space-y-2 mb-6">
                {item.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                        <CheckIcon className="w-5 h-5 text-mov-yellow mr-2" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <a
                href="#"
                className="block text-center w-full bg-mov-yellow text-white font-bold py-3 px-6 rounded-full hover:bg-opacity-90 transition-all duration-300"
            >
                CONSULTAR
            </a>
        </div>
    </div>
);


const Fleet: React.FC = () => {
  return (
    <section className="py-20 bg-mov-light-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-mov-blue mb-4">NOSSA FROTA</h2>
          <div className="w-24 h-1 bg-mov-yellow mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Veículos para todas as suas necessidades</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {carData.map((item, index) => (
                <CarCard key={index} item={item} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;