import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import './CartFAB.css';

interface CartFABProps {
  onClick: () => void;
}

export function CartFAB({ onClick }: CartFABProps) {
  const { itemCount } = useCart();

  // If no items, still show FAB or hide it? The prompt says: "Panier vide -> ShoppingCart(56px, crème opacity 0.2)" in drawer. 
  // It's usually good to show the FAB at all times or hide if empty. We'll show it always to allow access to empty cart UI.

  return (
    <button className="cart-fab" onClick={onClick} aria-label="Ouvrir le panier">
      <ShoppingCart size={24} color="#F2E8D5" />
      {itemCount > 0 && (
        <div className="cart-badge animate-badge-pop">
          {itemCount}
        </div>
      )}
    </button>
  );
}
