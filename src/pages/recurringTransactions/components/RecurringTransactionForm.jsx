import { useState, useEffect } from 'react'
import { useToast } from '@/hooks/useToast'
import { categoryService } from '@/services/categoryService'
import { recurringTransactionService } from '@/services/recurringTransactionService'
import Modal from '@/components/common/Modal'
import { X } from 'lucide-react'

const FREQUENCIES = ['DAILY', 'WEEKLY', 'BI_WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']
const TRANSACTION_TYPES = ['INCOME', 'EXPENSE']

export default function RecurringTransactionForm({
  editingId,
  recurringTransactions,
  onClose,
  onSubmit
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    type: 'EXPENSE',
    frequency: 'MONTHLY',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    categoryId: ''
  })

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const { success, error } = useToast()

  useEffect(() => {
    const initializeForm = async () => {
      await fetchCategories()
      if (editingId) {
        await loadRecurringData()
      }
    }
    initializeForm()
  }, [editingId])

  const fetchCategories = async () => {
    try {
      const response = await categoryService.getCategories()
      // Handle response structure: { success: true, data: [...] } or direct array
      const categoriesData = response.success ? response.data : response
      setCategories(Array.isArray(categoriesData) ? categoriesData : [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([])
    }
  }

  const loadRecurringData = async () => {
    try {
      const data = await recurringTransactionService.getRecurringTransactionById(editingId)
      setFormData({
        title: data.title || '',
        description: data.description || '',
        amount: data.amount || '',
        type: data.type || 'EXPENSE',
        frequency: data.frequency || 'MONTHLY',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        categoryId: data.categoryId || ''
      })
    } catch (err) {
      error('Failed to load recurring transaction')
      console.error('Error:', err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.title.trim()) {
      error('Title is required')
      return false
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      error('Amount must be greater than 0')
      return false
    }
    if (!formData.categoryId) {
      error('Please select a category')
      return false
    }
    if (!formData.startDate) {
      error('Start date is required')
      return false
    }
    if (formData.endDate && new Date(formData.endDate) < new Date(formData.startDate)) {
      error('End date must be after start date')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      setLoading(true)
      const submitData = {
        ...formData,
        amount: parseFloat(formData.amount),
        categoryId: parseInt(formData.categoryId)
      }
      await onSubmit(submitData)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={true} onClose={onClose} title={editingId ? 'Edit Recurring Payment' : 'New Recurring Payment'} size="xl">


      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title & Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Netflix Subscription"
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Amount *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add any notes..."
            rows="3"
            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors resize-none"
          />
        </div>

        {/* Type & Frequency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Type *</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              required
            >
              {TRANSACTION_TYPES.map(type => (
                <option key={type} value={type} className="bg-slate-700">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Frequency *</label>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              required
            >
              {FREQUENCIES.map(freq => (
                <option key={freq} value={freq} className="bg-slate-700">
                  {freq.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Category *</label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
            required
          >
            <option value="" className="bg-slate-700">Select a category...</option>
            {Array.isArray(categories) && categories.map(category => (
              <option key={category.id} value={category.id} className="bg-slate-700">
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Start Date *</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">End Date (Optional)</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-6 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg bg-slate-700/50 text-slate-300 font-medium hover:bg-slate-700 transition-all duration-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 rounded-lg bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'Saving...' : editingId ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
