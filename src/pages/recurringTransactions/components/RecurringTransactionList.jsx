import { Card } from '@/components/ui/card'
import { Pause, Play, Edit2, Trash2, Calendar } from 'lucide-react'

export default function RecurringTransactionList({
  recurringTransactions,
  onEdit,
  onDelete,
  onPause,
  onResume
}) {
  if (recurringTransactions.length === 0) {
    return (
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700 shadow-lg">
        <div className="p-12 text-center">
          <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-300 mb-2">No Recurring Payments</h3>
          <p className="text-slate-400">Create your first recurring payment to get started</p>
        </div>
      </Card>
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-500/20 text-green-300 border-green-500/30'
      case 'PAUSED':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
      case 'COMPLETED':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'CANCELLED':
        return 'bg-red-500/20 text-red-300 border-red-500/30'
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30'
    }
  }

  const getTypeColor = (type) => {
    return type === 'INCOME'
      ? 'text-green-400'
      : 'text-red-400'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    } catch {
      return dateString
    }
  }

  return (
    <div className="grid gap-4">
      {recurringTransactions.map((recurring) => (
        <Card
          key={recurring.id}
          className="backdrop-blur-md bg-slate-800/50 border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Left Section */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{recurring.title}</h3>
                    {recurring.description && (
                      <p className="text-slate-400 text-sm">{recurring.description}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(recurring.status)}`}>
                    {recurring.status}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-slate-700">
                  <div>
                    <p className="text-slate-400 text-xs font-medium mb-1">Amount</p>
                    <p className={`text-lg font-bold ${getTypeColor(recurring.type)}`}>
                      {recurring.type === 'INCOME' ? '+' : '-'} ₹{parseFloat(recurring.amount).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-medium mb-1">Frequency</p>
                    <p className="text-white font-medium text-sm">{recurring.frequency}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-medium mb-1">Next Execution</p>
                    <p className="text-blue-300 font-medium text-sm">{formatDate(recurring.nextExecutionDate)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-medium mb-1">Category</p>
                    <p className="text-white font-medium text-sm">{recurring.categoryName || 'N/A'}</p>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3 text-xs text-slate-400">
                  {recurring.startDate && (
                    <div>Start: {formatDate(recurring.startDate)}</div>
                  )}
                  {recurring.endDate && (
                    <div>End: {formatDate(recurring.endDate)}</div>
                  )}
                  {recurring.lastGeneratedDate && (
                    <div>Last Generated: {formatDate(recurring.lastGeneratedDate)}</div>
                  )}
                </div>
              </div>

              {/* Right Section - Actions */}
              <div className="flex flex-col md:flex-row gap-2 md:ml-4">
                {recurring.status === 'ACTIVE' ? (
                  <button
                    onClick={() => onPause(recurring.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 border border-yellow-500/30 transition-all duration-300 whitespace-nowrap"
                  >
                    <Pause size={16} />
                    <span className="text-sm font-medium">Pause</span>
                  </button>
                ) : recurring.status === 'PAUSED' ? (
                  <button
                    onClick={() => onResume(recurring.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 text-green-300 hover:bg-green-500/30 border border-green-500/30 transition-all duration-300 whitespace-nowrap"
                  >
                    <Play size={16} />
                    <span className="text-sm font-medium">Resume</span>
                  </button>
                ) : null}

                <button
                  onClick={() => onEdit(recurring.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30 transition-all duration-300 whitespace-nowrap"
                >
                  <Edit2 size={16} />
                  <span className="text-sm font-medium">Edit</span>
                </button>

                <button
                  onClick={() => onDelete(recurring.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30 transition-all duration-300 whitespace-nowrap"
                >
                  <Trash2 size={16} />
                  <span className="text-sm font-medium">Delete</span>
                </button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
