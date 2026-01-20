import React from 'react'
import GoalProgressCard from './GoalProgressCard'
import EmptyState from '@/components/common/EmptyState'

const GoalList = ({ goals, onEdit, onDelete, onComplete, onCancel, onResume, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-lg p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!goals || goals.length === 0) {
    return (
      <EmptyState
        title="No Financial Goals"
        description="Start by creating your first financial goal to track your savings and achievements"
        actionText="Create Your First Goal"
        onAction={() => onEdit(null)}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {goals.map((goal) => (
        <GoalProgressCard
          key={goal.id}
          goal={goal}
          onEdit={onEdit}
          onDelete={onDelete}
          onComplete={onComplete}
          onCancel={onCancel}
          onResume={onResume}
        />
      ))}
    </div>
  )
}

export default GoalList
