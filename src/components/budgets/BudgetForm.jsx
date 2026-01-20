import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Calendar, DollarSign, Target, Percent } from 'lucide-react';
import categoryService from '../../services/categoryService';

const BudgetForm = ({ isOpen, onClose, onSubmit, budget = null, isLoading = false }) => {
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
        setValue
    } = useForm({
        defaultValues: {
            name: '',
            description: '',
            categoryId: '',
            limitAmount: '',
            startDate: '',
            endDate: '',
            thresholdPercent: 80
        }
    });

    const startDate = watch('startDate');

    useEffect(() => {
        if (isOpen) {
            fetchCategories();
            if (budget) {
                reset({
                    name: budget.name || '',
                    description: budget.description || '',
                    categoryId: budget.categoryId || '',
                    limitAmount: budget.limitAmount || '',
                    startDate: budget.startDate || '',
                    endDate: budget.endDate || '',
                    thresholdPercent: budget.thresholdPercent || 80
                });
            } else {
                reset({
                    name: '',
                    description: '',
                    categoryId: '',
                    limitAmount: '',
                    startDate: '',
                    endDate: '',
                    thresholdPercent: 80
                });
            }
        }
    }, [isOpen, budget, reset]);

    const fetchCategories = async () => {
        try {
            setLoadingCategories(true);
            const response = await categoryService.getCategories();
            setCategories(response.data || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        } finally {
            setLoadingCategories(false);
        }
    };

    const onFormSubmit = (data) => {
        const formData = {
            ...data,
            limitAmount: parseFloat(data.limitAmount),
            categoryId: data.categoryId ? parseInt(data.categoryId) : null,
            thresholdPercent: parseInt(data.thresholdPercent)
        };
        onSubmit(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            
            <div className="relative w-full max-w-md backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/20">
                    <h2 className="text-xl font-bold text-white">
                        {budget ? 'Edit Budget' : 'Create Budget'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
                    {/* Budget Name */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <Target className="w-4 h-4 inline mr-1" />
                            Budget Name *
                        </label>
                        <input
                            {...register('name', {
                                required: 'Budget name is required',
                                minLength: { value: 2, message: 'Name must be at least 2 characters' },
                                maxLength: { value: 255, message: 'Name must not exceed 255 characters' }
                            })}
                            type="text"
                            placeholder="e.g., Monthly Groceries"
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        {errors.name && (
                            <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            Description
                        </label>
                        <textarea
                            {...register('description', {
                                maxLength: { value: 1000, message: 'Description must not exceed 1000 characters' }
                            })}
                            placeholder="Optional description"
                            rows={2}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        />
                        {errors.description && (
                            <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            Category
                        </label>
                        <select
                            {...register('categoryId')}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            disabled={loadingCategories}
                        >
                            <option value="">All Categories</option>
                            {categories.map(category => (
                                <option key={category.id} value={category.id} className="bg-gray-800">
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-400 mt-1">
                            Leave empty to track all expenses
                        </p>
                    </div>

                    {/* Limit Amount */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <DollarSign className="w-4 h-4 inline mr-1" />
                            Limit Amount (₹) *
                        </label>
                        <input
                            {...register('limitAmount', {
                                required: 'Limit amount is required',
                                min: { value: 0.01, message: 'Amount must be greater than 0' },
                                pattern: {
                                    value: /^\d+(\.\d{1,2})?$/,
                                    message: 'Invalid amount format'
                                }
                            })}
                            type="number"
                            step="0.01"
                            min="0.01"
                            placeholder="5000.00"
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        {errors.limitAmount && (
                            <p className="text-red-400 text-sm mt-1">{errors.limitAmount.message}</p>
                        )}
                    </div>

                    {/* Date Range */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                <Calendar className="w-4 h-4 inline mr-1" />
                                Start Date *
                            </label>
                            <input
                                {...register('startDate', {
                                    required: 'Start date is required'
                                })}
                                type="date"
                                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                            {errors.startDate && (
                                <p className="text-red-400 text-sm mt-1">{errors.startDate.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                <Calendar className="w-4 h-4 inline mr-1" />
                                End Date *
                            </label>
                            <input
                                {...register('endDate', {
                                    required: 'End date is required',
                                    validate: (value) => {
                                        if (startDate && value <= startDate) {
                                            return 'End date must be after start date';
                                        }
                                        return true;
                                    }
                                })}
                                type="date"
                                min={startDate}
                                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                            {errors.endDate && (
                                <p className="text-red-400 text-sm mt-1">{errors.endDate.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Threshold Percent */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <Percent className="w-4 h-4 inline mr-1" />
                            Alert Threshold (%)
                        </label>
                        <input
                            {...register('thresholdPercent', {
                                min: { value: 1, message: 'Threshold must be at least 1%' },
                                max: { value: 100, message: 'Threshold cannot exceed 100%' }
                            })}
                            type="number"
                            min="1"
                            max="100"
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                            Get notified when spending reaches this percentage
                        </p>
                        {errors.thresholdPercent && (
                            <p className="text-red-400 text-sm mt-1">{errors.thresholdPercent.message}</p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            className="flex-1 px-4 py-2 text-gray-300 bg-white/10 hover:bg-white/20 disabled:opacity-50 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 px-4 py-2 text-white bg-purple-500 hover:bg-purple-600 disabled:opacity-50 rounded-lg transition-colors"
                        >
                            {isLoading ? 'Saving...' : budget ? 'Update Budget' : 'Create Budget'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BudgetForm;