import React, { useState } from 'react';
import Header from '../components/layout/Header';
import BalanceCard from '../components/dashboard/BalanceCard';
import ActionButtons from '../components/dashboard/ActionButtons';
import MonthSummary from '../components/dashboard/MonthSummary';
import Categories from '../components/dashboard/Categories';

const Dashboard = () => {
    const [showBalance, setShowBalance] = useState(true);
    const [balance] = useState(2450000);

    // Datos de ejemplo para el resumen
    const [totalIncome] = useState(3000000);
    const [totalExpenses] = useState(550000);
    const [budget] = useState(2000000);

    const handleToggleBalance = () => {
        setShowBalance(!showBalance);
    };

    const handleViewDetails = () => {
        console.log('Ver detalles de cuenta');
    };

    const handleAddExpense = () => {
        console.log('Agregar gasto');
    };

    const handleAddIncome = () => {
        console.log('Agregar ingreso');
    };

    const handleViewBudget = () => {
        console.log('Ver presupuesto');
    };

    const handleCategoryClick = (category) => {
        console.log('Categoría seleccionada:', category);
    };

    return (
        <div className="min-h-screen bg-dark-bg pb-24 max-w-md mx-auto">
            <Header userName="Alejandra" />

            <BalanceCard
                balance={balance}
                accountNumber="****4321"
                showBalance={showBalance}
                onToggleBalance={handleToggleBalance}
                onViewDetails={handleViewDetails}
            />

            <ActionButtons
                onAddExpense={handleAddExpense}
                onAddIncome={handleAddIncome}
                onViewBudget={handleViewBudget}
            />

            <MonthSummary
                totalIncome={totalIncome}
                totalExpenses={totalExpenses}
                budget={budget}
            />

            <Categories onCategoryClick={handleCategoryClick} />
        </div>
    );
};

export default Dashboard;
