import { NavLink } from 'react-router-dom';
import { Home, UtensilsCrossed, Info, MapPin } from 'lucide-react';
import './BottomNav.css';

export function BottomNav() {
  return (
    <nav className="mobile-bottom-nav">
      <div className="bottom-nav-container">
        <NavLink to="/" className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`} end>
          <div className="bottom-nav-indicator"></div>
          <Home size={20} />
          <span className="bottom-nav-label">Home</span>
        </NavLink>

        <NavLink to="/menu" className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}>
          <div className="bottom-nav-indicator"></div>
          <UtensilsCrossed size={20} />
          <span className="bottom-nav-label">Menu</span>
        </NavLink>

        <NavLink to="/about" className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}>
          <div className="bottom-nav-indicator"></div>
          <Info size={20} />
          <span className="bottom-nav-label">À Propos</span>
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}>
          <div className="bottom-nav-indicator"></div>
          <MapPin size={20} />
          <span className="bottom-nav-label">Contact</span>
        </NavLink>
      </div>
    </nav>
  );
}
