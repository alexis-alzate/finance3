import React from 'react';
import { Bell, HelpCircle, Share2 } from 'lucide-react';

const Header = ({ userName = 'Usuario' }) => {
    return (
        <header className="bg-[#2D2D2D] pt-3 pb-6 px-5">
            {/* Top bar con logo y iconos */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-1">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <span className="text-white text-xs font-light ml-2 italic">Bancolombia</span>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-white/70 hover:text-white transition-colors">
                        <Bell size={20} strokeWidth={1.5} />
                    </button>
                    <button className="text-white/70 hover:text-white transition-colors">
                        <HelpCircle size={20} strokeWidth={1.5} />
                    </button>
                    <button className="text-white/70 hover:text-white transition-colors">
                        <Share2 size={20} strokeWidth={1.5} />
                    </button>
                </div>
            </div>

            {/* Saludo */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-light text-white tracking-tight">
                    <span className="italic">Hola,</span> <span className="font-normal">{userName}</span>
                </h1>
                <button className="text-white/70">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </header>
    );
};

export default Header;
