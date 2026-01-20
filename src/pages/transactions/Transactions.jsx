import { useState, useEffect } from 'react';

import { Button } from '../../components/ui/button';
import { Plus, Filter, Search, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useTransactions } from '../../hooks/useTransactions';
import { useCategories } from '../../hooks/useCategories';

const Transactions = () => {
    const { transactions, loading, createTransaction, updateTransaction, deleteTransaction } = useTransactions();
    const { categories } = useCategories();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [transactionToDelete, setTransactionToDelete] = useState(null);
    const [filterType, setFilterType] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    const handleCreate = () => {
        setSelectedTransaction(null);
        setIsModalOpen(true);
    };

    const handleEdit = (transaction) => {
        setSelectedTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleDelete = (transaction) => {
        setTransactionToDelete(transaction);
    };

    const confirmDelete = async () => {
        if (transactionToDelete) {
            await deleteTransaction(transactionToDelete.id);
            setTransactionToDelete(null);
        }
    };

    const handleSubmit = async (formData) => {
        if (selectedTransaction) {
            await updateTransaction(selectedTransaction.id, formData);
        } else {
            await createTransaction(formData);
        }
        setIsModalOpen(false);
    };

    const filteredTransactions = transactions.filter(trans => {
        const typeMatch = filterType === 'ALL' || trans.type === filterType;
        const searchMatch = trans.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trans.description?.toLowerCase().includes(searchQuery.toLowerCase());
        return typeMatch && searchMatch;
    });

    const totalIncome = transactions
        .filter(t => t.type === 'INCOME')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpense = transactions
        .filter(t => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return (

        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
                <p className="text-gray-300">Track your income and expenses</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <Card className="backdrop-blur-md bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-green-300">Total Income</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-400">₹{totalIncome.toLocaleString()}</div>
                    </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-gradient-to-br from-red-500/20 to-rose-500/20 border-red-500/30 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-red-300">Total Expense</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-400">₹{totalExpense.toLocaleString()}</div>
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
                        Add Transaction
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
                            placeholder="Search transactions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48"
                        />
                    </div>

                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="ALL">All Types</option>
                        <option value="INCOME">Income</option>
                        <option value="EXPENSE">Expense</option>
                    </select>
                </div>
            </div>

            {/* Transactions List */}
            <TransactionList
                transactions={filteredTransactions}
                categories={categories}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selectedTransaction ? 'Edit Transaction' : 'Create New Transaction'}
            >
                <TransactionForm
                    transaction={selectedTransaction}
                    categories={categories}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={!!transactionToDelete}
                title="Delete Transaction"
                message="Are you sure you want to delete this transaction? This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={() => setTransactionToDelete(null)}
                isDangerous
            />
        </div>
    );
};

export default Transactions;
