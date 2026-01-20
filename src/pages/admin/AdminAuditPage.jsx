import { useState, useEffect } from 'react';
import { Search, Filter, Calendar, User, Activity } from 'lucide-react';
import auditService from '../../services/auditService';
import { useToast } from '../../hooks/useToast';

const AdminAuditPage = () => {
    const [auditLogs, setAuditLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        userId: '',
        entityType: '',
        action: '',
        fromDate: '',
        toDate: ''
    });
    const [pagination, setPagination] = useState({
        page: 0,
        size: 20,
        totalPages: 0,
        totalElements: 0
    });

    const { error } = useToast();

    useEffect(() => {
        fetchAuditLogs();
    }, [pagination.page, filters]);

    const fetchAuditLogs = async () => {
        try {
            setLoading(true);
            const params = {
                page: pagination.page,
                size: pagination.size,
                ...filters
            };

            const response = await auditService.getAuditLogs(params);
            setAuditLogs(response.data?.content || []);
            setPagination(prev => ({
                ...prev,
                totalPages: response.data?.totalPages || 0,
                totalElements: response.data?.totalElements || 0
            }));
        } catch (err) {
            error('Failed to fetch audit logs');
            console.error('Error fetching audit logs:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setPagination(prev => ({ ...prev, page: 0 }));
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    const formatJson = (jsonString) => {
        if (!jsonString) return 'N/A';
        try {
            return JSON.stringify(JSON.parse(jsonString), null, 2);
        } catch {
            return jsonString;
        }
    };

    const getActionColor = (action) => {
        if (action.includes('CREATE')) return 'text-green-400';
        if (action.includes('UPDATE')) return 'text-yellow-400';
        if (action.includes('DELETE')) return 'text-red-400';
        return 'text-blue-400';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Audit Logs</h1>
                <p className="text-gray-400 mt-1">System activity and change tracking</p>
            </div>

            {/* Filters */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <User className="w-4 h-4 inline mr-1" />
                            User ID
                        </label>
                        <input
                            type="number"
                            placeholder="Filter by user ID"
                            value={filters.userId}
                            onChange={(e) => handleFilterChange('userId', e.target.value)}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            Entity Type
                        </label>
                        <select
                            value={filters.entityType}
                            onChange={(e) => handleFilterChange('entityType', e.target.value)}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="">All Types</option>
                            <option value="Budget">Budget</option>
                            <option value="Transaction">Transaction</option>
                            <option value="Category">Category</option>
                            <option value="User">User</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <Activity className="w-4 h-4 inline mr-1" />
                            Action
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., BUDGET_CREATE"
                            value={filters.action}
                            onChange={(e) => handleFilterChange('action', e.target.value)}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            From Date
                        </label>
                        <input
                            type="datetime-local"
                            value={filters.fromDate}
                            onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            To Date
                        </label>
                        <input
                            type="datetime-local"
                            value={filters.toDate}
                            onChange={(e) => handleFilterChange('toDate', e.target.value)}
                            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                </div>
            </div>

            {/* Audit Logs Table */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
                        <p className="text-gray-400 mt-2">Loading audit logs...</p>
                    </div>
                ) : auditLogs.length === 0 ? (
                    <div className="p-8 text-center">
                        <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">No Audit Logs Found</h3>
                        <p className="text-gray-400">No audit logs match your current filters.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Timestamp
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Action
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Entity
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        IP Address
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        Changes
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                {auditLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-white/5">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {formatDate(log.createdAt)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                                            {log.actorUsername || `ID: ${log.actorUserId}`}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`font-medium ${getActionColor(log.action)}`}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {log.entityType}
                                            {log.entityId && (
                                                <span className="text-gray-500"> #{log.entityId}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {log.ipAddress || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <details className="cursor-pointer">
                                                <summary className="text-blue-400 hover:text-blue-300">
                                                    View Changes
                                                </summary>
                                                <div className="mt-2 space-y-2">
                                                    {log.beforeData && (
                                                        <div>
                                                            <p className="text-xs text-gray-400 mb-1">Before:</p>
                                                            <pre className="text-xs bg-black/20 p-2 rounded overflow-x-auto text-gray-300">
                                                                {formatJson(log.beforeData)}
                                                            </pre>
                                                        </div>
                                                    )}
                                                    {log.afterData && (
                                                        <div>
                                                            <p className="text-xs text-gray-400 mb-1">After:</p>
                                                            <pre className="text-xs bg-black/20 p-2 rounded overflow-x-auto text-gray-300">
                                                                {formatJson(log.afterData)}
                                                            </pre>
                                                        </div>
                                                    )}
                                                </div>
                                            </details>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-400">
                        Showing {pagination.page * pagination.size + 1} to{' '}
                        {Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of{' '}
                        {pagination.totalElements} results
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                            disabled={pagination.page === 0}
                            className="px-3 py-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white rounded transition-colors"
                        >
                            Previous
                        </button>
                        <span className="px-3 py-1 text-white">
                            Page {pagination.page + 1} of {pagination.totalPages}
                        </span>
                        <button
                            onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                            disabled={pagination.page >= pagination.totalPages - 1}
                            className="px-3 py-1 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white rounded transition-colors"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminAuditPage;