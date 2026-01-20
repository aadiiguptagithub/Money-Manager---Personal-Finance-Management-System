import React, { useState, useEffect } from 'react'
import { useToast } from '@/hooks/useToast'
import goalService from '@/services/goalService'
import GoalForm from './components/GoalForm'
import GoalList from './components/GoalList'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { motion } from 'framer-motion'
import { Target, CheckCircle2, CircleDashed, Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
}

const StatCard = ({ title, value, icon: Icon, color, textColor }) => (
  <motion.div variants={itemVariants}>
    <Card className="backdrop-blur-md bg-white/5 border-white/10 shadow-lg hover:bg-white/10 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${color}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
        <p className={`text-3xl font-bold ${textColor}`}>{value}</p>
      </div>
    </Card>
  </motion.div>
)

const Goals = () => {
  const [goals, setGoals] = useState([])
  const [filter, setFilter] = useState('all') // all, active, completed
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statistics, setStatistics] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const { success, error } = useToast()

  useEffect(() => {
    fetchGoals()
    fetchStatistics()
  }, [])

  const fetchGoals = async () => {
    try {
      setIsLoading(true)
      const data = await goalService.getAllGoals()
      setGoals(data)
    } catch (err) {
      error(err.response?.data?.message || 'Failed to fetch goals')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchStatistics = async () => {
    try {
      const stats = await goalService.getGoalStatistics()
      setStatistics(stats)
    } catch (err) {
      console.error('Failed to fetch statistics:', err)
    }
  }

  const handleOpenForm = (goal = null) => {
    setSelectedGoal(goal)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setSelectedGoal(null)
  }

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true)
      if (selectedGoal) {
        await goalService.updateGoal(selectedGoal.id, formData)
        success('Goal updated successfully!')
      } else {
        await goalService.createGoal(formData)
        success('Goal created successfully!')
      }
      handleCloseForm()
      fetchGoals()
      fetchStatistics()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save goal')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await goalService.deleteGoal(id)
      success('Goal deleted successfully!')
      setDeleteConfirm(null)
      fetchGoals()
      fetchStatistics()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete goal')
    }
  }

  const handleComplete = async (id) => {
    try {
      await goalService.completeGoal(id)
      success('Goal marked as completed!')
      fetchGoals()
      fetchStatistics()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to complete goal')
    }
  }

  const handleCancel = async (id) => {
    try {
      await goalService.cancelGoal(id)
      success('Goal cancelled!')
      fetchGoals()
      fetchStatistics()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to cancel goal')
    }
  }

  const getFilteredGoals = () => {
    if (filter === 'active') {
      return goals.filter(g => g.status === 'ACTIVE')
    } else if (filter === 'completed') {
      return goals.filter(g => g.status === 'COMPLETED')
    }
    return goals
  }

  const filteredGoals = getFilteredGoals()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  /* Removed StatCard from here */

  return (
    <motion.div
      className="space-y-6 max-w-7xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="flex justify-between items-center" variants={itemVariants}>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Financial Goals</h1>
          <p className="text-slate-400">Track and manage your savings goals</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleOpenForm()}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/25"
        >
          <Plus className="w-5 h-5" />
          <span>Create Goal</span>
        </motion.button>
      </motion.div>

      {/* Statistics Cards */}
      {statistics && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <StatCard
            title="Total Goals"
            value={statistics.totalGoals}
            icon={Target}
            color="bg-purple-500/20"
            textColor="text-white"
          />
          <StatCard
            title="Active Goals"
            value={statistics.activeGoals}
            icon={CircleDashed}
            color="bg-blue-500/20"
            textColor="text-blue-400"
          />
          <StatCard
            title="Completed Goals"
            value={statistics.completedGoals}
            icon={CheckCircle2}
            color="bg-green-500/20"
            textColor="text-green-400"
          />
          <StatCard
            title="Overall Progress"
            value={`${statistics.overallProgress.toFixed(1)}%`}
            icon={Target}
            color="bg-amber-500/20"
            textColor="text-amber-400"
          />
        </motion.div>
      )}

      {/* Filter Tabs */}
      <motion.div className="flex gap-4 border-b border-gray-700/50 pb-1" variants={itemVariants}>
        {['all', 'active', 'completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 font-medium border-b-2 transition-all capitalize ${filter === tab
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
          >
            {tab === 'all' ? 'All Goals' : tab}
          </button>
        ))}
      </motion.div>

      {/* Goals List */}
      <motion.div variants={itemVariants}>
        <GoalList
          goals={filteredGoals}
          isLoading={isLoading}
          onEdit={handleOpenForm}
          onDelete={(id) => setDeleteConfirm(id)}
          onComplete={handleComplete}
          onCancel={handleCancel}
        />
      </motion.div>

      {/* Goal Form Modal */}
      <GoalForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        goal={selectedGoal}
        isLoading={isSubmitting}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Goal"
        message="Are you sure you want to delete this goal? This action cannot be undone."
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        isLoading={isSubmitting}
      />
    </motion.div>
  )
}

export default Goals
