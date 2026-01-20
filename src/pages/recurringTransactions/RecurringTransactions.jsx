import { useState, useEffect } from 'react'
import { useToast } from '@/hooks/useToast'
import { recurringTransactionService } from '@/services/recurringTransactionService'
import Loader from '@/components/common/Loader'
import { Card } from '@/components/ui/card'
import RecurringTransactionList from './components/RecurringTransactionList'
import RecurringTransactionForm from './components/RecurringTransactionForm'
import { motion } from 'framer-motion'
import { Calendar, Repeat, PauseCircle, PlayCircle, Plus } from 'lucide-react'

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

export default function RecurringTransactions() {
  const [recurringTransactions, setRecurringTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const { success, error } = useToast()

  useEffect(() => {
    fetchRecurringTransactions()
  }, [])

  const fetchRecurringTransactions = async () => {
    try {
      setLoading(true)
      const data = await recurringTransactionService.getAllRecurringTransactions()
      setRecurringTransactions(data)
    } catch (err) {
      error('Failed to fetch recurring transactions')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingId(null)
    setShowForm(true)
  }

  const handleEdit = (id) => {
    setEditingId(id)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
  }

  const handleFormSubmit = async (formData) => {
    try {
      if (editingId) {
        await recurringTransactionService.updateRecurringTransaction(editingId, formData)
        success('Recurring transaction updated successfully')
      } else {
        await recurringTransactionService.createRecurringTransaction(formData)
        success('Recurring transaction created successfully')
      }
      handleFormClose()
      fetchRecurringTransactions()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save recurring transaction')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recurring transaction?')) {
      try {
        await recurringTransactionService.deleteRecurringTransaction(id)
        success('Recurring transaction deleted successfully')
        fetchRecurringTransactions()
      } catch (err) {
        error('Failed to delete recurring transaction')
      }
    }
  }

  const handlePause = async (id) => {
    try {
      await recurringTransactionService.pauseRecurringTransaction(id)
      success('Recurring transaction paused')
      fetchRecurringTransactions()
    } catch (err) {
      error('Failed to pause recurring transaction')
    }
  }

  const handleResume = async (id) => {
    try {
      await recurringTransactionService.resumeRecurringTransaction(id)
      success('Recurring transaction resumed')
      fetchRecurringTransactions()
    } catch (err) {
      error('Failed to resume recurring transaction')
    }
  }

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

  /* Pagination State */
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  /* Calculate Pagination */
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = recurringTransactions.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(recurringTransactions.length / itemsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4" variants={itemVariants}>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Recurring Payments</h1>
          <p className="text-slate-400">Manage your automatic recurring transactions</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/25"
        >
          <Plus className="w-5 h-5" />
          <span>Add Recurring Payment</span>
        </motion.button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <StatCard
          title="Total Recurring"
          value={recurringTransactions.length}
          icon={Repeat}
          color="bg-blue-500/20"
          textColor="text-white"
        />
        <StatCard
          title="Active"
          value={recurringTransactions.filter(rt => rt.status === 'ACTIVE').length}
          icon={PlayCircle}
          color="bg-emerald-500/20"
          textColor="text-emerald-400"
        />
        <StatCard
          title="Paused"
          value={recurringTransactions.filter(rt => rt.status === 'PAUSED').length}
          icon={PauseCircle}
          color="bg-amber-500/20"
          textColor="text-amber-400"
        />
      </motion.div>

      {/* Main Content */}
      {/* Main Content */}
      {loading ? (
        <Loader />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <RecurringTransactionList
            recurringTransactions={currentItems}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPause={handlePause}
            onResume={handleResume}
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-8">
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Previous
              </button>

              <span className="px-4 py-2 text-slate-400 text-sm flex items-center">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Next
              </button>
            </div>
          )}
        </motion.div>
      )}

      {showForm && (
        <RecurringTransactionForm
          editingId={editingId}
          recurringTransactions={recurringTransactions}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
        />
      )}
    </motion.div>
  )
}
