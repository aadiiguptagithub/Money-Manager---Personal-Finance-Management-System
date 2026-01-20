import { useState, useEffect, useCallback } from 'react';
import transactionService from '../services/transactionService';
import { useToast } from './useToast';

export const useTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const toast = useToast();

    const fetchTransactions = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await transactionService.getTransactions();
            if (response.success) {
                setTransactions(response.data);
            }
        } catch (err) {
            setError(err.message);
            toast.error('Failed to fetch transactions');
        } finally {
            setLoading(false);
        }
    }, [toast]);

    const fetchByDateRange = async (startDate, endDate) => {
        setLoading(true);
        setError(null);
        try {
            const response = await transactionService.getTransactionsByDateRange(startDate, endDate);
            if (response.success) {
                setTransactions(response.data);
            }
        } catch (err) {
            setError(err.message);
            toast.error('Failed to fetch transactions');
        } finally {
            setLoading(false);
        }
    };

    const createTransaction = async (transactionData) => {
        try {
            const response = await transactionService.createTransaction(transactionData);
            if (response.success) {
                setTransactions((prev) => [response.data, ...prev]);
                toast.success('Transaction created successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create transaction');
            throw err;
        }
    };

    const updateTransaction = async (id, transactionData) => {
        try {
            const response = await transactionService.updateTransaction(id, transactionData);
            if (response.success) {
                setTransactions((prev) =>
                    prev.map((txn) => (txn.id === id ? response.data : txn))
                );
                toast.success('Transaction updated successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update transaction');
            throw err;
        }
    };

    const deleteTransaction = async (id) => {
        try {
            const response = await transactionService.deleteTransaction(id);
            if (response.success) {
                setTransactions((prev) => prev.filter((txn) => txn.id !== id));
                toast.success('Transaction deleted successfully');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to delete transaction');
            throw err;
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    return {
        transactions,
        loading,
        error,
        fetchTransactions,
        fetchByDateRange,
        createTransaction,
        updateTransaction,
        deleteTransaction,
    };
};
