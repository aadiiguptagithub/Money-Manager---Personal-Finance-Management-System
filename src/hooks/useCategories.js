import { useState, useEffect, useCallback } from 'react';
import categoryService from '../services/categoryService';
import { useToast } from './useToast';

export const useCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const toast = useToast();

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await categoryService.getCategories();
            if (response.success) {
                setCategories(response.data);
            }
        } catch (err) {
            setError(err.message);
            toast.error('Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const createCategory = async (categoryData) => {
        try {
            const response = await categoryService.createCategory(categoryData);
            if (response.success) {
                setCategories((prev) => [...prev, response.data]);
                toast.success('Category created successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create category');
            throw err;
        }
    };

    const updateCategory = async (id, categoryData) => {
        try {
            const response = await categoryService.updateCategory(id, categoryData);
            if (response.success) {
                setCategories((prev) =>
                    prev.map((cat) => (cat.id === id ? response.data : cat))
                );
                toast.success('Category updated successfully');
                return response.data;
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update category');
            throw err;
        }
    };

    const deleteCategory = async (id) => {
        try {
            const response = await categoryService.deleteCategory(id);
            if (response.success) {
                setCategories((prev) => prev.filter((cat) => cat.id !== id));
                toast.success('Category deleted successfully');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to delete category');
            throw err;
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    return {
        categories,
        loading,
        error,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
    };
};
