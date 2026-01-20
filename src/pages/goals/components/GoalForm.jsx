import React, { useState, useEffect } from 'react'
import Modal from '@/components/common/Modal'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const GoalForm = ({ isOpen, onClose, onSubmit, goal = null, isLoading = false }) => {
  const [formData, setFormData] = useState({
    goalName: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
    status: 'ACTIVE'
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (goal) {
      setFormData({
        goalName: goal.goalName || '',
        targetAmount: goal.targetAmount || '',
        currentAmount: goal.currentAmount || '',
        deadline: goal.deadline || '',
        status: goal.status || 'ACTIVE'
      })
    } else {
      setFormData({
        goalName: '',
        targetAmount: '',
        currentAmount: '',
        deadline: '',
        status: 'ACTIVE'
      })
    }
    setErrors({})
  }, [goal, isOpen])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.goalName.trim()) {
      newErrors.goalName = 'Goal name is required'
    } else if (formData.goalName.length < 3) {
      newErrors.goalName = 'Goal name must be at least 3 characters'
    } else if (formData.goalName.length > 100) {
      newErrors.goalName = 'Goal name must be at most 100 characters'
    }

    if (!formData.targetAmount) {
      newErrors.targetAmount = 'Target amount is required'
    } else if (parseFloat(formData.targetAmount) <= 0) {
      newErrors.targetAmount = 'Target amount must be greater than 0'
    }

    if (formData.currentAmount && parseFloat(formData.currentAmount) < 0) {
      newErrors.currentAmount = 'Current amount cannot be negative'
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Deadline is required'
    } else {
      const deadlineDate = new Date(formData.deadline)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (deadlineDate < today && !goal) {
        newErrors.deadline = 'Deadline must be in the future'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      const submitData = {
        ...formData,
        targetAmount: parseFloat(formData.targetAmount),
        currentAmount: formData.currentAmount ? parseFloat(formData.currentAmount) : 0
      }
      onSubmit(submitData)
    }
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={goal ? 'Edit Goal' : 'Create New Goal'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Goal Name */}
        <div>
          <Label htmlFor="goalName" className="text-slate-200">Goal Name *</Label>
          <Input
            id="goalName"
            name="goalName"
            type="text"
            placeholder="e.g., Buy a Car, Emergency Fund"
            value={formData.goalName}
            onChange={handleChange}
            disabled={isLoading}
            className={`bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 ${errors.goalName ? 'border-red-500' : ''}`}
          />
          {errors.goalName && <p className="text-red-500 text-sm mt-1">{errors.goalName}</p>}
        </div>

        {/* Target Amount */}
        <div>
          <Label htmlFor="targetAmount" className="text-slate-200">Target Amount (₹) *</Label>
          <Input
            id="targetAmount"
            name="targetAmount"
            type="number"
            placeholder="e.g., 100000"
            value={formData.targetAmount}
            onChange={handleChange}
            disabled={isLoading}
            step="0.01"
            min="0"
            className={`bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 ${errors.targetAmount ? 'border-red-500' : ''}`}
          />
          {errors.targetAmount && <p className="text-red-500 text-sm mt-1">{errors.targetAmount}</p>}
        </div>

        {/* Current Amount */}
        <div>
          <Label htmlFor="currentAmount" className="text-slate-200">Current Amount (₹)</Label>
          <Input
            id="currentAmount"
            name="currentAmount"
            type="number"
            placeholder="e.g., 25000"
            value={formData.currentAmount}
            onChange={handleChange}
            disabled={isLoading}
            step="0.01"
            min="0"
            className={`bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 ${errors.currentAmount ? 'border-red-500' : ''}`}
          />
          {errors.currentAmount && <p className="text-red-500 text-sm mt-1">{errors.currentAmount}</p>}
        </div>

        {/* Deadline */}
        <div>
          <Label htmlFor="deadline" className="text-slate-200">Deadline *</Label>
          <Input
            id="deadline"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
            disabled={isLoading}
            min={goal ? undefined : today}
            className={`bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 [color-scheme:dark] ${errors.deadline ? 'border-red-500' : ''}`}
          />
          {errors.deadline && <p className="text-red-500 text-sm mt-1">{errors.deadline}</p>}
        </div>

        {/* Status */}
        {goal && (
          <div>
            <Label htmlFor="status" className="text-slate-200">Status</Label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-3 py-2 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-800/50 text-white"
            >
              <option value="ACTIVE">Active</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 px-4 py-2 text-slate-300 bg-slate-700/50 rounded-lg hover:bg-slate-700 disabled:opacity-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {isLoading ? 'Saving...' : goal ? 'Update Goal' : 'Create Goal'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default GoalForm
