import { Plus, Minus } from 'lucide-react';
import type { MenuItem, CartItem } from '../../types';
import './MenuCard.css';

interface MenuCardProps {
  item: MenuItem;
  cartItem?: CartItem;
  onAdd: () => void;
  onUpdateQty: (delta: number) => void;
}

export function MenuCard({ item, cartItem, onAdd, onUpdateQty }: MenuCardProps) {
  const isAvailable = item.available;

  return (
    <div className={`menu-card ${!isAvailable ? 'unavailable' : ''}`}>
      <div className="menu-card-img-container">
        <img src={item.unsplash} alt={item.name} className="menu-card-img" />
        {!isAvailable && (
          <div className="menu-card-unavailable-badge">Indisponible</div>
        )}
      </div>

      <div className="menu-card-body">
        <div className="menu-card-category">{item.category}</div>
        <h3 className="menu-card-title">{item.name}</h3>
        <p className="menu-card-description">{item.description}</p>
        
        <div className="menu-card-footer">
          <span className="menu-card-price">{item.price.toLocaleString('fr-FR')} FCFA</span>
          
          <div className="menu-card-action">
            {cartItem ? (
              <div className="menu-card-qty-controls">
                <button onClick={() => onUpdateQty(-1)} disabled={!isAvailable}>
                  <Minus size={16} />
                </button>
                <span>{cartItem.qty}</span>
                <button onClick={() => onUpdateQty(1)} disabled={!isAvailable}>
                  <Plus size={16} />
                </button>
              </div>
            ) : (
              <button className="btn-add-to-cart" onClick={onAdd} disabled={!isAvailable}>
                <Plus size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
