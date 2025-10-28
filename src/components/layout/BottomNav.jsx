import React from 'react';
import { Home, CreditCard, Search, FileText, Settings } from 'lucide-react';

export const BottomNav = ({ activeTab = 'inicio', onTabChange }) => {
    const tabs = [
        {
            id: 'inicio',
            label: 'Inicio',
            icon: Home,
        },
        {
            id: 'transacciones',
            label: 'Transacciones',
            icon: CreditCard,
        },
        {
            id: 'explorar',
            label: 'Explorar',
            icon: Search,
        },
        {
            id: 'tramites',
            label: 'Trámites y solicitudes',
            icon: FileText,
        },
        {
            id: 'ajustes',
            label: 'Ajustes',
            icon: Settings,
        },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border">
            <div className="grid grid-cols-5 h-18">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`flex flex-col items-center justify-center gap-1 transition-colors duration-200
                         ${isActive ? 'bg-primary-yellow' : 'bg-transparent'}`}
                        >
                            <Icon
                                size={22}
                                strokeWidth={1.5}
                                className={isActive ? 'text-dark-bg' : 'text-text-secondary'}
                            />
                            <span
                                className={`text-tiny font-light text-center px-1
                           ${isActive ? 'text-dark-bg' : 'text-text-tertiary'}`}
                            >
                                {tab.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
