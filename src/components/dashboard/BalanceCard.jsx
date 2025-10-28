import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

const BalanceCard = ({
    balance = 0,
    accountNumber = '****4321',
    accountName = 'Mi Cuenta Bancolombia 001...',
    showBalance = true,
    onToggleBalance,
    onViewDetails
}) => {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-CO', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    return (
        <div className="px-4 mt-4">
            {/* Mini gráfico - Clave Dinámica */}
            <div className="mb-4 flex items-center gap-3 px-3">
                <div className="relative w-12 h-12">
                    {/* Gráfico circular simplificado */}
                    <svg className="w-12 h-12 transform -rotate-90">
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#FFDD00" strokeWidth="4" strokeDasharray="40 85" />
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#06B6D4" strokeWidth="4" strokeDasharray="30 95" strokeDashoffset="-40" />
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="25 100" strokeDashoffset="-70" />
                        <circle cx="24" cy="24" r="20" fill="none" stroke="#A78BFA" strokeWidth="4" strokeDasharray="30 95" strokeDashoffset="-95" />
                    </svg>
                </div>
                <div>
                    <p className="text-xs text-text-secondary font-light">Clave Dinámica</p>
                    <p className="text-lg font-light text-white">137 849</p>
                </div>
            </div>

            {/* Título sección */}
            <h3 className="text-base font-light text-white mb-3 px-1">Tus cuentas</h3>

            {/* Card de cuenta */}
            <div className="bg-[#3A3A3A] rounded-2xl p-5 relative overflow-hidden">
                <div className="space-y-3">
                    {/* Header con ocultar */}
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-light text-white mb-0.5">{accountName}</p>
                            <p className="text-xs text-text-tertiary">{accountNumber}</p>
                        </div>
                        <button
                            onClick={onToggleBalance}
                            className="text-text-secondary hover:text-white transition-colors ml-3"
                        >
                            {showBalance ? <Eye size={18} strokeWidth={1.5} /> : <EyeOff size={18} strokeWidth={1.5} />}
                        </button>
                    </div>

                    {/* Saldo */}
                    <div className="pt-1 pb-2">
                        <p className="text-xs text-text-tertiary font-light mb-1">Saldo disponible</p>
                        {showBalance ? (
                            <h2 className="text-3xl font-light text-white tracking-tight">
                                $ {formatCurrency(balance)}
                            </h2>
                        ) : (
                            <h2 className="text-3xl font-light text-white tracking-tight">
                                $ ••••••••
                            </h2>
                        )}
                    </div>

                    {/* Botón amarillo */}
                    <button
                        onClick={onViewDetails}
                        className="w-full bg-[#FFDD00] text-black text-sm font-medium py-3.5 rounded-full
                       hover:bg-[#E6C700] active:scale-[0.98] transition-all duration-200"
                    >
                        Conoce más de tu cuenta
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BalanceCard;
