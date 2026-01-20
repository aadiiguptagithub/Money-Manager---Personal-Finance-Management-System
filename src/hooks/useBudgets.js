import { useState, useEffect, useCallback } from 'react';
import budgetService from '../services/budgetService';
import { useToast } from './useToast';

export const useBudgets = () => {
    const [budgets, setBudgets] = useState([]);
    const [activeBudgets, setActiveBudgets] = useState([]);
    const [exceededBudgets, setExceededBudgets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const toast = useToast();

    const fetchBudgets = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await budgetService.getBudgets();
            if (response.success) {
                setBudgets(response.data);
            }
        } catch (err) {
            setError(err.message);
            toast.error('Failed to fetch budgets');
        } finally {
            setLoading(false);
        }
    }, [toast]);

    const fetchActiveBudgets = async () => {
        try {
            const response = await budgetService.getActiveBudgets();
            if (response.success) {
                setActiveBudgets(response.data);
            }
        } catch (err) {
            toast.error('Failed to fetch active budgets');
        }
    };

    const fetchExceededBudgets = async () => {
        try {
            const response = await budgetService.getExceededBudgets();
            if (response.success) {
                setExceededBudgets(response.data);
            }
        } catch (err) {
            toast.error('Failed to fetch exceeded budgets');
        }
    };

    const createBudget = async (budgetData) => {
        try {
            const response = await budgetService.createBudget(budgetData);
            if (response.success) {
                setBudgets((prev) => [...prev, response.data]);
                toast.success('Budget created successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create budget');
            throw err;
        }
    };

    const updateBudget = async (id, budgetData) => {
        try {
            const response = await budgetService.updateBudget(id, budgetData);
            if (response.success) {
                setBudgets((prev) =>
                    prev.map((budget) => (budget.id === id ? response.data : budget))
                );
                toast.success('Budget updated successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update budget');
            throw err;
        }
    };

    const deleteBudget = async (id) => {
        try {
            const response = await budgetService.deleteBudget(id);
            if (response.success) {
                setBudgets((prev) => prev.filter((budget) => budget.id !== id));
                toast.success('Budget deleted successfully');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to delete budget');
            throw err;
        }
    };

    useEffect(() => {
        fetchBudgets();
    }, []);

    return {
        budgets,
        activeBudgets,
        exceededBudgets,
        loading,
        error,
        fetchBudgets,
        fetchActiveBudgets,
        fetchExceededBudgets,
        createBudget,
        updateBudget,
        deleteBudget,
    };
};
