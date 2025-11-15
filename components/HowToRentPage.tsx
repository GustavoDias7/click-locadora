
import React from 'react';
import { Page } from '../App';

interface HowToRentPageProps {
  setCurrentPage: (page: Page) => void;
}

const HowToRentPage: React.FC<HowToRentPageProps> = ({ setCurrentPage }) => {
  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage('rental-requirements');
  };

  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">Rápida, Prática e Moderna!</h1>
        <p className="text-xl text-gray-700 mb-12 text-center">Olá, estamos felizes em ter você aqui!</p>
        
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p>
            Nosso site é um portfólio de locação em formato de autoatendimento, com disponibilidade, preço e informações completas para você realizar sua pré-reserva online — todo o processo é finalizado diretamente pelo WhatsApp.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Como funciona:</h2>
            <ul className="list-disc list-inside space-y-3 pl-2">
              <li>Escolha os equipamentos desejados.</li>
              <li>
                Defina as datas de retirada e devolução:
                 <ul className="list-['–'] list-inside space-y-2 pl-6 mt-2">
                    <li>Marque a opção “Mesma data para todos os equipamentos” e todos os produtos já se ajustam automaticamente à mesma data.</li>
                    <li>Se não marcada, você pode escolher datas diferentes para cada equipamento.</li>
                </ul>
              </li>
              <li>Adicione os produtos ao carrinho e conclua a reserva.</li>
              <li>Redirecionamento para WhatsApp: nossa equipe fará seu cadastro, confirmação da unidade física de retirada e devolução, envio do contrato digital e assinatura eletrônica.</li>
              <li>Contato rápido: em até 60 minutos entraremos em contato via WhatsApp para finalizar o pagamento e assinatura digital.</li>
            </ul>
            <p className="text-sm text-gray-600 mt-3">Atendimento de segunda a sexta, das 10h às 18h.</p>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Quer mais agilidade?</h2>
            <p>Você também pode fazer sua reserva diretamente pelo WhatsApp.</p>
            <p>É rápido, prático e sem complicações:</p>
            <ul className="list-disc list-inside space-y-3 pl-2 mt-3">
                <li>Envie os equipamentos desejados e o período de locação, e pronto.</li>
                <li>Resposta garantida em até 60 minutos (de segunda a sexta, das 10h às 18h).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Importante:</h2>
            <ul className="list-disc list-inside space-y-3 pl-2">
                <li><strong className="font-semibold text-gray-800">Até a terceira reserva:</strong> a retirada e devolução devem ser feitas presencialmente por você em uma de nossas unidades.</li>
                <li><strong className="font-semibold text-gray-800">Antecedência:</strong> faça sua reserva com pelo menos 1 dia útil de antecedência para garantir disponibilidade.</li>
                <li><strong className="font-semibold text-gray-800">Condições especiais:</strong> oferecemos planos Mensal e Anual – Click Empresas.</li>
            </ul>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">Documentos obrigatórios:</h2>
            <p>
                Confira os documentos necessários para alugar → <a href="#" onClick={handleLinkClick} className="text-mov-charcoal font-bold hover:underline">CLIQUE AQUI</a>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowToRentPage;