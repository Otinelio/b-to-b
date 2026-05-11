import { useEffect, useState } from 'react';
import './SplashScreen.css';

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 2700);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <h1 className="splash-title">B TO B</h1>
        <div className="splash-line"></div>
        <p className="splash-tagline">Breakfast to Breakfast · Lomé, Togo</p>
      </div>
    </div>
  );
}
