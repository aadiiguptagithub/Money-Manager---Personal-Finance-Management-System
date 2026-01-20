import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { auditLogService } from '@/services/auditLogService'
import { useToast } from '@/hooks/useToast'
import { Clock, User, Activity, Database } from 'lucide-react'

export default function AuditLogs() {
  const [auditLogs, setAuditLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const { error } = useToast()

  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  })

  useEffect(() => {
    fetchAuditLogs()
  }, [pagination.page])

  const fetchAuditLogs = async () => {
    try {
      setLoading(true)
      const response = await auditLogService.getAuditLogs(pagination.page, pagination.size)
      if (response && response.content) {
        setAuditLogs(response.content)
        setPagination(prev => ({
          ...prev,
          totalPages: response.totalPages,
          totalElements: response.totalElements
        }))
      } else {
        setAuditLogs([])
      }
    } catch (err) {
      error('Failed to fetch audit logs')
      console.error('Error:', err)
      setAuditLogs([])
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getActionColor = (action) => {
    const lowerAction = action?.toLowerCase() || ''
    if (lowerAction.includes('create')) return 'text-green-400'
    if (lowerAction.includes('update')) return 'text-yellow-400'
    if (lowerAction.includes('delete')) return 'text-red-400'
    return 'text-blue-400'
  }

  // Helper to format action string (e.g., BUDGET_CREATE -> Budget Create)
  const formatAction = (action) => {
    if (!action) return ''
    return action
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Audit Logs</h1>
        <p className="text-slate-400">Track all system activities and changes</p>
      </div>

      <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <div className="p-6">
          {auditLogs.length === 0 ? (
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No Audit Logs</h3>
              <p className="text-slate-500">No system activities recorded yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30 hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg bg-slate-600/30 ${getActionColor(log.action)}`}>
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`font-semibold ${getActionColor(log.action)}`}>
                          {formatAction(log.action)}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-300">{log.entityType}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-400">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>{log.actorUser?.username || 'System'}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{formatDate(log.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-8">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: Math.max(0, prev.page - 1) }))}
                disabled={pagination.page === 0}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-slate-400 text-sm flex items-center">
                Page {pagination.page + 1} of {pagination.totalPages}
              </span>
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: Math.min(prev.totalPages - 1, prev.page + 1) }))}
                disabled={pagination.page >= pagination.totalPages - 1}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}