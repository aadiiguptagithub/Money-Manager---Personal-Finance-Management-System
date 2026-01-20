import api from './api';

export const categoryService = {
    // Get all categories for the user
    getCategories: async () => {
        const response = await api.get('/categories');
        return response.data; // Return the full API response wrapper
    },

    // Get category by ID
    getCategoryById: async (id) => {
        const response = await api.get(`/categories/${id}`);
        return response.data;
    },

    // Get categories by type (INCOME or EXPENSE)
    getCategoriesByType: async (type) => {
        const response = await api.get(`/categories/type/${type}`);
        return response.data;
    },

    // Create new category
    createCategory: async (categoryData) => {
        const response = await api.post('/categories', categoryData);
        return response.data;
    },

    // Update category
    updateCategory: async (id, categoryData) => {
        const response = await api.put(`/categories/${id}`, categoryData);
        return response.data;
    },

    // Delete category
    deleteCategory: async (id) => {
        const response = await api.delete(`/categories/${id}`);
        return response.data;
    },
};

export default categoryService;
