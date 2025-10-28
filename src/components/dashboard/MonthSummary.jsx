import React from 'react';
import Card from '../ui/Card';

const MonthSummary = ({ totalIncome = 0, totalExpenses = 0, budget = 0 }) => {
    const remaining = totalIncome - totalExpenses;
    const percentSpent = budget > 0 ? ((totalExpenses / budget) * 100).toFixed(0) : 0;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="px-4 mt-4">
            <h3 className="text-lg font-light text-text-primary mb-3">
                Resumen del mes
            </h3>

            <Card className="bg-dark-card border border-dark-border" padding="default">
                <div className="grid grid-cols-3 gap-4">
                    {/* Ingresos */}
                    <div className="text-center">
                        <p className="text-[10px] text-text-tertiary mb-1">Ingresos</p>
                        <p className="text-sm font-medium text-success">
                            {formatCurrency(totalIncome)}
                        </p>
                    </div>

                    {/* Gastos */}
                    <div className="text-center">
                        <p className="text-[10px] text-text-tertiary mb-1">Gastos</p>
                        <p className="text-sm font-medium text-error">
                            {formatCurrency(totalExpenses)}
                        </p>
                    </div>

                    {/* Disponible */}
                    <div className="text-center">
                        <p className="text-[10px] text-text-tertiary mb-1">Disponible</p>
                        <p className={`text-sm font-medium ${remaining >= 0 ? 'text-primary-yellow' : 'text-error'}`}>
                            {formatCurrency(remaining)}
                        </p>
                    </div>
                </div>

                {/* Barra de progreso */}
                {budget > 0 && (
                    <div className="mt-4">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-[10px] text-text-tertiary">Presupuesto usado</p>
                            <p className="text-[10px] text-text-secondary">{percentSpent}%</p>
                        </div>
                        <div className="w-full bg-dark-bg rounded-full h-2">
                            <div
                                className={`h-2 rounded-full transition-all ${percentSpent > 90 ? 'bg-error' : percentSpent > 70 ? 'bg-warning' : 'bg-success'
                                    }`}
                                style={{ width: `${Math.min(percentSpent, 100)}%` }}
                            />
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default MonthSummary;
