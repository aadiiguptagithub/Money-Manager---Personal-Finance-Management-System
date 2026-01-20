import api from './api';

export const transactionService = {
    // Get all transactions for the user
    getTransactions: async () => {
        const response = await api.get('/transactions');
        return response.data;
    },

    // Get transaction by ID
    getTransactionById: async (id) => {
        const response = await api.get(`/transactions/${id}`);
        return response.data;
    },

    // Get transactions by date range
    getTransactionsByDateRange: async (startDate, endDate) => {
        const response = await api.get('/transactions/range', {
            params: { startDate, endDate },
        });
        return response.data;
    },

    // Create new transaction
    createTransaction: async (transactionData) => {
        const response = await api.post('/transactions', transactionData);
        return response.data;
    },

    // Update transaction
    updateTransaction: async (id, transactionData) => {
        const response = await api.put(`/transactions/${id}`, transactionData);
        return response.data;
    },

    // Delete transaction
    deleteTransaction: async (id) => {
        const response = await api.delete(`/transactions/${id}`);
        return response.data;
    },

    // Search transactions with filters
    searchTransactions: async (searchFilters) => {
        const response = await api.post('/transactions/search', searchFilters);
        return response.data;
    },

    // Get user tags
    getUserTags: async () => {
        const response = await api.get('/transactions/tags');
        return response.data;
    },

    // Export transactions as CSV
    exportTransactions: async () => {
        const response = await api.get('/transactions/export', {
            responseType: 'text'
        });
        return response;
    },

    // Import transactions from CSV
    importTransactions: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/transactions/import', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },
};

export default transactionService;
