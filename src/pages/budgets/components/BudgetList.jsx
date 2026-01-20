import { Edit, Trash2, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import EmptyState from '../../../components/common/EmptyState';
import Loader from '../../../components/common/Loader';

const BudgetList = ({ budgets, categories, loading, onEdit, onDelete }) => {
    if (loading) return <Loader />;

    if (budgets.length === 0) {
        return <EmptyState title="No budgets" message="Create your first budget to manage your spending" />;
    }

    const getCategoryName = (categoryId) => {
        return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
    };

    const getCategoryColor = (categoryId) => {
        return categories.find(cat => cat.id === categoryId)?.color || '#9CA3AF';
    };

    const getProgressColor = (spent, limit) => {
        const percentage = (spent / limit) * 100;
        if (percentage >= 100) return 'from-red-500 to-red-600';
        if (percentage >= 80) return 'from-orange-500 to-orange-600';
        if (percentage >= 50) return 'from-yellow-500 to-yellow-600';
        return 'from-green-500 to-green-600';
    };

    return (
        <div className="space-y-4">
            {budgets.map(budget => {
                const spent = parseFloat(budget.spentAmount);
                const limit = parseFloat(budget.limitAmount);
                const percentage = Math.round((spent / limit) * 100);
                const isOverBudget = spent > limit;

                return (
                    <Card
                        key={budget.id}
                        className={`backdrop-blur-md border transition-all ${
                            isOverBudget
                                ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                    >
                        <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div
                                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                                            style={{ backgroundColor: getCategoryColor(budget.categoryId) }}
                                        >
                                            💰
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-white font-semibold">{budget.name}</h3>
                                            <p className="text-sm text-gray-400">{getCategoryName(budget.categoryId)}</p>
                                        </div>
                                    </div>
                                </div>

                                {isOverBudget && (
                                    <div className="flex items-center gap-1 text-red-400 text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        Over budget
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2 mb-4">
                                {budget.description && (
                                    <p className="text-sm text-gray-400">{budget.description}</p>
                                )}

                                <div className="flex justify-between text-sm text-gray-300 mb-2">
                                    <span>₹{spent.toLocaleString()} of ₹{limit.toLocaleString()}</span>
                                    <span className={isOverBudget ? 'text-red-400 font-semibold' : 'text-gray-400'}>
                                        {Math.min(percentage, 100)}%
                                    </span>
                                </div>

                                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${getProgressColor(spent, limit)} transition-all`}
                                        style={{ width: `${Math.min(percentage, 100)}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                                <span>
                                    {new Date(budget.startDate).toLocaleDateString()} - {new Date(budget.endDate).toLocaleDateString()}
                                </span>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    budget.status === 'ACTIVE'
                                        ? 'bg-green-500/20 text-green-300'
                                        : 'bg-gray-500/20 text-gray-300'
                                }`}>
                                    {budget.status}
                                </span>
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    onClick={() => onEdit(budget)}
                                    className="p-2 hover:bg-blue-500/20 rounded-lg transition-colors"
                                    title="Edit"
                                >
                                    <Edit className="w-4 h-4 text-blue-400" />
                                </button>
                                <button
                                    onClick={() => onDelete(budget)}
                                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 className="w-4 h-4 text-red-400" />
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};

export default BudgetList;
