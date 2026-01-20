import CategoryCard from './CategoryCard';
import EmptyState from '../../../components/common/EmptyState';
import { Tags } from 'lucide-react';

const CategoryList = ({ categories, onEdit, onDelete, loading }) => {
    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-32 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg animate-pulse" />
                ))}
            </div>
        );
    }

    if (categories.length === 0) {
        return (
            <EmptyState
                icon={Tags}
                title="No categories yet"
                description="Create your first category to start organizing your transactions"
            />
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
                <CategoryCard
                    key={category.id}
                    category={category}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default CategoryList;
