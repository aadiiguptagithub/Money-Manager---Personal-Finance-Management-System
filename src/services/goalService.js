import api from './api'

const GOALS_API_BASE = '/goals'

const goalService = {
  /**
   * Get all goals for the user
   */
  getAllGoals: async () => {
    const response = await api.get(GOALS_API_BASE)
    return response.data
  },

  /**
   * Get active goals only
   */
  getActiveGoals: async () => {
    const response = await api.get(`${GOALS_API_BASE}/active`)
    return response.data
  },

  /**
   * Get completed goals only
   */
  getCompletedGoals: async () => {
    const response = await api.get(`${GOALS_API_BASE}/completed`)
    return response.data
  },

  /**
   * Get a specific goal by ID
   */
  getGoalById: async (id) => {
    const response = await api.get(`${GOALS_API_BASE}/${id}`)
    return response.data
  },

  /**
   * Create a new financial goal
   */
  createGoal: async (goalData) => {
    const response = await api.post(GOALS_API_BASE, goalData)
    return response.data
  },

  /**
   * Update an existing goal
   */
  updateGoal: async (id, goalData) => {
    const response = await api.put(`${GOALS_API_BASE}/${id}`, goalData)
    return response.data
  },

  /**
   * Delete a goal
   */
  deleteGoal: async (id) => {
    const response = await api.delete(`${GOALS_API_BASE}/${id}`)
    return response.data
  },

  /**
   * Mark a goal as completed
   */
  completeGoal: async (id) => {
    const response = await api.patch(`${GOALS_API_BASE}/${id}/complete`)
    return response.data
  },

  /**
   * Cancel a goal
   */
  cancelGoal: async (id) => {
    const response = await api.patch(`${GOALS_API_BASE}/${id}/cancel`)
    return response.data
  },

  /**
   * Get goal statistics
   */
  getGoalStatistics: async () => {
    const response = await api.get(`${GOALS_API_BASE}/statistics/summary`)
    return response.data
  }
}

export default goalService
