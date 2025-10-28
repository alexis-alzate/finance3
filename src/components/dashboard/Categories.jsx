import React from 'react';
import { ShoppingCart, Bus, Tv, Zap, Heart, GraduationCap, Home, Coffee } from 'lucide-react';

const Categories = ({ onCategoryClick }) => {
    const categories = [
        {
            id: 'alimentacion',
            name: 'Alimentación',
            icon: <ShoppingCart size={22} strokeWidth={1.5} />,
            color: 'bg-accent-green',
        },
        {
            id: 'transporte',
            name: 'Transporte',
            icon: <Bus size={22} strokeWidth={1.5} />,
            color: 'bg-accent-cyan',
        },
        {
            id: 'entretenimiento',
            name: 'Entretenimiento',
            icon: <Tv size={22} strokeWidth={1.5} />,
            color: 'bg-accent-pink',
        },
        {
            id: 'servicios',
            name: 'Servicios',
            icon: <Zap size={22} strokeWidth={1.5} />,
            color: 'bg-primary-yellow',
        },
        {
            id: 'salud',
            name: 'Salud',
            icon: <Heart size={22} strokeWidth={1.5} />,
            color: 'bg-error',
        },
        {
            id: 'educacion',
            name: 'Educación',
            icon: <GraduationCap size={22} strokeWidth={1.5} />,
            color: 'bg-info',
        },
        {
            id: 'vivienda',
            name: 'Vivienda',
            icon: <Home size={22} strokeWidth={1.5} />,
            color: 'bg-accent-purple',
        },
        {
            id: 'otros',
            name: 'Otros',
            icon: <Coffee size={22} strokeWidth={1.5} />,
            color: 'bg-accent-purple-light',
        },
    ];

    return (
        <div className="px-4 mt-6">
            <h3 className="text-lg font-light text-text-primary mb-4">
                Categorías de gastos
            </h3>

            <div className="grid grid-cols-4 gap-3">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => onCategoryClick(category)}
                        className="flex flex-col items-center gap-2 group"
                    >
                        <div
                            className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center shadow-button group-hover:scale-110 transition-transform duration-200`}
                        >
                            <span className={`${category.id === 'servicios' ? 'text-dark-bg' : 'text-white'}`}>
                                {category.icon}
                            </span>
                        </div>
                        <span className="text-[9px] text-text-secondary font-light text-center">
                            {category.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Categories;
