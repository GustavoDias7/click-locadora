import React, { useState, useEffect } from 'react';
import { StarIcon, QuoteIcon } from './Icons';

const testimonialsData = [
  {
    quote: "Carro novo, limpo e em perfeito estado. O atendimento foi rápido e muito atencioso. Recomendo!",
    name: 'Carlos Silva, Viajante',
    rating: 5,
  },
  {
    quote: "Aluguei um carro para uma viagem em família e foi tudo perfeito. Preços justos e sem surpresas na hora de pagar.",
    name: 'Fernanda Lima, Turista',
    rating: 5,
  },
  {
    quote: "Processo de reserva pelo site foi muito simples e rápido. O carro estava me esperando no aeroporto como combinado. Excelente serviço.",
    name: 'Global Corp, Cliente Corporativo',
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

  return (
    <section className="py-20 bg-mov-blue text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">DEPOIMENTOS</h2>
        <div className="w-24 h-1 bg-mov-yellow mx-auto mb-4"></div>
        <p className="text-lg text-gray-300 mb-12">O que nossos clientes dizem</p>
        
        <div className="relative max-w-3xl mx-auto h-80">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                <div className="flex flex-col items-center justify-center h-full">
                    <QuoteIcon className="w-12 h-12 text-mov-yellow mb-4" />
                    <p className="text-xl italic text-gray-200 mb-6 max-w-2xl">"{testimonial.quote}"</p>
                    <div className="flex mb-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <StarIcon key={i} className="w-5 h-5 text-mov-yellow" />
                        ))}
                    </div>
                    <p className="font-bold text-lg">{testimonial.name}</p>
                </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center space-x-2 mt-4">
            {testimonialsData.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-mov-yellow' : 'bg-white bg-opacity-50'}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;