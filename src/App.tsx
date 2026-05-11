import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Kitchen } from './pages/Kitchen';
import { Admin } from './pages/Admin';
import { SplashScreen } from './components/ui/SplashScreen';
import './index.css';

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem('btob_splashed');
  });

  const handleSplashComplete = () => {
    sessionStorage.setItem('btob_splashed', 'true');
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Router>
        <Routes>
        {/* Public Routes with Layout (Sidebar, BottomNav, Footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu scanMode={false} />} />
          <Route path="/menu/scan" element={<Menu scanMode={true} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Specialized Routes without Layout */}
        <Route path="/cuisine" element={<Kitchen />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
    </>
  );
}
