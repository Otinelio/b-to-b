import { useState, useEffect } from 'react';
import { Hash } from 'lucide-react';
import { MenuCard } from '../components/ui/MenuCard';
import { TableModal } from '../components/ui/TableModal';
import { OrderTracking } from '../components/ui/OrderTracking';
import { useCart } from '../hooks/useCart';
import { DEFAULT_MENU_ITEMS, DEFAULT_CATEGORIES } from '../store/defaultData';
import './Menu.css';
import './MenuScan.css';

interface MenuProps {
  scanMode?: boolean;
}

export function Menu({ scanMode = false }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Toutes');
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const { cartItems, addToCart, updateQty } = useCart();
  const items = DEFAULT_MENU_ITEMS;
  const categories = ['Toutes', ...DEFAULT_CATEGORIES];

  useEffect(() => {
    if (scanMode) {
      const storedTable = window.localStorage.getItem('btob_tableNumber');
      if (storedTable) {
        setTableNumber(storedTable);
      }
    }
  }, [scanMode]);

  const handleTableConfirm = (table: string) => {
    window.localStorage.setItem('btob_tableNumber', table);
    setTableNumber(table);
  };

  const handleChangeTable = () => {
    window.localStorage.removeItem('btob_tableNumber');
    setTableNumber(null);
  };

  const filteredItems = activeCategory === 'Toutes' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="menu-page">
      
      {/* Table Modal for Scan Mode */}
      {scanMode && !tableNumber && (
        <TableModal onConfirm={handleTableConfirm} />
      )}

      {/* Hero Compact */}
      <section className="menu-hero">
        <div className="menu-hero-bg">
          <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop" alt="Kitchen" />
          <div className="menu-hero-overlay"></div>
        </div>
        <div className="container menu-hero-content animate-fade-in-up">
          <h1 className="menu-hero-title">Notre Menu</h1>
          <p className="menu-hero-subtitle">Cuisinée à la minute · Toutes les catégories</p>
        </div>
      </section>

      {/* Content wrapper */}
      <div className="menu-content-wrapper">
        
        {/* Sticky Table Banner (Scan Mode Only) */}
        {scanMode && tableNumber && (
          <div className="scan-table-banner">
            <div className="container banner-content">
              <div className="banner-table-info">
                <Hash size={16} color="#D4962A" />
                <span>Table {tableNumber}</span>
              </div>
              <button className="btn-change-table" onClick={handleChangeTable}>
                Changer de table
              </button>
            </div>
          </div>
        )}

        {/* Sticky Filters */}
        <div className="menu-filters-wrapper">
          <div className="container menu-filters">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Order Tracking Panel (Scan Mode Only) */}
        {scanMode && tableNumber && (
          <OrderTracking tableNumber={tableNumber} />
        )}

        {/* Menu Grid */}
        <div className="container menu-grid-container">
          <div className="menu-grid">
            {filteredItems.map((item, idx) => {
              const cartItem = cartItems.find(i => i.id === item.id);
              return (
                <div key={item.id} className="animate-fade-in-up" style={{ animationDelay: `${(idx % 6) * 100}ms` }}>
                  <MenuCard 
                    item={item} 
                    cartItem={cartItem}
                    onAdd={() => addToCart(item)}
                    onUpdateQty={(delta) => updateQty(item.id, delta)}
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
