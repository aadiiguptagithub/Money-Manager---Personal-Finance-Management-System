import api from './api';

export const dashboardService = {
    // Get dashboard statistics
    getDashboardStats: async () => {
        const response = await api.get('/dashboard/stats');
        return response.data;
    },

    // Get dashboard summary
    getDashboardSummary: async () => {
        const response = await api.get('/dashboard/summary');
        return response.data;
    },
};

export default dashboardService;
