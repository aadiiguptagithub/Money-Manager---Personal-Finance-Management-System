import api from './api';

const budgetService = {
    // Get budgets with filters
    getBudgets: async (params = {}) => {
        const response = await api.get('/budgets', { params });
        return response.data;
    },

    // Get active budgets
    getActiveBudgets: async (params = {}) => {
        const response = await api.get('/budgets/active', { params });
        return response.data;
    },

    // Get exceeded budgets
    getExceededBudgets: async () => {
        const response = await api.get('/budgets/exceeded');
        return response.data;
    },

    // Create new budget
    createBudget: async (budgetData) => {
        const response = await api.post('/budgets', budgetData);
        return response.data;
    },

    // Update budget
    updateBudget: async (id, budgetData) => {
        const response = await api.put(`/budgets/${id}`, budgetData);
        return response.data;
    },

    // Delete budget
    deleteBudget: async (id) => {
        const response = await api.delete(`/budgets/${id}`);
        return response.data;
    },

    // Recalculate budget
    recalcBudget: async (id) => {
        const response = await api.post(`/budgets/${id}/recalc`);
        return response.data;
    }
};

export default budgetService;