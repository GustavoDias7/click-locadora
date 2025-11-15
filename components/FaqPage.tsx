
import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';
import { Page } from '../App';

interface FaqPageProps {
  setCurrentPage: (page: Page) => void;
}

const FaqPage: React.FC<FaqPageProps> = ({ setCurrentPage }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: "Como faço minha primeira locação?",
      answer: <>Basta escolher o equipamento desejado no site, preencher seus dados e enviar a solicitação. Depois da confirmação de disponibilidade, você receberá as instruções para caução, assinatura do contrato e retirada ou entrega. Para mais detalhes, veja nossa página <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('how-to-rent'); }} className="text-mov-charcoal font-semibold hover:underline">Como Alugar</a>.</>
    },
    {
      question: "Como funciona a caução?",
      answer: "A caução é um valor de segurança devolvido após o retorno dos equipamentos, desde que estejam em perfeito estado. Ela pode ser feita por cartão, PIX ou transferência e serve apenas como garantia."
    },
    {
      question: "Quais documentos são necessários?",
      answer: <>Para concluir a locação, é preciso apresentar documento com foto (RG ou CNH), comprovante de residência e o contrato assinado digitalmente. Empresas também precisam enviar CNPJ e contrato social. Confira a lista completa em <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('rental-requirements'); }} className="text-mov-charcoal font-semibold hover:underline">Requisitos Mínimos</a>.</>
    },
    {
      question: "Quais os endereços e horários de funcionamento?",
      answer: "A Click possui atendimento online de segunda a sexta das 10h às 18h. Os endereços e horários específicos ficam disponíveis apenas para retirada e entrega de equipamentos."
    },
    {
      question: "Como funciona o serviço de entrega e retirada (Click Delivery)?",
      answer: <>Você pode optar por receber e devolver os equipamentos sem sair do local. O delivery é feito mediante agendamento, com taxas variando conforme a distância e o horário. Saiba mais na página <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('delivery'); }} className="text-mov-charcoal font-semibold hover:underline">Click Delivery</a>.</>
    },
    {
      question: "Posso levar o equipamento para o exterior?",
      answer: "Sim, é possível, desde que informado com antecedência para ajuste do contrato e caução. O cliente é responsável por cuidados e transporte durante toda a viagem."
    },
    {
      question: "Os equipamentos têm seguro?",
      answer: "Os equipamentos não possuem seguro incluso. Por isso, o cliente é responsável por danos, perdas ou furtos durante o período de locação."
    },
    {
      question: "Não consigo retirar, posso enviar outra pessoa?",
      answer: "Sim, desde que o terceiro esteja autorizado no contrato e apresente documento original com foto. A autorização deve ser feita por escrito pelo locatário principal."
    },
    {
      question: "Vocês enviam para outras cidades?",
      answer: "Sim, mediante análise e disponibilidade. O envio é feito por transportadora ou correio, com frete e prazos definidos no momento da reserva."
    },
    {
      question: "Ver equipamento disponível no site significa que está reservado?",
      answer: "Não. A disponibilidade no site mostra apenas que o item está no catálogo. A reserva só é confirmada após análise de agenda e aprovação da locação."
    },
    {
      question: "Posso fazer orçamento pelo WhatsApp?",
      answer: "Sim! É possível solicitar orçamentos e tirar dúvidas pelo WhatsApp, onde a equipe confirma disponibilidade e conclui a reserva e pagamento."
    },
    {
      question: "Nunca usei o equipamento, posso pedir ajuda?",
      answer: "Claro. A equipe da Click fornece orientações básicas sobre uso, instalação e configuração para garantir que você aproveite o equipamento com segurança."
    }
  ];
  

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="pt-48 pb-20 bg-mov-light-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Perguntas Frequentes</h1>
          <p className="text-xl text-gray-600 mt-2">Tudo o que você precisa saber para alugar com a gente.</p>
          <div className="w-24 h-1 bg-mov-charcoal mx-auto mt-4"></div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
          {faqData.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface FaqItemProps {
    faq: { question: string; answer: React.ReactNode };
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ faq, isOpen, onClick }) => (
  <div className="border-b border-gray-200">
    <button
      onClick={onClick}
      className="w-full text-left py-5 px-6 flex justify-between items-center focus:outline-none hover:bg-gray-50"
    >
      <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
      <ChevronDownIcon className={`w-6 h-6 text-gray-500 transition-transform duration-300 transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    <div
      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
    >
      <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>
    </div>
  </div>
);


export default FaqPage;