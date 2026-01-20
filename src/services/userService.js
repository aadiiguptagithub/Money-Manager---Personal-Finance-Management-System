import api from './api';

export const userService = {
    // Get current user profile
    getUserProfile: async () => {
        const response = await api.get('/users/profile');
        return response.data.data || response.data;
    },

    // Update current user profile
    updateUserProfile: async (userData) => {
        const response = await api.put('/users/profile', userData);
        return response.data.data || response.data;
    },

    // Get user by ID
    getUserById: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    // Update user profile
    updateUser: async (id, userData) => {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    },
};

export default userService;
