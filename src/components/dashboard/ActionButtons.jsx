import React from 'react';
import { Wallet, Zap, CreditCard, FileText } from 'lucide-react';

const ActionButtons = ({ onSend, onTransfer, onPay, onPayBills }) => {
  const actions = [
    {
      icon: <Wallet size={24} strokeWidth={1.5} />,
      label: 'Ver saldos y movimientos',
      onClick: onSend,
    },
    {
      icon: <Zap size={24} strokeWidth={1.5} />,
      label: 'Transferir Plata',
      onClick: onTransfer,
    },
    {
      icon: <CreditCard size={24} strokeWidth={1.5} />,
      label: 'Pagar tarjetas y créditos',
      onClick: onPay,
    },
    {
      icon: <FileText size={24} strokeWidth={1.5} />,
      label: 'Pagar factura',
      onClick: onPayBills,
    },
  ];

  return (
    <div className="px-4 mt-6">
      <h3 className="text-base font-light text-white mb-4">Transacciones principales</h3>

      <div className="grid grid-cols-4 gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-14 h-14 bg-[#3A3A3A] rounded-2xl flex items-center justify-center
                           group-hover:bg-[#424242] transition-colors">
              <span className="text-white/90">
                {action.icon}
              </span>
            </div>
            <span className="text-[9px] text-text-secondary font-light text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ActionButtons;
