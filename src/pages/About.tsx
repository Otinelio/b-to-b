import { Globe } from 'lucide-react';
import './About.css';

export function About() {
  return (
    <div className="about-page">
      
      {/* Hero Split */}
      <section className="about-hero-split">
        <div className="about-hero-left">
          <h1 className="about-hero-title animate-fade-in-up">Notre<br/>histoire.</h1>
          <div className="about-hero-line animate-fade-in-up" style={{ animationDelay: '200ms' }}></div>
        </div>
        <div className="about-hero-right">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop" alt="Restaurant Interior" className="about-hero-img" />
          <div className="about-hero-overlay"></div>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="container story-content">
          <p className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            Née de la passion pour la cuisine du Levant, Breakfast To Breakfast a ouvert ses portes à Adidogomé avec une promesse simple : proposer des saveurs méditerranéennes authentiques à des prix accessibles pour toutes les familles de Lomé. Du shawarma fumé au falafel croustillant, du mezze généreux au petit-déjeuner complet, chaque plat est préparé avec soin dans notre cuisine ouverte dès l'aube.
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            B To B c'est la rencontre entre la générosité de la table libanaise — le shawarma qui déborde, le mezze qu'on partage, la chaleur des grandes tablées — et l'énergie togolaise qui transforme chaque repas en moment de communauté, chaque habitué en membre de la famille.
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            Aujourd'hui présents à Lomé et à Accra, nous servons des centaines de clients par jour avec la même exigence : des ingrédients frais sourcés localement, des recettes fidèles à la tradition libanaise, et un accueil chaleureux du premier au dernier client de la journée.
          </p>
        </div>
      </section>

      {/* Presence */}
      <section className="about-presence">
        <div className="container">
          <div className="presence-header animate-fade-in-up">
            <Globe size={40} color="#D4962A" />
            <h2 className="h2-section">Notre présence</h2>
            <p>De Beyrouth au Golfe de Guinée</p>
          </div>

          <div className="presence-map animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="map-point point-lome">
              <div className="pulse-ring"></div>
              <div className="point-dot"></div>
              <span className="point-label">Lomé, Togo</span>
            </div>
            <div className="map-point point-accra">
              <div className="pulse-ring"></div>
              <div className="point-dot"></div>
              <span className="point-label">Accra, Ghana</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
