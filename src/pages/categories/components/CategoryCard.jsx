import { Edit, Trash2 } from 'lucide-react';

const CategoryCard = ({ category, onEdit, onDelete }) => {
    const isIncome = category.type === 'INCOME';

    return (
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-4 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${isIncome ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                        <div className={`w-6 h-6 rounded ${isIncome ? 'bg-green-500' : 'bg-red-500'}`} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">{category.name}</h3>
                        <span className={`text-xs ${isIncome ? 'text-green-400' : 'text-red-400'}`}>
                            {category.type}
                        </span>
                    </div>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onEdit(category)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <Edit className="w-4 h-4 text-blue-400" />
                    </button>
                    <button
                        onClick={() => onDelete(category)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                </div>
            </div>
            {category.description && (
                <p className="text-sm text-gray-400">{category.description}</p>
            )}
        </div>
    );
};

export default CategoryCard;
