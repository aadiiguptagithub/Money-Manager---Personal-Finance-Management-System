import { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';

const CategoryForm = ({ category, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        type: 'EXPENSE',
        color: '#8B5CF6',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (category) {
            setFormData({
                name: category.name || '',
                description: category.description || '',
                type: category.type || 'EXPENSE',
                color: category.color || '#8B5CF6',
            });
        }
    }, [category]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onSubmit(formData);
            setFormData({ name: '', description: '', type: 'EXPENSE', color: '#8B5CF6' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Category Name *</Label>
                <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Groceries, Salary"
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="type" className="text-white">Type *</Label>
                <select
                    id="type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                >
                    <option value="INCOME" className="bg-slate-800">Income</option>
                    <option value="EXPENSE" className="bg-slate-800">Expense</option>
                </select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description" className="text-white">Description</Label>
                <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Optional description"
                    rows={3}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
            </div>

            <div className="flex gap-3 pt-4">
                <Button
                    type="button"
                    onClick={onCancel}
                    variant="outline"
                    className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                    {isSubmitting ? 'Saving...' : category ? 'Update' : 'Create'}
                </Button>
            </div>
        </form>
    );
};

export default CategoryForm;
