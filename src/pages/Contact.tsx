import { useState } from 'react';
import { Phone, Clock, MapPin, MessageCircle, ChevronDown } from 'lucide-react';
import { DEFAULT_RESTAURANT_INFO } from '../store/defaultData';
import './Contact.css';

const FAQ = [
  { q: "Livrez-vous à domicile ?", a: "Oui ! Envoyez votre adresse et votre commande directement sur WhatsApp." },
  { q: "Peut-on réserver une table ?", a: "Oui — appelez le +228 92 03 87 82 ou écrivez-nous sur WhatsApp." },
  { q: "Avez-vous des options végétariennes ?", a: "Oui — falafel, houmous, mezze végétalien, salades fraîches." },
  { q: "Acceptez-vous les commandes de groupe ?", a: "Absolument. Contactez-nous 24h à l'avance pour organiser." },
  { q: "Êtes-vous ouverts les jours fériés ?", a: "Oui, 7j/7, 9h–23h, toute l'année sans exception." }
];

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappUrl = `https://wa.me/${DEFAULT_RESTAURANT_INFO.whatsapp}`;

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="contact-page container">
      
      <div className="contact-hero animate-fade-in-up">
        <h1 className="h1-hero">Venez nous voir.</h1>
        <p className="contact-hero-subtitle">Ou commandez directement depuis chez vous.</p>
      </div>

      <div className="contact-grid">
        
        {/* Left Col: Info & FAQ */}
        <div className="contact-info-col">
          
          <div className="contact-methods animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="contact-method-group">
              <div className="contact-method-icon">
                <Phone size={18} color="#D4962A" />
              </div>
              <div className="contact-method-details">
                {DEFAULT_RESTAURANT_INFO.phones.map((phone, idx) => (
                  <div className="phone-row" key={idx}>
                    <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
                    {idx === 0 && (
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-wa-inline">
                        <MessageCircle size={14} color="#1A1410" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-method-group">
              <div className="contact-method-icon">
                <Clock size={18} color="#D4962A" />
              </div>
              <div className="contact-method-details">
                <p>Lundi → Dimanche : 9h00 – 23h00<br/>Même les jours fériés</p>
              </div>
            </div>

            <div className="contact-method-group">
              <div className="contact-method-icon">
                <MapPin size={18} color="#D4962A" />
              </div>
              <div className="contact-method-details">
                <p>{DEFAULT_RESTAURANT_INFO.address}<br/>Près de la Douane, accessible en taxi ou moto-taxi</p>
              </div>
            </div>
          </div>

          <div className="contact-faq animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <h3 className="h3-secondary" style={{ marginBottom: '24px' }}>Questions fréquentes</h3>
            <div className="faq-accordion">
              {FAQ.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={idx}>
                    <button className="faq-question" onClick={() => toggleFaq(idx)}>
                      <span>{item.q}</span>
                      <ChevronDown size={18} className="faq-icon" />
                    </button>
                    <div className="faq-answer-wrapper" style={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}>
                      <div className="faq-answer">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Col: Map & Mobile CTA */}
        <div className="contact-map-col animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <div className="map-container">
            {/* Using a placeholder iframe map for Lomé, Togo */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15873.337189196611!2d1.1855!3d6.1738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTAnMjUuNyJOIDHCsDExJzA3LjgiRQ!5e0!3m2!1sen!2stg!4v1620000000000!5m2!1sen!2stg" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy"
              title="B To B Location"
            ></iframe>
          </div>

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-mobile-wa">
            <MessageCircle size={20} color="#F2E8D5" />
            <span className="font-cormorant">Commander via WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}
