
import React from 'react';
import { useCart } from '../contexts/CartContext';
// Fix: Import `WhatsAppIcon` from `./Icons` to resolve the "Cannot find name 'WhatsAppIcon'" error.
import { CloseIcon, TrashIcon, WhatsAppIcon } from './Icons';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, total, pickupDate, setPickupDate, returnDate, setReturnDate, useSameDates } = useCart();
  const whatsappNumber = "5521995634018"; // Replace with your WhatsApp number

  const formatDateTime = (datetime: string) => {
      if (!datetime) return '';
      const date = new Date(datetime);
      return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  const handleWhatsAppRedirect = () => {
    if (useSameDates && (!pickupDate || !returnDate)) {
      alert("Por favor, selecione as datas de retirada e devolução.");
      return;
    }

    if (!useSameDates && cartItems.some(item => !item.pickupDate || !item.returnDate)) {
      alert("Por favor, defina as datas para todos os equipamentos no carrinho.");
      return;
    }

    const itemsList = useSameDates
      ? cartItems.map(item => `- ${item.quantity}x ${item.name} (R$ ${item.priceValue.toFixed(2)} / diária)`).join('\n')
      : cartItems.map(item => 
          `- ${item.quantity}x ${item.name} (R$ ${item.priceValue.toFixed(2)} / diária)\n  (Retirada: ${formatDateTime(item.pickupDate!)} | Devolução: ${formatDateTime(item.returnDate!)})`
        ).join('\n');
    
    const periodInfo = useSameDates
      ? `*PERÍODO DA LOCAÇÃO:*
*Retirada:* ${formatDateTime(pickupDate)}
*Devolução:* ${formatDateTime(returnDate)}`
      : '*PERÍODO DA LOCAÇÃO:* Individual por item, conforme descrito acima.';

    const message = `
Olá, Click Locadora!

Gostaria de solicitar um orçamento para os seguintes equipamentos:

*LISTA DE EQUIPAMENTOS:*
${itemsList}

*Subtotal (diária):* R$ ${total.toFixed(2)}

${periodInfo}

Aguardo o retorno. Obrigado!
    `;
    
    const encodedMessage = encodeURIComponent(message.trim());
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-semibold">Meu Carrinho</h2>
            <button onClick={onClose}><CloseIcon className="w-6 h-6" /></button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <p className="text-gray-500">Seu carrinho está vazio.</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <li key={item.id} className="flex items-start py-4">
                    <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4 flex-shrink-0" />
                    <div className="flex-grow">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-600">R$ {item.priceValue.toFixed(2)} / diária</p>
                      {!useSameDates && item.pickupDate && item.returnDate && (
                          <div className="text-xs text-gray-500 mt-1 bg-gray-100 p-1 rounded-md">
                              <p><strong>Retirada:</strong> {formatDateTime(item.pickupDate)}</p>
                              <p><strong>Devolução:</strong> {formatDateTime(item.returnDate)}</p>
                          </div>
                      )}
                       <div className="flex items-center mt-2">
                        <input 
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            className="w-16 text-center border-gray-300 rounded-md shadow-sm text-sm"
                            min="1"
                        />
                       </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          {useSameDates && cartItems.length > 0 && (
            <div className="p-4 border-t space-y-4">
              <div>
                <label htmlFor="pickup-cart" className="block text-sm font-medium text-gray-700 mb-1">Data de Retirada (Todos)</label>
                <input type="datetime-local" id="pickup-cart" value={pickupDate} onChange={e => setPickupDate(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm" />
              </div>
              <div>
                <label htmlFor="return-cart" className="block text-sm font-medium text-gray-700 mb-1">Data de Devolução (Todos)</label>
                <input type="datetime-local" id="return-cart" value={returnDate} onChange={e => setReturnDate(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm" />
              </div>
            </div>
          )}
          
          <div className="p-4 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Subtotal (diária):</span>
              <span className="text-lg font-semibold">R$ {total.toFixed(2)}</span>
            </div>
            <button 
                onClick={handleWhatsAppRedirect}
                disabled={cartItems.length === 0}
                className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-md hover:bg-green-600 transition-colors duration-300 flex items-center justify-center space-x-2 disabled:bg-gray-400">
              <WhatsAppIcon className="w-6 h-6" />
              <span>Reservar via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
