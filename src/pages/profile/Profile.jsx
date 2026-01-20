import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { userService } from '@/services/userService'
import { useToast } from '@/hooks/useToast'
import { User, Mail, Calendar, Shield, Edit2, Save, X, Activity, TrendingUp, Target } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Profile() {
  const { user } = useAuth()
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: ''
  })
  const { success, error } = useToast()

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const profile = await userService.getUserProfile()
      setUserProfile(profile)
      setFormData({
        username: profile.username || '',
        email: profile.email || '',
        firstName: profile.firstName || '',
        lastName: profile.lastName || ''
      })
    } catch (err) {
      error('Failed to fetch user profile')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    try {
      const updatedProfile = await userService.updateUserProfile(formData)
      setUserProfile(updatedProfile)
      setEditing(false)
      success('Profile updated successfully')
    } catch (err) {
      error('Failed to update profile')
      console.error('Error:', err)
    }
  }

  const handleCancel = () => {
    setFormData({
      username: userProfile.username || '',
      email: userProfile.email || '',
      firstName: userProfile.firstName || '',
      lastName: userProfile.lastName || ''
    })
    setEditing(false)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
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

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-slate-400 mt-4">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      className="max-w-5xl mx-auto px-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="mb-8" variants={itemVariants}>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Profile Settings</h1>
        <p className="text-slate-400">Manage your account information and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-purple-500/20">
                      {userProfile?.firstName?.[0] || 'U'}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">Personal Information</h2>
                      <p className="text-sm text-slate-400">Update your personal details</p>
                    </div>
                  </div>
                  {!editing ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setEditing(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Edit Profile</span>
                    </motion.button>
                  ) : (
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        className="flex items-center space-x-2 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-lg transition-all"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCancel}
                        className="flex items-center space-x-2 px-4 py-2 bg-slate-600/20 hover:bg-slate-600/30 text-slate-400 border border-slate-500/30 rounded-lg transition-all"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </motion.button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">First Name</label>
                    {editing ? (
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                      />
                    ) : (
                      <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-slate-200">
                        {userProfile?.firstName || 'Not set'}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Last Name</label>
                    {editing ? (
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                      />
                    ) : (
                      <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-slate-200">
                        {userProfile?.lastName || 'Not set'}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Username</label>
                    {editing ? (
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                      />
                    ) : (
                      <div className="flex items-center px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-slate-200">
                        <User className="w-4 h-4 mr-2 text-slate-500" />
                        {userProfile?.username}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Email Address</label>
                    {editing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                      />
                    ) : (
                      <div className="flex items-center px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-slate-200">
                        <Mail className="w-4 h-4 mr-2 text-slate-500" />
                        {userProfile?.email}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Account Info Sidebar */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-emerald-400" />
                  Account Status
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-emerald-500/20 rounded-md">
                        <Activity className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Status</p>
                        <p className="text-sm font-medium text-emerald-400">Active</p>
                      </div>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500/20 rounded-md">
                        <Calendar className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Member Since</p>
                        <p className="text-sm font-medium text-slate-200">{formatDate(userProfile?.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 hover:bg-white/5 rounded-lg transition-colors">
                    <span className="text-slate-400 text-sm">Total Transactions</span>
                    <span className="text-white font-mono font-medium bg-slate-800 px-2 py-1 rounded text-xs border border-slate-700">
                      {userProfile?.totalTransactions || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 hover:bg-white/5 rounded-lg transition-colors">
                    <span className="text-slate-400 text-sm">Active Budgets</span>
                    <span className="text-white font-mono font-medium bg-slate-800 px-2 py-1 rounded text-xs border border-slate-700">
                      {userProfile?.activeBudgets || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 hover:bg-white/5 rounded-lg transition-colors">
                    <span className="text-slate-400 text-sm">Financial Goals</span>
                    <span className="text-white font-mono font-medium bg-slate-800 px-2 py-1 rounded text-xs border border-slate-700">
                      {userProfile?.financialGoals || 0}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}