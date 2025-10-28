import React from 'react';

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    fullWidth = false,
    onClick,
    disabled = false,
    className = ''
}) => {
    const baseStyles = 'font-medium rounded-button transition-all duration-200 active:scale-95 flex items-center justify-center gap-2';

    const variants = {
        primary: 'bg-primary-yellow text-dark-bg shadow-button hover:bg-primary-yellow-dark',
        secondary: 'bg-dark-card text-text-primary shadow-button hover:bg-dark-card-light',
        outline: 'bg-transparent text-text-primary border border-dark-border hover:bg-dark-card',
        ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-dark-card',
    };

    const sizes = {
        sm: 'py-2 px-4 text-small',
        md: 'py-3 px-6 text-body',
        lg: 'py-4 px-8 text-h3',
    };

    const widthClass = fullWidth ? 'w-full' : '';
    const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${disabledClass} ${className}`}
        >
            {icon && <span className="text-xl">{icon}</span>}
            {children}
        </button>
    );
};

export default Button;
