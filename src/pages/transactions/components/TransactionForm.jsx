import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { Label } from '../../../components/ui/label';

const FREQUENCIES = ['DAILY', 'WEEKLY', 'BI_WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']

const TransactionForm = ({ transaction, categories, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: transaction?.title || '',
        description: transaction?.description || '',
        amount: transaction?.amount || '',
        categoryId: transaction?.categoryId || '',
        type: transaction?.type || 'EXPENSE',
        transactionDate: transaction?.transactionDate || new Date().toISOString().split('T')[0],
        paymentMethod: transaction?.paymentMethod || 'CASH',
        isRecurring: false,
        frequency: 'MONTHLY',
        startDate: new Date().toISOString().split('T')[0],
        endDate: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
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
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Valid amount is required';
        if (!formData.categoryId) newErrors.categoryId = 'Category is required';
        if (!formData.transactionDate) newErrors.transactionDate = 'Date is required';
        if (formData.isRecurring) {
            if (!formData.startDate) newErrors.startDate = 'Start date is required for recurring';
            if (formData.endDate && new Date(formData.endDate) < new Date(formData.startDate)) {
                newErrors.endDate = 'End date must be after start date';
            }
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
            onSubmit({
                ...formData,
                amount: parseFloat(formData.amount)
            });
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <Label htmlFor="title" className="text-gray-300">Title *</Label>
                <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter transaction title"
                    className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
                <Label htmlFor="description" className="text-gray-300">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter transaction description"
                    rows={3}
                    className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="type" className="text-gray-300">Type *</Label>
                    <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="mt-1 w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="EXPENSE">Expense</option>
                        <option value="INCOME">Income</option>
                    </select>
                </div>

                <div>
                    <Label htmlFor="amount" className="text-gray-300">Amount *</Label>
                    <Input
                        id="amount"
                        name="amount"
                        type="number"
                        step="0.01"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="mt-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    />
                    {errors.amount && <p className="text-red-400 text-sm mt-1">{errors.amount}</p>}
                </div>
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

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="transactionDate" className="text-gray-300">Date *</Label>
                    <Input
                        id="transactionDate"
                        name="transactionDate"
                        type="date"
                        value={formData.transactionDate}
                        onChange={handleChange}
                        className="mt-1 bg-gray-700 border-gray-600 text-white"
                    />
                    {errors.transactionDate && <p className="text-red-400 text-sm mt-1">{errors.transactionDate}</p>}
                </div>

                <div>
                    <Label htmlFor="paymentMethod" className="text-gray-300">Payment Method</Label>
                    <select
                        id="paymentMethod"
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleChange}
                        className="mt-1 w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="CASH">Cash</option>
                        <option value="CREDIT_CARD">Credit Card</option>
                        <option value="DEBIT_CARD">Debit Card</option>
                        <option value="BANK_TRANSFER">Bank Transfer</option>
                        <option value="UPI">UPI</option>
                    </select>
                </div>
            </div>

            {/* Recurring Payment Section */}
            <div className="border-t border-gray-600 pt-4">
                <div className="flex items-center mb-4">
                    <input
                        type="checkbox"
                        id="isRecurring"
                        name="isRecurring"
                        checked={formData.isRecurring}
                        onChange={handleChange}
                        className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <Label htmlFor="isRecurring" className="text-gray-300 ml-2">
                        This is a recurring payment
                    </Label>
                </div>

                {formData.isRecurring && (
                    <div className="space-y-4 bg-gray-800 p-4 rounded-md border border-gray-700">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="frequency" className="text-gray-300">Frequency *</Label>
                                <select
                                    id="frequency"
                                    name="frequency"
                                    value={formData.frequency}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {FREQUENCIES.map(freq => (
                                        <option key={freq} value={freq}>
                                            {freq.replace('_', ' ')}
                                        </option>
                                    ))}
                                </select>
                            </div>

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
                        </div>

                        <div>
                            <Label htmlFor="endDate" className="text-gray-300">End Date (Optional)</Label>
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
                )}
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
                    {transaction ? 'Update' : 'Create'} Transaction
                </Button>
            </div>
        </form>
    );
};

export default TransactionForm;
