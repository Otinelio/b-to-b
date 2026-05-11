import { NavLink } from 'react-router-dom';
import { Home, UtensilsCrossed, Info, MapPin, MessageCircle } from 'lucide-react';
import './Sidebar.css';
import { DEFAULT_RESTAURANT_INFO } from '../../store/defaultData';

export function Sidebar() {
  const whatsappUrl = `https://wa.me/${DEFAULT_RESTAURANT_INFO.whatsapp}`;

  return (
    <nav className="desktop-sidebar" style={{ animationDelay: '700ms' }}>
      <div className="sidebar-container">
        
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="brand-logo">
            <span className="brand-letter">B</span>
            <span className="brand-to">to</span>
            <span className="brand-letter">B</span>
          </div>
        </div>

        <div className="sidebar-separator"></div>

        {/* Links */}
        <div className="sidebar-links">
          <NavLink to="/" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} end>
            <div className="sidebar-link-indicator"></div>
            <Home size={20} />
            <span className="sidebar-link-label">Home</span>
            <div className="sidebar-tooltip">Home</div>
          </NavLink>

          <NavLink to="/menu" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <div className="sidebar-link-indicator"></div>
            <UtensilsCrossed size={20} />
            <span className="sidebar-link-label">Menu</span>
            <div className="sidebar-tooltip">Menu</div>
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <div className="sidebar-link-indicator"></div>
            <Info size={20} />
            <span className="sidebar-link-label">À Propos</span>
            <div className="sidebar-tooltip">À Propos</div>
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <div className="sidebar-link-indicator"></div>
            <MapPin size={20} />
            <span className="sidebar-link-label">Contact</span>
            <div className="sidebar-tooltip">Contact</div>
          </NavLink>
        </div>

        <div className="sidebar-separator"></div>

        {/* WhatsApp Button */}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="sidebar-whatsapp">
          <MessageCircle size={20} color="#25D366" />
          <div className="sidebar-tooltip whatsapp-tooltip">Commander</div>
        </a>

      </div>
    </nav>
  );
}
