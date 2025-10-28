import React from 'react';

export const Card = ({
    children,
    className = '',
    hover = false,
    onClick,
    padding = 'default'
}) => {
    const baseStyles = 'bg-dark-card rounded-card shadow-card';
    const hoverStyles = hover ? 'hover:shadow-card-hover hover:bg-dark-card-light cursor-pointer' : '';
    const clickableStyles = onClick ? 'cursor-pointer' : '';

    const paddingStyles = {
        none: 'p-0',
        sm: 'p-4',
        default: 'p-6',
        lg: 'p-8',
    };

    return (
        <div
            onClick={onClick}
            className={`${baseStyles} ${hoverStyles} ${clickableStyles} ${paddingStyles[padding]} ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;
