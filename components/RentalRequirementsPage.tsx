
import React from 'react';
import { Page } from '../App';

interface RentalRequirementsPageProps {
  setCurrentPage: (page: Page) => void;
}

const RentalRequirementsPage: React.FC<RentalRequirementsPageProps> = ({ setCurrentPage }) => {
  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="bg-white p-8 md:p-12 shadow-lg rounded-lg border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Requisitos Mínimos
          </h1>
          <p className="text-gray-700 mb-8 text-center">
            Para concluir o seu primeiro contrato de locação e habilitar crédito para futuras reservas:
          </p>
          
          <ul className="space-y-4 text-gray-700 mb-8 list-disc list-inside pl-4">
            <li>Ser maior de 18 anos.</li>
            <li>Apresentar documento com foto (RG ou CNH).</li>
            <li>Possuir comprovante de endereço em seu nome ou da empresa.</li>
            <li>Ter cartão de crédito ou conta corrente em seu nome ou da empresa.</li>
            <li>Disponibilizar o valor da pré-autorização/caução em cartão de crédito ou conta corrente.</li>
            <li>Assinar o contrato digitalmente.</li>
            <li>Para empresas: enviar CNPJ e contrato social.</li>
            <li>Da primeira à terceira locação, é necessário retirar pessoalmente na nossa unidade física.</li>
          </ul>

          <p className="text-gray-700 mb-12 text-center bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-md">
            Após o cadastro aprovado, vamos enviar por e-mail e WhatsApp o Contrato de Locação, confira todos os itens e assine online. Ei! não deixe para última hora, faça sua reserva com antecedência.
          </p>

          <div className="text-center">
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full sm:w-auto bg-mov-charcoal text-white font-bold py-3 px-10 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              Faça sua reserva
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RentalRequirementsPage;