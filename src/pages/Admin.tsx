import { useState } from 'react';
import { Lock, LogOut, Save, Pencil, Trash2, Copy, LayoutGrid, Settings, Tag, ChevronUp, ChevronDown } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_MENU_ITEMS, DEFAULT_CATEGORIES, DEFAULT_PROMOS, DEFAULT_RESTAURANT_INFO } from '../store/defaultData';
import './Admin.css';

const ADMIN_PASSWORD = "btob2025";

export function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('MENU');

  // We use useLocalStorage to persist the edits
  const [menuItems, setMenuItems] = useLocalStorage('btob_menu_items', DEFAULT_MENU_ITEMS);
  const [categories, setCategories] = useLocalStorage('btob_categories', DEFAULT_CATEGORIES);
  const [promos, setPromos] = useLocalStorage('btob_promos', DEFAULT_PROMOS);
  const [settings, setSettings] = useLocalStorage('btob_settings', DEFAULT_RESTAURANT_INFO);

  const [toastMsg, setToastMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("Mot de passe incorrect");
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Basic CRUD for menu items (mock implementations for brevity)
  const toggleItemAvailability = (id: string) => {
    setMenuItems(prev => prev.map(item => item.id === id ? { ...item, available: !item.available } : item));
  };

  const deleteItem = (id: string) => {
    if (window.confirm("Supprimer ce plat ?")) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
      showToast("Plat supprimé");
    }
  };

  const togglePromo = (id: string) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const deletePromo = (id: string) => {
    if (window.confirm("Supprimer cette promotion ?")) {
      setPromos(prev => prev.filter(p => p.id !== id));
      showToast("Promotion supprimée");
    }
  };

  const deleteCategory = (cat: string) => {
    if (window.confirm(`Supprimer la catégorie "${cat}" ?`)) {
      setCategories(prev => prev.filter(c => c !== cat));
      showToast("Catégorie supprimée");
    }
  };

  const exportData = () => {
    const data = { menuItems, categories, promos, settings };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    showToast("Configuration copiée dans le presse-papier");
  };

  const resetData = () => {
    if (window.confirm("ATTENTION : Cette action réinitialisera toutes les données. Continuer ?")) {
      setMenuItems(DEFAULT_MENU_ITEMS);
      setCategories(DEFAULT_CATEGORIES);
      setPromos(DEFAULT_PROMOS);
      setSettings(DEFAULT_RESTAURANT_INFO);
      showToast("Données réinitialisées");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h1 className="admin-login-title">B To B · Admin</h1>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="input-group">
              <Lock size={20} className="input-icon" />
              <input 
                type="password" 
                placeholder="Mot de passe" 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-admin-login">Entrer</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar-title">B To B — Dashboard</h2>
        <nav className="admin-nav">
          <button className={activeTab === 'MENU' ? 'active' : ''} onClick={() => setActiveTab('MENU')}>
            <LayoutGrid size={18} /> Menu
          </button>
          <button className={activeTab === 'PROMOS' ? 'active' : ''} onClick={() => setActiveTab('PROMOS')}>
            <Tag size={18} /> Promotions
          </button>
          <button className={activeTab === 'CATEGORIES' ? 'active' : ''} onClick={() => setActiveTab('CATEGORIES')}>
            <LayoutGrid size={18} /> Catégories
          </button>
          <button className={activeTab === 'SETTINGS' ? 'active' : ''} onClick={() => setActiveTab('SETTINGS')}>
            <Settings size={18} /> Paramètres
          </button>
          <button className={activeTab === 'EXPORT' ? 'active' : ''} onClick={() => setActiveTab('EXPORT')}>
            <Copy size={18} /> Export
          </button>
        </nav>
        
        <button className="btn-logout" onClick={() => setIsAuthenticated(false)}>
          <LogOut size={18} /> Déconnexion
        </button>
      </aside>

      <main className="admin-main">
        {toastMsg && <div className="admin-toast">{toastMsg}</div>}
        
        {activeTab === 'MENU' && (
          <div className="admin-section">
            <div className="admin-header">
              <h2>Menu</h2>
              <button className="btn-admin-action" onClick={() => alert("Non implémenté dans la démo")}>+ Ajouter plat</button>
            </div>
            <div className="admin-list">
              {menuItems.map(item => (
                <div className="admin-list-item" key={item.id}>
                  <div className="item-info">
                    <span className="item-cat">{item.category}</span>
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">{item.price} FCFA</span>
                  </div>
                  <div className="item-actions">
                    <label className="toggle-switch">
                      <input type="checkbox" checked={item.available} onChange={() => toggleItemAvailability(item.id)} />
                      <span className="slider"></span>
                    </label>
                    <button className="btn-icon"><Pencil size={16} /></button>
                    <button className="btn-icon text-danger" onClick={() => deleteItem(item.id)}><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'PROMOS' && (
          <div className="admin-section">
            <div className="admin-header">
              <h2>Promotions</h2>
              <button className="btn-admin-action" onClick={() => alert("Non implémenté dans la démo")}>+ Ajouter promo</button>
            </div>
            <div className="admin-list">
              {promos.map(promo => (
                <div className="admin-list-item" key={promo.id}>
                  <div className="item-info">
                    <span className="item-name">{promo.title}</span>
                    <span className="item-price">{promo.promoPrice} FCFA</span>
                  </div>
                  <div className="item-actions">
                    <label className="toggle-switch">
                      <input type="checkbox" checked={promo.active} onChange={() => togglePromo(promo.id)} />
                      <span className="slider"></span>
                    </label>
                    <button className="btn-icon"><Pencil size={16} /></button>
                    <button className="btn-icon text-danger" onClick={() => deletePromo(promo.id)}><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'CATEGORIES' && (
          <div className="admin-section">
            <div className="admin-header">
              <h2>Catégories</h2>
              <button className="btn-admin-action" onClick={() => alert("Non implémenté dans la démo")}>+ Ajouter catégorie</button>
            </div>
            <div className="admin-list">
              {categories.map((cat) => (
                <div className="admin-list-item" key={cat}>
                  <div className="item-info">
                    <span className="item-name">{cat}</span>
                    <span className="item-cat">{menuItems.filter(i => i.category === cat).length} plat(s)</span>
                  </div>
                  <div className="item-actions">
                    <button className="btn-icon"><ChevronUp size={16} /></button>
                    <button className="btn-icon"><ChevronDown size={16} /></button>
                    <button className="btn-icon"><Pencil size={16} /></button>
                    <button className="btn-icon text-danger" onClick={() => deleteCategory(cat)}><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'SETTINGS' && (
          <div className="admin-section">
            <div className="admin-header">
              <h2>Paramètres du Restaurant</h2>
              <button className="btn-admin-action" onClick={() => showToast("Paramètres sauvegardés")}><Save size={18} /> Sauvegarder</button>
            </div>
            <div className="admin-form">
              <div className="form-group">
                <label>Nom du restaurant</label>
                <input type="text" value={settings.name} onChange={e => setSettings({...settings, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Tagline</label>
                <input type="text" value={settings.tagline} onChange={e => setSettings({...settings, tagline: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Numéro WhatsApp (sans +)</label>
                <input type="text" value={settings.whatsapp} onChange={e => setSettings({...settings, whatsapp: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Horaires</label>
                <input type="text" value={settings.hours} onChange={e => setSettings({...settings, hours: e.target.value})} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'EXPORT' && (
          <div className="admin-section">
            <div className="admin-header">
              <h2>Export & Import</h2>
            </div>
            <div className="admin-actions-col">
              <p>Vous pouvez copier la configuration JSON actuelle ou réinitialiser le système aux valeurs par défaut.</p>
              <button className="btn-admin-action" onClick={exportData}><Copy size={16} /> Copier JSON Configuration</button>
              <button className="btn-admin-danger" onClick={resetData}><Trash2 size={16} /> Réinitialiser aux données par défaut</button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
