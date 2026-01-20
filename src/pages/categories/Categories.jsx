import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Plus, Filter } from 'lucide-react';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import CategoryList from './components/CategoryList';
import CategoryForm from './components/CategoryForm';
import { useCategories } from '../../hooks/useCategories';
import { motion } from 'framer-motion';

const Categories = () => {
    const { categories, loading, createCategory, updateCategory, deleteCategory } = useCategories();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [filterType, setFilterType] = useState('ALL');

    const handleCreate = () => {
        setSelectedCategory(null);
        setIsModalOpen(true);
    };

    const handleEdit = (category) => {
        setSelectedCategory(category);
        setIsModalOpen(true);
    };

    const handleDelete = (category) => {
        setCategoryToDelete(category);
    };

    const confirmDelete = async () => {
        if (categoryToDelete) {
            await deleteCategory(categoryToDelete.id);
            setCategoryToDelete(null);
        }
    };

    const handleSubmit = async (formData) => {
        if (selectedCategory) {
            await updateCategory(selectedCategory.id, formData);
        } else {
            await createCategory(formData);
        }
        setIsModalOpen(false);
    };

    const filteredCategories = filterType === 'ALL'
        ? categories
        : categories.filter(cat => cat.type === filterType);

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
            className="max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div className="mb-8" variants={itemVariants}>
                <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Categories</h1>
                <p className="text-slate-400">Manage your income and expense categories</p>
            </motion.div>

            {/* Actions */}
            <motion.div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8" variants={itemVariants}>
                <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
                    {['ALL', 'INCOME', 'EXPENSE'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filterType === type
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {type.charAt(0) + type.slice(1).toLowerCase()}
                        </button>
                    ))}
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCreate}
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all font-medium"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Category</span>
                </motion.button>
            </motion.div>

            {/* Category List */}
            <motion.div variants={itemVariants}>
                <CategoryList
                    categories={filteredCategories}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                />
            </motion.div>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selectedCategory ? 'Edit Category' : 'Create Category'}
            >
                <CategoryForm
                    category={selectedCategory}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={!!categoryToDelete}
                onClose={() => setCategoryToDelete(null)}
                onConfirm={confirmDelete}
                title="Delete Category"
                message={`Are you sure you want to delete "${categoryToDelete?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                variant="danger"
            />
        </motion.div>
    );
};

export default Categories;
