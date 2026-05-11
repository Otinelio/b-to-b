import { Clock } from 'lucide-react';
import type { Promo } from '../../types';
import './PromoCard.css';

interface PromoCardProps {
  promo: Promo;
  onOrder: () => void;
}

export function PromoCard({ promo, onOrder }: PromoCardProps) {
  const savings = promo.originalPrice - promo.promoPrice;

  return (
    <div className="promo-card">
      <div className="promo-card-img-container">
        <img src={promo.unsplash} alt={promo.title} className="promo-card-img" />
        <div className="promo-badge" style={{ backgroundColor: promo.badgeColor }}>
          {promo.badgeText}
        </div>
      </div>
      
      <div className="promo-card-body">
        <h3 className="promo-title">{promo.title}</h3>
        <p className="promo-description">{promo.description}</p>
        
        <div className="promo-price-row">
          <div className="promo-price-col">
            <span className="promo-price-old">{promo.originalPrice.toLocaleString('fr-FR')} FCFA</span>
            <span className="promo-price-new">{promo.promoPrice.toLocaleString('fr-FR')} FCFA</span>
          </div>
          <div className="promo-savings">
            Économisez {savings.toLocaleString('fr-FR')} FCFA
          </div>
        </div>

        <div className="promo-info">
          <Clock size={13} />
          <span>{promo.info}</span>
        </div>

        <button className="btn-promo-order" onClick={onOrder}>
          Commander
        </button>
      </div>
    </div>
  );
}
