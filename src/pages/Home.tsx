import { ChevronDown, Tag, Flame, Clock, MapPin, Star, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PromoCard } from '../components/ui/PromoCard';

import { DEFAULT_PROMOS } from '../store/defaultData';
import './Home.css';
import { useEffect, useState } from 'react';

export function Home() {
  const navigate = useNavigate();

  const promos = DEFAULT_PROMOS;

  const [counter, setCounter] = useState(0);

  // Counter animation on mount
  useEffect(() => {
    let start = 0;
    const end = 5;
    const duration = 1400;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCounter(end);
        clearInterval(timer);
      } else {
        setCounter(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop" alt="Shawarma grill" className="hero-img" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container hero-content animate-fade-in-up">
          <div className="hero-supertitle">FAST-FOOD LIBANAIS · LOMÉ, TOGO</div>
          <h1 className="h1-hero hero-title">
            La saveur<br/>qui ne dort<br/>jamais.
          </h1>
          <p className="hero-subtitle">
            Cuisine méditerranéenne & libanaise — ouverte jusqu'à 23h
          </p>

          <div className="hero-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} color="#D4962A" fill="#D4962A" />)}
            </div>
            <span>4.7 / 5 · Noté par nos clients</span>
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/menu')}>
              Voir le menu
            </button>
            <button className="btn-secondary" onClick={() => navigate('/menu')}>
              <MessageCircle size={14} color="#25D366" />
              Commander
            </button>
          </div>
        </div>

        <div className="scroll-indicator">
          <ChevronDown size={24} />
        </div>
      </section>

      {/* Images Immersives */}
      <section className="section-immersive">
        <div className="container">
          <div className="immersive-header animate-fade-in-up">
            <h2 className="h2-section">Chaque plat,<br/>une obsession.</h2>
            <p>Préparé à la minute · Sourcé chaque matin au marché d'Adidogomé</p>
          </div>

          <div className="immersive-grid">
            <div className="img-col img-high">
              <img src="https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop" alt="Hummus" className="img-saturate" />
            </div>
            <div className="img-col img-stack">
              <img src="https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=800&auto=format&fit=crop" alt="Falafel" className="img-saturate img-low" />
              <img src="https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop" alt="Pita" className="img-saturate img-low" />
            </div>
            <div className="img-col img-high">
              <img src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop" alt="Grilled Chicken" className="img-saturate" />
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres Clés */}
      <section className="section-stats">
        <div className="container stats-grid">
          <div className="stat-item animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <div className="stat-number">{counter}+</div>
            <div className="stat-label">Ans d'expérience à Lomé</div>
          </div>
          <div className="stat-item animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="stat-number">2</div>
            <div className="stat-label">Pays en Afrique de l'Ouest</div>
          </div>
          <div className="stat-item animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="stat-number stat-text">9h – 23h</div>
            <div className="stat-label">Ouvert 7 jours sur 7</div>
          </div>
          <div className="stat-item animate-fade-in-up" style={{ animationDelay: '450ms' }}>
            <div className="stat-number">4.7</div>
            <div className="stat-label">Note de nos clients / 5</div>
          </div>
        </div>
      </section>

      {/* Promos */}
      <section className="section-promos">
        <div className="container">
          <div className="promos-header animate-fade-in-up">
            <h2 className="h2-section"><Tag size={28} color="#D4962A" /> Offres du moment</h2>
            <p>Disponibles aujourd'hui · Commandez avant 23h</p>
          </div>

          <div className="promos-grid">
            {promos.map((promo, idx) => (
              <div key={promo.id} className="animate-fade-in-up" style={{ animationDelay: `${200 * idx}ms` }}>
                <PromoCard promo={promo} onOrder={() => navigate('/menu')} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi B to B */}
      <section className="section-why">
        <div className="container why-grid">
          <div className="why-col animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <Flame size={40} color="#D4962A" />
            <h3 className="why-title">Fait avec passion</h3>
            <p className="why-desc">Épices broyées chaque matin, légumes sourcés au marché d'Adidogomé. La fraîcheur n'est pas un argument marketing — c'est une habitude ancrée depuis l'ouverture.</p>
          </div>
          <div className="why-col animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <Clock size={40} color="#D4962A" />
            <h3 className="why-title">Ouvert jusqu'à 23h</h3>
            <p className="why-desc">Que vous arriviez à 9h pour le petit-déjeuner ou à 22h après une longue journée, les cuisines sont allumées. 7 jours sur 7, sans exception.</p>
          </div>
          <div className="why-col animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <MapPin size={40} color="#D4962A" />
            <h3 className="why-title">Au cœur d'Adidogomé</h3>
            <p className="why-desc">Boulevard du 30 Août, Douane. Un emplacement de passage, facile d'accès, où familles, étudiants et professionnels se croisent autour des mêmes saveurs.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-testimonials">
        <div className="container testimonials-grid">
          {[
            { t: "Le meilleur shawarma de Lomé. Je viens ici tous les vendredis soir depuis deux ans.", n: "Kofi A.", d: "Il y a 3 jours" },
            { t: "Ouvert tard, plats frais, prix honnêtes. B To B, c'est ma cantine de quartier.", n: "Marie-Claire T.", d: "Il y a 1 semaine" },
            { t: "Le mezze complet est parfait pour partager en famille. On revient sans hésiter.", n: "Ibrahim S.", d: "Il y a 2 semaines" }
          ].map((item, idx) => (
            <div className="testimonial-card animate-fade-in-up" style={{ animationDelay: `${150 * idx}ms` }} key={idx}>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} color="#D4962A" fill="#D4962A" />)}
              </div>
              <p className="testimonial-text">"{item.t}"</p>
              <div className="testimonial-author">{item.n} · {item.d}</div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
