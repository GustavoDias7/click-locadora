import React from 'react';

const ClickDeliveryPage: React.FC = () => {
  return (
    <section className="pt-48 pb-20 bg-white min-h-screen flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <div>
            <img 
              src="/__ai_studio_files__/9e0b2eb3-42e3-4f9e-9d2a-466d73ca4224.jpeg" 
              alt="Click Delivery - entregador de moto fazendo uma entrega" 
              className="w-full h-auto object-cover rounded-lg shadow-xl border border-gray-200"
            />
          </div>

          {/* Text Content Column */}
          <div className="text-left">
            <p className="text-lg text-gray-600 font-semibold mb-2">
              Facilidade, agilidade e praticidade: é na Click!
            </p>
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Click Delivery
            </h1>
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                Nossa equipe pensa em tudo para você. Disponível a partir da terceira reserva.
              </p>
              <p>
                Entregamos e retiramos no seu endereço.
              </p>
              <p>
                Comece seu pedido pelo site e, ao final, você será redirecionado para o WhatsApp. Informe o seu CEP para que nosso atendente confirme a disponibilidade e o valor da entrega.
              </p>
              <p className="text-2xl font-bold text-gray-800 mt-8">
                É só pedir!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClickDeliveryPage;