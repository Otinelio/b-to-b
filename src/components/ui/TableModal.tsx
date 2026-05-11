import { useState } from 'react';
import { Hash } from 'lucide-react';
import './TableModal.css';

interface TableModalProps {
  onConfirm: (tableNum: string) => void;
}

export function TableModal({ onConfirm }: TableModalProps) {
  const [table, setTable] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (table.trim()) {
      onConfirm(table.trim());
    }
  };

  return (
    <div className="table-modal-overlay">
      <div className="table-modal-card animate-modal-enter">
        <Hash size={44} color="#D4962A" />
        <h2 className="table-modal-title">Votre numéro de table ?</h2>
        <p className="table-modal-subtitle">Entrez le numéro inscrit sur votre table</p>
        
        <form onSubmit={handleSubmit} className="table-modal-form">
          <input 
            type="text" 
            className="table-modal-input" 
            value={table}
            onChange={(e) => setTable(e.target.value)}
            placeholder="Ex: 4"
            autoFocus
          />
          <button type="submit" className="btn-table-confirm" disabled={!table.trim()}>
            Confirmer
          </button>
        </form>
      </div>
    </div>
  );
}
