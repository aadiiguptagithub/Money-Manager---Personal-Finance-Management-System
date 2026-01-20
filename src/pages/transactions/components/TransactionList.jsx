import { Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import EmptyState from '../../../components/common/EmptyState';
import Loader from '../../../components/common/Loader';

const TransactionList = ({ transactions, categories, loading, onEdit, onDelete }) => {
    if (loading) return <Loader />;

    if (transactions.length === 0) {
        return <EmptyState title="No transactions" message="Start adding transactions to track your income and expenses" />;
    }

    const getCategoryName = (categoryId) => {
        return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
    };

    const getCategoryColor = (categoryId) => {
        return categories.find(cat => cat.id === categoryId)?.color || '#9CA3AF';
    };

    return (
        <div className="space-y-4">
            {transactions.map(transaction => (
                <Card
                    key={transaction.id}
                    className="backdrop-blur-md bg-white/5 border-white/10 hover:bg-white/10 transition-colors"
                >
                    <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                                        style={{ backgroundColor: getCategoryColor(transaction.categoryId) }}
                                    >
                                        {transaction.type === 'INCOME' ? '+' : '−'}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-semibold">{transaction.title}</h3>
                                        <p className="text-sm text-gray-400">{getCategoryName(transaction.categoryId)}</p>
                                    </div>
                                </div>
                                {transaction.description && (
                                    <p className="text-sm text-gray-400 ml-13">{transaction.description}</p>
                                )}
                                <div className="flex gap-4 mt-2 text-xs text-gray-500">
                                    <span>{new Date(transaction.transactionDate).toLocaleDateString()}</span>
                                    <span>{transaction.paymentMethod}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 ml-4">
                                <div className="text-right">
                                    <div className={`text-lg font-bold ${transaction.type === 'INCOME' ? 'text-green-400' : 'text-red-400'}`}>
                                        {transaction.type === 'INCOME' ? '+' : '−'}₹{Math.abs(parseFloat(transaction.amount)).toLocaleString()}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => onEdit(transaction)}
                                        className="p-2 hover:bg-blue-500/20 rounded-lg transition-colors"
                                        title="Edit"
                                    >
                                        <Edit className="w-4 h-4 text-blue-400" />
                                    </button>
                                    <button
                                        onClick={() => onDelete(transaction)}
                                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default TransactionList;
