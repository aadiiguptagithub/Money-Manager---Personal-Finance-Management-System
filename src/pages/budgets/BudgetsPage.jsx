import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, RefreshCw, Filter, AlertTriangle } from 'lucide-react';
import budgetService from '../../services/budgetService';
import BudgetForm from '../../components/budgets/BudgetForm';
import BudgetProgress from '../../components/budgets/BudgetProgress';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { useToast } from '../../hooks/useToast';
import Loader from '../../components/common/Loader';
import { motion } from 'framer-motion';

const BudgetsPage = () => {
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedBudget, setSelectedBudget] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [filter, setFilter] = useState('all'); // all, active, exceeded
    const [pagination, setPagination] = useState({
        page: 0,
        size: 10,
        totalPages: 0,
        totalElements: 0
    });

    const { success, error } = useToast();

    useEffect(() => {
        fetchBudgets();
    }, [filter, pagination.page]);

    const fetchBudgets = async () => {
        try {
            setLoading(true);
            const params = {
                page: pagination.page,
                size: pagination.size,
                activeOnly: filter === 'active'
            };

            const response = await (filter === 'exceeded'
                ? budgetService.getExceededBudgets()
                : budgetService.getBudgets(params));

            console.log('Fetch Budgets Response:', response);

            if (filter === 'exceeded') {
                setBudgets(response.data || []);
                setPagination(prev => ({ ...prev, totalPages: 1, totalElements: response.data?.length || 0 }));
            } else {
                // Check if response has data property (backend response structure)
                // If budgetService returns response.data, and that object has .data property (backend standard)
                const content = response.data?.content || response.content || [];
                console.log('Setting budgets content:', content);
                setBudgets(content);
                setPagination(prev => ({
                    ...prev,
                    totalPages: response.data?.totalPages || response.totalPages || 0,
                    totalElements: response.data?.totalElements || response.totalElements || 0
                }));
            }
        } catch (err) {
            error('Failed to fetch budgets');
            console.error('Error fetching budgets:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBudget = () => {
        setSelectedBudget(null);
        setIsFormOpen(true);
    };

    const handleEditBudget = (budget) => {
        setSelectedBudget(budget);
        setIsFormOpen(true);
    };

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            if (selectedBudget) {
                await budgetService.updateBudget(selectedBudget.id, formData);
                success('Budget updated successfully!');
            } else {
                await budgetService.createBudget(formData);
                success('Budget created successfully!');
            }
            setIsFormOpen(false);
            fetchBudgets();
        } catch (err) {
            error(err.response?.data?.message || 'Failed to save budget');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteBudget = async (id) => {
        try {
            await budgetService.deleteBudget(id);
            success('Budget deleted successfully!');
            setDeleteConfirm(null);
            fetchBudgets();
        } catch (err) {
            error(err.response?.data?.message || 'Failed to delete budget');
        }
    };

    const handleRecalculate = async (id) => {
        try {
            await budgetService.recalcBudget(id);
            success('Budget recalculated successfully!');
            fetchBudgets();
        } catch (err) {
            error(err.response?.data?.message || 'Failed to recalculate budget');
        }
    };

    const getFilteredBudgets = () => {
        return budgets;
    };

    const filteredBudgets = getFilteredBudgets();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    }

    return (
        <motion.div
            className="space-y-6 max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4" variants={itemVariants}>
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Budgets</h1>
                    <p className="text-gray-400 mt-1">Manage your spending limits and track progress</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCreateBudget}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all shadow-lg hover:shadow-purple-500/25 font-semibold"
                >
                    <Plus className="w-5 h-5" />
                    Create Budget
                </motion.button>
            </motion.div>

            {/* Filter Tabs */}
            <motion.div className="flex gap-4 border-b border-white/10 pb-1" variants={itemVariants}>
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 font-medium border-b-2 transition-all ${filter === 'all'
                        ? 'border-purple-500 text-purple-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                        }`}
                >
                    All Budgets
                </button>
                <button
                    onClick={() => setFilter('active')}
                    className={`px-4 py-2 font-medium border-b-2 transition-all ${filter === 'active'
                        ? 'border-purple-500 text-purple-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                        }`}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter('exceeded')}
                    className={`flex items-center gap-2 px-4 py-2 font-medium border-b-2 transition-all ${filter === 'exceeded'
                        ? 'border-red-500 text-red-400'
                        : 'border-transparent text-gray-400 hover:text-white'
                        }`}
                >
                    <AlertTriangle className="w-4 h-4" />
                    Exceeded
                </button>
            </motion.div>

            {/* Budget Cards */}
            {loading ? (
                <Loader />
            ) : filteredBudgets.length === 0 ? (
                <motion.div variants={itemVariants} className="text-center py-12">
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 max-w-md mx-auto border border-white/10">
                        <Filter className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Budgets Found</h3>
                        <p className="text-gray-400 mb-6">
                            {filter === 'exceeded'
                                ? "Great! You haven't exceeded any budget limits."
                                : "Start by creating your first budget to track your spending."
                            }
                        </p>
                        {filter !== 'exceeded' && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleCreateBudget}
                                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium"
                            >
                                Create Your First Budget
                            </motion.button>
                        )}
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {filteredBudgets.map((budget) => (
                        <motion.div
                            key={budget.id}
                            variants={itemVariants}
                            className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl hover:border-purple-500/30"
                            whileHover={{ y: -5 }}
                        >
                            {/* Budget Header */}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">{budget.name}</h3>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-1">{budget.categoryName}</p>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => handleRecalculate(budget.id)}
                                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                                        title="Recalculate"
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleEditBudget(budget)}
                                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-blue-400"
                                        title="Edit"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setDeleteConfirm(budget.id)}
                                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-red-400"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Budget Progress */}
                            <div className="mt-4">
                                <BudgetProgress budget={budget} />
                            </div>

                            {/* Description */}
                            {budget.description && (
                                <p className="text-sm text-gray-500 mt-4 line-clamp-2 italic">{budget.description}</p>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            )}

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <motion.div className="flex justify-center gap-2 pt-4" variants={itemVariants}>
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page === 0}
                        className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2 text-white/70 text-sm flex items-center">
                        Page {pagination.page + 1} of {pagination.totalPages}
                    </span>
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page >= pagination.totalPages - 1}
                        className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                        Next
                    </button>
                </motion.div>
            )}

            {/* Budget Form Modal */}
            <BudgetForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                budget={selectedBudget}
                isLoading={isSubmitting}
            />

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={!!deleteConfirm}
                title="Delete Budget"
                message="Are you sure you want to delete this budget? This action cannot be undone."
                onConfirm={() => handleDeleteBudget(deleteConfirm)}
                onCancel={() => setDeleteConfirm(null)}
            />
        </motion.div>
    );
};

export default BudgetsPage;