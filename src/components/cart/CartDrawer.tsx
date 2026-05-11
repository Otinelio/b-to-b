import { useState, useEffect } from 'react';
import { X, ShoppingCart, Minus, Plus, Trash2, MessageCircle, CheckCircle } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useOrders } from '../../hooks/useOrders';
import { DEFAULT_RESTAURANT_INFO } from '../../store/defaultData';
import './CartDrawer.css';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  scanMode?: boolean;
}

export function CartDrawer({ isOpen, onClose, scanMode = false }: CartDrawerProps) {
  const { cartItems, updateQty, removeFromCart, cartTotal, itemCount, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [note, setNote] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [sentOrderId, setSentOrderId] = useState('');

  // Reset sent state when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => setIsSent(false), 300);
    }
  }, [isOpen]);

  const handleSendOrder = () => {
    if (itemCount === 0) return;

    let message = '';
    
    if (scanMode) {
      const tableNumber = window.localStorage.getItem('btob_tableNumber') || 'Inconnue';
      const orderId = `order_${Date.now()}`;
      
      // Build order
      const newOrder = {
        id: orderId,
        tableNumber,
        items: cartItems,
        total: cartTotal,
        note,
        timestamp: new Date().toISOString(),
        status: 'pending' as const,
      };

      addOrder(newOrder);

      // WhatsApp format for scan
      message = `Commande — Table ${tableNumber} :\n`;
      cartItems.forEach(item => {
        message += `• ${item.name} x${item.qty} — ${item.price * item.qty} FCFA\n`;
      });
      if (note) message += `\nNote : ${note}\n`;
      message += `\nTotal : ${cartTotal} FCFA\n\nMerci !`;

      setSentOrderId(orderId);
      setIsSent(true);
      clearCart();
      setNote('');

    } else {
      // Normal WhatsApp mode
      message = `Bonjour B To B !\n\nCommande :\n`;
      cartItems.forEach(item => {
        message += `• ${item.name} x${item.qty} — ${item.price * item.qty} FCFA\n`;
      });
      if (note) message += `\nNote : ${note}\n`;
      message += `\nTotal : ${cartTotal} FCFA`;
    }

    // Open WhatsApp
    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/${DEFAULT_RESTAURANT_INFO.whatsapp}?text=${encodedMsg}`;
    window.open(waUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        
        {isSent ? (
          <div className="cart-sent-state">
            <CheckCircle size={48} color="#3D5236" />
            <h2 className="sent-title">Commande envoyée !</h2>
            <p className="sent-subtitle">Cuisine notifiée · Numéro de commande : #{sentOrderId.substring(sentOrderId.length - 6)}</p>
            <button className="btn-close-sent" onClick={onClose}>Fermer</button>
          </div>
        ) : (
          <>
            <div className="cart-header">
              <div className="cart-header-title">
                <h2>Ma commande</h2>
                <span className="cart-count">({itemCount} articles)</span>
              </div>
              <button className="btn-close" onClick={onClose}>
                <X size={20} color="#F2E8D5" />
              </button>
            </div>

            <div className="cart-content">
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingCart size={56} color="rgba(242, 232, 213, 0.20)" />
                  <p>Votre panier est vide — explorez notre menu !</p>
                </div>
              ) : (
                <div className="cart-items">
                  {cartItems.map(item => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <div className="cart-item-controls">
                          <button onClick={() => updateQty(item.id, -1)}><Minus size={16} /></button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)}><Plus size={16} /></button>
                        </div>
                      </div>
                      <div className="cart-item-right">
                        <span className="cart-item-price">{item.price * item.qty} FCFA</span>
                        <button className="btn-delete" onClick={() => removeFromCart(item.id)}>
                          <Trash2 size={15} color="#B85C38" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-note">
                  <label>Note pour la cuisine (optionnelle)</label>
                  <textarea 
                    rows={2} 
                    value={note} 
                    onChange={e => setNote(e.target.value)}
                    placeholder="Ex: Sans oignons..."
                  />
                </div>

                <div className="cart-total">
                  <span className="total-label">TOTAL ESTIMÉ</span>
                  <span className="total-amount">{cartTotal.toLocaleString('fr-FR')} FCFA</span>
                </div>

                <button className="btn-checkout" onClick={handleSendOrder}>
                  <MessageCircle size={16} color="#1A1410" />
                  <span>Envoyer la commande</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
