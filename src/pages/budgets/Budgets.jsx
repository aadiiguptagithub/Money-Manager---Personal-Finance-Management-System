import { useState } from 'react';
import PrivateLayout from '../../components/layout/PrivateLayout';
import { Button } from '../../components/ui/button';
import { Plus, Filter, Search, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import BudgetForm from './components/BudgetForm';
import BudgetList from './components/BudgetList';
import { useBudgets } from '../../hooks/useBudgets';
import { useCategories } from '../../hooks/useCategories';

const Budgets = () => {
    const { budgets, loading, createBudget, updateBudget, deleteBudget } = useBudgets();
    const { categories } = useCategories();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBudget, setSelectedBudget] = useState(null);
    const [budgetToDelete, setBudgetToDelete] = useState(null);
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    const handleCreate = () => {
        setSelectedBudget(null);
        setIsModalOpen(true);
    };

    const handleEdit = (budget) => {
        setSelectedBudget(budget);
        setIsModalOpen(true);
    };

    const handleDelete = (budget) => {
        setBudgetToDelete(budget);
    };

    const confirmDelete = async () => {
        if (budgetToDelete) {
            await deleteBudget(budgetToDelete.id);
            setBudgetToDelete(null);
        }
    };

    const handleSubmit = async (formData) => {
        if (selectedBudget) {
            await updateBudget(selectedBudget.id, formData);
        } else {
            await createBudget(formData);
        }
        setIsModalOpen(false);
    };

    const filteredBudgets = budgets.filter(budget => {
        const statusMatch = filterStatus === 'ALL' || budget.status === filterStatus;
        const searchMatch = budget.name.toLowerCase().includes(searchQuery.toLowerCase());
        return statusMatch && searchMatch;
    });

    const totalBudget = budgets.reduce((sum, b) => sum + parseFloat(b.limitAmount), 0);
    const totalSpent = budgets.reduce((sum, b) => sum + parseFloat(b.spentAmount), 0);
    const budgetHealth = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

    return (
        <PrivateLayout>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Budgets</h1>
                    <p className="text-gray-300">Set and manage your spending budgets</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <Card className="backdrop-blur-md bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30 shadow-lg">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-blue-300">Total Budget</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-400">₹{totalBudget.toLocaleString()}</div>
                        </CardContent>
                    </Card>

                    <Card className="backdrop-blur-md bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border-orange-500/30 shadow-lg">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-orange-300">Total Spent</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-400">₹{totalSpent.toLocaleString()}</div>
                        </CardContent>
                    </Card>

                    <Card className="backdrop-blur-md bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 shadow-lg">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-purple-300">Budget Used</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-purple-400">{budgetHealth}%</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Controls */}
                <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex gap-2">
                        <Button
                            onClick={handleCreate}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Add Budget
                        </Button>
                        <Button
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-800"
                        >
                            <Download className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Search and Filter */}
                    <div className="flex gap-3 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-none">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search budgets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48"
                            />
                        </div>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="ALL">All Status</option>
                            <option value="ACTIVE">Active</option>
                            <option value="COMPLETED">Completed</option>
                        </select>
                    </div>
                </div>

                {/* Budgets List */}
                <BudgetList
                    budgets={filteredBudgets}
                    categories={categories}
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                {/* Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={selectedBudget ? 'Edit Budget' : 'Create New Budget'}
                >
                    <BudgetForm
                        budget={selectedBudget}
                        categories={categories}
                        onSubmit={handleSubmit}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </Modal>

                {/* Delete Confirmation */}
                <ConfirmDialog
                    isOpen={!!budgetToDelete}
                    title="Delete Budget"
                    message="Are you sure you want to delete this budget? This action cannot be undone."
                    onConfirm={confirmDelete}
                    onCancel={() => setBudgetToDelete(null)}
                    isDangerous
                />
            </div>
        </PrivateLayout>
    );
};

export default Budgets;
