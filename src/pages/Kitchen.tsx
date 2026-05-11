import { useEffect, useState, useRef } from 'react';
import { ChefHat, CheckCircle, X, Volume2, VolumeX, Maximize2, Hash } from 'lucide-react';
import { useOrders } from '../hooks/useOrders';
import type { Order } from '../types';
import './Kitchen.css';

function playNewOrderAlert() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();

    const playBip = (startTime: number, frequency = 880) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = frequency;
      osc.type = "sine";
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.4, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
      osc.start(startTime);
      osc.stop(startTime + 0.35);
    };

    playBip(ctx.currentTime, 880);
    playBip(ctx.currentTime + 0.4, 1100);
  } catch (e) {
    console.error("Audio Context failed", e);
  }
}

export function Kitchen() {
  const { orders, updateOrderStatus } = useOrders();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const soundIntervalRef = useRef<number | null>(null);

  const activeOrders = orders.filter(o => o.status !== 'done');
  const pendingOrders = activeOrders.filter(o => o.status === 'pending');

  // Request fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Handle sound loop
  useEffect(() => {
    if (soundEnabled && pendingOrders.length > 0) {
      // Play immediately
      playNewOrderAlert();
      // Loop every 6 seconds
      soundIntervalRef.current = window.setInterval(() => {
        playNewOrderAlert();
      }, 6000);
    } else {
      if (soundIntervalRef.current) {
        clearInterval(soundIntervalRef.current);
      }
    }

    return () => {
      if (soundIntervalRef.current) clearInterval(soundIntervalRef.current);
    };
  }, [pendingOrders.length, soundEnabled]);

  const handleAction = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
  };

  const handleReject = (orderId: string) => {
    if (window.confirm("Rejeter cette commande ?")) {
      handleAction(orderId, 'done'); // Status marked as done to clear it from views
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return '#C0392B';
      case 'preparing': return '#D4962A';
      case 'ready': return '#3D5236';
      default: return '#C0392B';
    }
  };

  const getStatusBorderClass = (status: string) => {
    switch(status) {
      case 'pending': return 'border-pending bg-pending';
      case 'preparing': return 'border-preparing bg-preparing';
      case 'ready': return 'border-ready bg-ready';
      default: return 'border-pending bg-pending';
    }
  };

  const getTimeElapsed = (timestamp: string) => {
    const minElapsed = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / 60000);
    return minElapsed;
  };

  return (
    <div className="kitchen-page">
      
      {/* Header Cuisine */}
      <header className="kitchen-header">
        <div className="kitchen-header-left">
          <h1>B To B · Cuisine</h1>
          <p>Écran des commandes · Mis à jour en temps réel</p>
        </div>
        
        <div className="kitchen-header-right">
          <div className="kitchen-stats">
            {activeOrders.length} commande(s) active(s)
          </div>
          
          <button className="btn-kitchen-action" onClick={() => setSoundEnabled(!soundEnabled)}>
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>Son {soundEnabled ? 'activé' : 'désactivé'}</span>
          </button>
          
          <button className="btn-kitchen-action" onClick={toggleFullscreen}>
            <Maximize2 size={18} />
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="kitchen-grid">
        {activeOrders.length === 0 ? (
          <div className="kitchen-empty">
            <ChefHat size={64} color="rgba(242, 232, 213, 0.15)" />
            <h2>Aucune commande en attente.</h2>
            <p>Les nouvelles commandes apparaîtront ici automatiquement.</p>
          </div>
        ) : (
          <div className="ticket-list">
            {activeOrders.map(order => {
              const elapsed = getTimeElapsed(order.timestamp);
              const color = getStatusColor(order.status);
              
              return (
                <div className={`kitchen-ticket ${getStatusBorderClass(order.status)} animate-ticket-enter`} key={order.id}>
                  
                  <div className="ticket-header">
                    <div className="ticket-table" style={{ color }}>
                      <Hash size={20} />
                      <span className="font-cormorant">{order.tableNumber}</span>
                    </div>
                    <div className="ticket-time">
                      <span>{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className={`time-elapsed ${elapsed > 5 && order.status === 'pending' ? 'urgent' : ''}`}>
                        Il y a {elapsed} min
                      </span>
                    </div>
                  </div>

                  <div className="ticket-separator" style={{ backgroundColor: color }}></div>

                  <ul className="ticket-items">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="ticket-item-name">{item.name}</span>
                        <span className="ticket-item-qty" style={{ color }}>×{item.qty}</span>
                      </li>
                    ))}
                    {order.note && (
                      <li className="ticket-note">Note : {order.note}</li>
                    )}
                  </ul>

                  <div className="ticket-separator" style={{ backgroundColor: color }}></div>

                  <div className="ticket-actions">
                    {order.status === 'pending' && (
                      <button className="btn-ticket-main btn-preparing" onClick={() => handleAction(order.id, 'preparing')}>
                        <ChefHat size={16} /> En préparation
                      </button>
                    )}

                    {order.status === 'preparing' && (
                      <button className="btn-ticket-main btn-ready" onClick={() => handleAction(order.id, 'ready')}>
                        <CheckCircle size={16} /> Prêt à servir
                      </button>
                    )}

                    {order.status === 'ready' && (
                      <button className="btn-ticket-main btn-done" onClick={() => handleAction(order.id, 'done')}>
                        <CheckCircle size={16} /> Clôturer la commande
                      </button>
                    )}

                    {(order.status === 'pending' || order.status === 'preparing') && (
                      <button className="btn-ticket-reject" onClick={() => handleReject(order.id)}>
                        <X size={16} /> Rejeter
                      </button>
                    )}
                  </div>
                  
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
