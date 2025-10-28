import React from 'react';
import { Lock } from 'lucide-react';

const DynamicKey = ({ code = '137 849' }) => {
    return (
        <div className="px-4 mt-4">
            <div className="bg-[#3A3A3A] rounded-2xl p-4 flex items-center gap-4 shadow-lg">
                {/* Gráfico circular */}
                <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 relative">
                        {/* Círculo de fondo */}
                        <div className="absolute inset-0 rounded-full bg-[#2D2D2D]"></div>

                        {/* Gráfico SVG */}
                        <svg className="w-14 h-14 transform -rotate-90 relative z-10" viewBox="0 0 56 56">
                            {/* Segmento amarillo */}
                            <circle
                                cx="28"
                                cy="28"
                                r="24"
                                fill="none"
                                stroke="#FFDD00"
                                strokeWidth="4"
                                strokeDasharray="40 110"
                                strokeLinecap="round"
                            />
                            {/* Segmento cyan */}
                            <circle
                                cx="28"
                                cy="28"
                                r="24"
                                fill="none"
                                stroke="#06B6D4"
                                strokeWidth="4"
                                strokeDasharray="35 115"
                                strokeDashoffset="-40"
                                strokeLinecap="round"
                            />
                            {/* Segmento naranja */}
                            <circle
                                cx="28"
                                cy="28"
                                r="24"
                                fill="none"
                                stroke="#F59E0B"
                                strokeWidth="4"
                                strokeDasharray="25 125"
                                strokeDashoffset="-75"
                                strokeLinecap="round"
                            />
                            {/* Segmento morado */}
                            <circle
                                cx="28"
                                cy="28"
                                r="24"
                                fill="none"
                                stroke="#A78BFA"
                                strokeWidth="4"
                                strokeDasharray="30 120"
                                strokeDashoffset="-100"
                                strokeLinecap="round"
                            />
                        </svg>

                        {/* Icono de candado en el centro */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Lock size={16} className="text-white/60" strokeWidth={2} />
                        </div>
                    </div>
                </div>

                {/* Texto */}
                <div className="flex-1">
                    <p className="text-xs text-text-secondary font-light mb-0.5">Clave Dinámica</p>
                    <p className="text-2xl font-light text-white tracking-wide">{code}</p>
                </div>

                {/* Flecha derecha */}
                <button className="text-white/40 flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default DynamicKey;
