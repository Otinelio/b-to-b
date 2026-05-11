import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { CartFAB } from '../cart/CartFAB';
import { CartDrawer } from '../cart/CartDrawer';
import './Layout.css';

export function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  const isScanMode = location.pathname === '/menu/scan';

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="layout-root">
      <Sidebar />
      
      <main className="layout-with-sidebar">
        <Outlet />
        <Footer />
      </main>

      <BottomNav />

      <CartFAB onClick={() => setIsCartOpen(true)} />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        scanMode={isScanMode} 
      />
    </div>
  );
}
