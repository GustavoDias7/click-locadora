
import React, { useMemo } from 'react';

export interface Product {
  id: number;
  name: string;
  subtitle: string;
  images: string[];
  status: string;
  price: string;
  priceValue: number;
  oldPrice?: string;
  offer: boolean;
  minRental?: string;
  availability?: string;
  description: string[];
  includedItems: string[];
  additionalInfo: {
    sku: string;
    categories: string[];
    brand: string;
  };
}


const products: Product[] = [
  {
    id: 9,
    name: 'HOLLYLAND C1 PRO',
    subtitle: 'Hollyland Solidcom C1: liberdade sem fio e conforto excepcional em um único headset.',
    images: [
      'https://cdn.awsli.com.br/600x450/413/413320/produto/213506456/intercomunicador-hollyland-solidcom-c1-pro-4s-com-fones-de-ouvido-para-4-pessoas-e-cancelamento-de-ruido-d31e97d1.jpg',
      'https://www.bhphotovideo.com/images/images2500x2500/hollyland_solidcom_c1_pro_4s_solidcom_c1_pro_4_person_1743788.jpg',
      'https://m.media-amazon.com/images/I/71YyVXb1d9L._AC_SL1500_.jpg'
    ],
    status: 'Novidade',
    price: 'A partir de R$ 150,00 / Diária',
    priceValue: 150.00,
    offer: false,
    minRental: '1 dia',
    availability: 'Em estoque',
    description: [
      'Liberdade sem fio e conforto excepcional em um único headset. Projetado para proporcionar áudio cristalino e usabilidade ao longo do dia, este headset de ouvido único revoluciona a comunicação. Com uma inovadora tecnologia sem fio, dispensa bodypacks ou HUBs, garantindo mobilidade total. Complementado por duas baterias recarregáveis, almofadas de orelha e microfone, sua flexibilidade se adapta a qualquer ambiente.',
      'Verdadeira Liberdade Sem Fio: O Hollyland Solidcom C1 oferece uma solução verdadeiramente sem fio, eliminando a necessidade de bodypacks ou HUBs.',
      'Simplicidade de Operação: Com emparelhamento rápido e botões de volume táteis, o C1 é incrivelmente fácil de usar. Os ajustes podem ser feitos rapidamente, e o microfone rotativo de 360° com função de mudo simples proporciona um controle intuitivo da comunicação, melhorando a eficiência da equipe.',
      'Versatilidade Expansiva: A capacidade de emparelhar até 5 headsets remotos sem um HUB é uma característica impressionante, mas o sistema vai ainda mais longe com o opcional C1 HUB.',
      'O emparelhamento rápido com um headset mestre oferece um sistema fácil de operar, enquanto botões de volume táteis permitem ajustes instantâneos. Sua funcionalidade hands-free é aprimorada por um microfone rotativo de 360°, que também silencia com um simples movimento. Através da avançada criptografia DECT 6.0 e tecnologia de antena dupla, a transmissão segura e confiável abrange até 300 metros.'
    ],
    includedItems: [
      '4 (quatro) Headphones',
      '1 (um) Cabo Android - USB-C',
      '8 (oito) Baterias Hollyland',
      '4 (quatro) Espumas de microfone',
      '4 (quatro) Espumas de fone',
      '4 (quatro) Espumas velcro para apoio de cabeça',
      '1 (uma) Fonte 12v',
      '2 (dois) Manuais do usuário',
      '1 (uma) Base carregadora para 8 baterias',
    ],
    additionalInfo: {
      sku: 'ML-AUD1036',
      categories: ['ÁUDIO', 'HOLLYLAND', 'OFERTAS'],
      brand: 'HOLLYLAND',
    },
  },
  {
    id: 10,
    name: 'RÁDIO MOTOROLA EP450 UHF',
    subtitle: 'Comunicação confiável e robusta para qualquer ambiente profissional.',
    images: [
        'https://www.alksom.com.br/fotos/22222(1).jpg',
        'https://http2.mlstatic.com/D_NQ_NP_609756-MLB42973715560_082020-O.jpg',
        'https://www.creative.com.br/wp-content/uploads/2023/04/ep450.jpg'
    ],
    status: 'Mais alugado',
    price: 'A partir de R$ 50,00 / Diária',
    priceValue: 50.00,
    offer: false,
    minRental: '1 dia',
    availability: 'Em estoque',
    description: [
        'O rádio portátil EP450 da Motorola é uma ferramenta de comunicação essencial para ambientes de trabalho que exigem confiabilidade e durabilidade. Com design ergonômico e fácil de usar, ele oferece áudio claro e potente, garantindo que suas mensagens sejam ouvidas mesmo em locais ruidosos.',
        'Sua construção robusta atende a padrões militares, tornando-o resistente a choques, poeira e umidade. Ideal para segurança, eventos, construção e logística, o EP450 mantém sua equipe conectada e produtiva.'
    ],
    includedItems: [
        '1 (um) Rádio Motorola EP450',
        '1 (uma) Bateria recarregável',
        '1 (um) Carregador de base',
        '1 (uma) Antena',
        '1 (um) Clip de cinto'
    ],
    additionalInfo: {
        sku: 'ML-COM001',
        categories: ['COMUNICAÇÃO'],
        brand: 'MOTOROLA'
    }
  },
];

interface HeroProps {
  searchTerm: string;
  onProductSelect: (product: Product) => void;
}

const Hero: React.FC<HeroProps> = ({ searchTerm, onProductSelect }) => {

  const filteredProducts = useMemo(() => {
    const trimmedSearchTerm = searchTerm.trim();
    if (!trimmedSearchTerm) {
      return products;
    }

    const normalizeString = (str: string) =>
      str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const normalizedTerm = normalizeString(trimmedSearchTerm);

    return products
      .filter(product =>
        normalizeString(product.name).includes(normalizedTerm)
      )
      .sort((a, b) => {
        const aName = normalizeString(a.name);
        const bName = normalizeString(b.name);
        const aIndex = aName.indexOf(normalizedTerm);
        const bIndex = bName.indexOf(normalizedTerm);

        if (aIndex !== bIndex) {
          return aIndex - bIndex; // Sort by earliest occurrence
        }
        return aName.length - bName.length; // Then by shorter name for specificity
      });
  }, [searchTerm]);


  return (
    <section className="pt-48 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          {searchTerm.trim() ? (
            <h1 className="text-3xl font-semibold text-gray-800">
              Resultado da busca para: "{searchTerm.trim()}"
            </h1>
          ) : (
            <>
              <h1 className="text-3xl font-semibold text-gray-800">Destaques</h1>
              <div className="w-20 h-1 bg-mov-charcoal mt-2"></div>
            </>
          )}
        </div>

        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col">
                <div className="relative">
                    <img src={product.images[0]} alt={product.name} className="w-full h-56 object-cover" />
                    {product.offer && (
                        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">OFERTA</div>
                    )}
                </div>
                <div className="p-4 flex flex-col flex-grow justify-between">
                    <div>
                    <h2 className="text-sm font-semibold text-gray-800 h-10 mb-2">{product.name}</h2>
                    <p className="text-xs text-gray-500 mb-2">{product.status}</p>
                    </div>
                    <div>
                    {product.oldPrice && <p className="text-xs text-gray-400 line-through">{product.oldPrice}</p>}
                    <p className="text-sm text-gray-700 font-medium">{product.price}</p>
                    </div>
                </div>
                <div className="p-4 pt-0">
                    <button 
                    onClick={() => onProductSelect(product)}
                    className="w-full bg-mov-charcoal text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90 transition-all duration-300">
                    Ver detalhes
                    </button>
                </div>
                </div>
            ))}
            </div>
        ) : (
            <p className="text-center text-gray-600 text-lg py-10">
                Nenhum equipamento encontrado para sua busca.
            </p>
        )}
      </div>
    </section>
  );
};

export default Hero;
