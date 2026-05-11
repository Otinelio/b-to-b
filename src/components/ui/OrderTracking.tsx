import { useEffect, useState } from 'react';
import { Clock, ChefHat, CheckCircle, Hash } from 'lucide-react';
import { useOrders } from '../../hooks/useOrders';

import './OrderTracking.css';

interface OrderTrackingProps {
  tableNumber: string;
}

export function OrderTracking({ tableNumber }: OrderTrackingProps) {
  const { orders, removeOrder } = useOrders();
  const [closedOrders, setClosedOrders] = useState<string[]>([]);
  
  // Filter active orders for this table
  const activeOrders = orders.filter(o => o.tableNumber === tableNumber && o.status !== 'done');
  
  // Check for orders that just became "done"
  useEffect(() => {
    const newlyDone = orders.filter(o => o.tableNumber === tableNumber && o.status === 'done' && !closedOrders.includes(o.id));
    
    if (newlyDone.length > 0) {
      newlyDone.forEach(o => {
        setClosedOrders(prev => [...prev, o.id]);
        
        // Show briefly then clear everything
        setTimeout(() => {
          removeOrder(o.id);
          window.localStorage.removeItem('btob_tableNumber');
          window.localStorage.removeItem('btob_cart');
          // Reload the page to show TableModal again
          window.location.reload();
        }, 3500);
      });
    }
  }, [orders, tableNumber, closedOrders, removeOrder]);

  if (activeOrders.length === 0 && closedOrders.length === 0) {
    return null;
  }

  return (
    <div className="order-tracking-container animate-fade-in-up">
      <div className="order-tracking-panel">
        
        <h2 className="tracking-title">Suivi de vos commandes</h2>
        <p className="tracking-subtitle">Mis à jour en temps réel</p>

        {closedOrders.length > 0 && (
          <div className="order-closed-msg animate-modal-enter">
            <CheckCircle size={40} color="#3D5236" />
            <span className="font-cormorant">Commande clôturée !</span>
          </div>
        )}

        {activeOrders.map(order => (
          <div className="tracking-card" key={order.id}>
            <div className="tracking-card-header">
              <div className="tracking-card-id">
                <Hash size={14} />
                <span>Table {order.tableNumber} · Commande #{order.id.substring(order.id.length - 6)}</span>
              </div>
              <span className="tracking-time">
                {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            <ul className="tracking-items">
              {order.items.map((item, idx) => (
                <li key={idx}>• {item.name} × {item.qty}</li>
              ))}
            </ul>

            <div className="tracking-timeline">
              {/* Timeline Line */}
              <div className="timeline-line-bg">
                <div 
                  className="timeline-line-fill" 
                  style={{ 
                    width: order.status === 'pending' ? '0%' : order.status === 'preparing' ? '50%' : '100%' 
                  }}
                ></div>
              </div>

              {/* Step 1 */}
              <div className={`timeline-step ${order.status === 'pending' ? 'active-pending' : 'passed'}`}>
                <div className="step-icon"><Clock size={18} /></div>
                <span className="step-label">En attente</span>
              </div>

              {/* Step 2 */}
              <div className={`timeline-step ${order.status === 'preparing' ? 'active-preparing' : order.status === 'ready' ? 'passed' : ''}`}>
                <div className="step-icon"><ChefHat size={18} /></div>
                <span className="step-label">En préparation</span>
              </div>

              {/* Step 3 */}
              <div className={`timeline-step ${order.status === 'ready' ? 'active-ready' : ''}`}>
                <div className="step-icon"><CheckCircle size={18} /></div>
                <span className="step-label">Prête</span>
                {order.status === 'ready' && <div className="confetti-effect"></div>}
              </div>

            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
}
