import api from './api';

const notificationService = {
    // Get all notifications
    getAllNotifications: async () => {
        const response = await api.get('/notifications');
        return response.data.data;
    },

    // Get unread notifications
    getUnreadNotifications: async () => {
        const response = await api.get('/notifications/unread');
        return response.data.data;
    },

    // Get unread count
    getUnreadCount: async () => {
        const response = await api.get('/notifications/unread/count');
        return response.data.data;
    },

    // Mark notification as read
    markAsRead: async (id) => {
        const response = await api.put(`/notifications/${id}/read`);
        return response.data;
    },

    // Mark all notifications as read
    markAllAsRead: async () => {
        const response = await api.put('/notifications/read-all');
        return response.data;
    }
};

export default notificationService;