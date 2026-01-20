import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { Label } from '../../../components/ui/label';

const BudgetForm = ({ budget, categories, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: budget?.name || '',
        description: budget?.description || '',
        limitAmount: budget?.limitAmount || '',
        categoryId: budget?.categoryId || '',
        startDate: budget?.startDate || new Date().toISOString().split('T')[0],
        endDate: budget?.endDate || new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Budget name is required';
        if (!formData.limitAmount || parseFloat(formData.limitAmount) <= 0) newErrors.limitAmount = 'Valid limit amount is required';
        if (!formData.categoryId) newErrors.categoryId = 'Category is required';
        if (!formData.startDate) newErrors.startDate = 'Start date is required';
        if (!formData.endDate) newErrors.endDate = 'End date is required';
        if (new Date(formData.endDate) <= new Date(formData.startDate)) {
            newErrors.endDate = 'End date must be after start date';
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
            onSubmit({
                ...formData,
                limitAmount: parseFloat(formData.limitAmount)
            });
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <Label htmlFor="name" className="text-gray-300">Budget Name *</Label>
                <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Monthly Groceries"
                    className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
                <Label htmlFor="description" className="text-gray-300">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter budget description"
                    rows={3}
                    className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
            </div>

            <div>
                <Label htmlFor="categoryId" className="text-gray-300">Category *</Label>
                <select
                    id="categoryId"
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
                {errors.categoryId && <p className="text-red-400 text-sm mt-1">{errors.categoryId}</p>}
            </div>

            <div>
                <Label htmlFor="limitAmount" className="text-gray-300">Limit Amount (₹) *</Label>
                <Input
                    id="limitAmount"
                    name="limitAmount"
                    type="number"
                    step="0.01"
                    value={formData.limitAmount}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                {errors.limitAmount && <p className="text-red-400 text-sm mt-1">{errors.limitAmount}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="startDate" className="text-gray-300">Start Date *</Label>
                    <Input
                        id="startDate"
                        name="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="mt-1 bg-gray-700 border-gray-600 text-white"
                    />
                    {errors.startDate && <p className="text-red-400 text-sm mt-1">{errors.startDate}</p>}
                </div>

                <div>
                    <Label htmlFor="endDate" className="text-gray-300">End Date *</Label>
                    <Input
                        id="endDate"
                        name="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={handleChange}
                        className="mt-1 bg-gray-700 border-gray-600 text-white"
                    />
                    {errors.endDate && <p className="text-red-400 text-sm mt-1">{errors.endDate}</p>}
                </div>
            </div>

            <div className="flex gap-3 justify-end pt-4">
                <Button
                    type="button"
                    onClick={onCancel}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                >
                    {budget ? 'Update' : 'Create'} Budget
                </Button>
            </div>
        </form>
    );
};

export default BudgetForm;
