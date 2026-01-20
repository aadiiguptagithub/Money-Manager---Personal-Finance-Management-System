import React from 'react'
import { Trash2, Pause, Play, CheckCircle } from 'lucide-react'
import { Card } from '@/components/ui/card'

const GoalProgressCard = ({ goal, onEdit, onDelete, onComplete, onCancel, onResume }) => {
  const progressPercentage = goal.progressPercentage || 0
  const remainingAmount = goal.remainingAmount || 0
  const daysRemaining = goal.daysRemaining || 0
  const isCompleted = goal.status === 'COMPLETED'
  const isCancelled = goal.status === 'CANCELLED'
  const isDeadlinePassed = goal.isDeadlinePassed

  const getStatusColor = () => {
    if (isCompleted) return 'bg-green-100 text-green-800'
    if (isCancelled) return 'bg-red-100 text-red-800'
    if (isDeadlinePassed) return 'bg-orange-100 text-orange-800'
    return 'bg-blue-100 text-blue-800'
  }

  const getProgressColor = () => {
    if (progressPercentage >= 75) return 'bg-green-500'
    if (progressPercentage >= 50) return 'bg-blue-500'
    if (progressPercentage >= 25) return 'bg-yellow-500'
    return 'bg-orange-500'
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  return (
    <Card className="p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{goal.goalName}</h3>
          <p className={`text-sm font-medium mt-1 inline-block px-2 py-1 rounded ${getStatusColor()}`}>
            {goal.status}
          </p>
        </div>
        <div className="flex gap-2">
          {!isCompleted && !isCancelled && (
            <>
              <button
                onClick={() => onEdit(goal)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit goal"
              >
                ✏️
              </button>
              {!isDeadlinePassed && (
                <button
                  onClick={() => onComplete(goal.id)}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Mark as completed"
                >
                  <CheckCircle size={20} />
                </button>
              )}
              <button
                onClick={() => onCancel(goal.id)}
                className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                title="Cancel goal"
              >
                ⏸️
              </button>
            </>
          )}
          <button
            onClick={() => onDelete(goal.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete goal"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Target Amount</p>
          <p className="text-xl font-bold text-gray-900">{formatCurrency(goal.targetAmount)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Current Amount</p>
          <p className="text-xl font-bold text-blue-600">{formatCurrency(goal.currentAmount)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Remaining</p>
          <p className="text-xl font-bold text-orange-600">{formatCurrency(remainingAmount)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Days Left</p>
          <p className={`text-xl font-bold ${daysRemaining < 0 ? 'text-red-600' : 'text-gray-900'}`}>
            {daysRemaining < 0 ? `${Math.abs(daysRemaining)} overdue` : `${daysRemaining} days`}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-medium text-gray-700">Progress</p>
          <p className="text-sm font-semibold text-gray-900">{Math.min(progressPercentage, 100).toFixed(1)}%</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${getProgressColor()}`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>
      </div>

      {/* Deadline Info */}
      <div className="text-xs text-gray-600">
        <p>Deadline: <span className="font-medium text-gray-800">{new Date(goal.deadline).toLocaleDateString()}</span></p>
        {isCompleted && goal.completedAt && (
          <p>Completed: <span className="font-medium text-green-600">{new Date(goal.completedAt).toLocaleDateString()}</span></p>
        )}
      </div>
    </Card>
  )
}

export default GoalProgressCard
