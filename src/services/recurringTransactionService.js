import api from './api'

export const recurringTransactionService = {
  // Get all recurring transactions for user
  getAllRecurringTransactions: async () => {
    try {
      const response = await api.get('/recurring-transactions')
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Get active recurring transactions
  getActiveRecurringTransactions: async () => {
    try {
      const response = await api.get('/recurring-transactions/active')
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Get single recurring transaction
  getRecurringTransactionById: async (id) => {
    try {
      const response = await api.get(`/recurring-transactions/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Create recurring transaction
  createRecurringTransaction: async (data) => {
    try {
      const response = await api.post('/recurring-transactions', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Update recurring transaction
  updateRecurringTransaction: async (id, data) => {
    try {
      const response = await api.put(`/recurring-transactions/${id}`, data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Delete recurring transaction
  deleteRecurringTransaction: async (id) => {
    try {
      await api.delete(`/recurring-transactions/${id}`)
    } catch (error) {
      throw error
    }
  },

  // Pause recurring transaction
  pauseRecurringTransaction: async (id) => {
    try {
      const response = await api.patch(`/recurring-transactions/${id}/pause`, {})
      return response.data
    } catch (error) {
      throw error
    }
  },

  // Resume recurring transaction
  resumeRecurringTransaction: async (id) => {
    try {
      const response = await api.patch(`/recurring-transactions/${id}/resume`, {})
      return response.data
    } catch (error) {
      throw error
    }
  }
}
