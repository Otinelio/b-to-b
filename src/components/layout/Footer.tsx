import { MapPin, Phone, Clock, MessageCircle, Truck } from 'lucide-react';

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);
import { NavLink } from 'react-router-dom';
import { DEFAULT_RESTAURANT_INFO } from '../../store/defaultData';
import './Footer.css';

export function Footer() {
  const whatsappUrl = `https://wa.me/${DEFAULT_RESTAURANT_INFO.whatsapp}`;

  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-grid">
          {/* Col 1 */}
          <div className="footer-col">
            <h2 className="footer-brand">B TO B</h2>
            <p className="footer-tagline">{DEFAULT_RESTAURANT_INFO.tagline}</p>
            
            <div className="footer-info-row">
              <MapPin size={16} />
              <span>{DEFAULT_RESTAURANT_INFO.address}</span>
            </div>

            <div className="footer-socials">
              <a href={DEFAULT_RESTAURANT_INFO.instagram || '#'} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={18} />
              </a>
              <a href={DEFAULT_RESTAURANT_INFO.facebook || '#'} target="_blank" rel="noopener noreferrer">
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="footer-col">
            <h3 className="footer-nav-title">Navigation</h3>
            <nav className="footer-nav-links">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/menu">Menu</NavLink>
              <NavLink to="/about">À Propos</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>
          </div>

          {/* Col 3 */}
          <div className="footer-col">
            {DEFAULT_RESTAURANT_INFO.phones.map((phone, idx) => (
              <div className="footer-info-row text-safran-icon" key={idx}>
                <Phone size={16} color="#D4962A" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
              </div>
            ))}
            
            <div className="footer-info-row text-safran-icon">
              <Clock size={16} color="#D4962A" />
              <span>{DEFAULT_RESTAURANT_INFO.hours}</span>
            </div>

            <div className="footer-info-row text-safran-icon">
              <MessageCircle size={16} color="#25D366" />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Commander sur WhatsApp</a>
            </div>

            <div className="footer-info-row text-safran-icon">
              <Truck size={16} color="#D4962A" />
              <span>{DEFAULT_RESTAURANT_INFO.delivery_note}</span>
            </div>
          </div>
        </div>

        <div className="footer-separator"></div>

        <div className="footer-legal">
          © {new Date().getFullYear()} Breakfast To Breakfast · Lomé, Togo. Tous droits réservés.
        </div>

      </div>
    </footer>
  );
}
