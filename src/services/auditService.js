import api from './api';

const auditService = {
    // Get audit logs with filters (admin only)
    getAuditLogs: async (params = {}) => {
        const response = await api.get('/admin/audit', { params });
        return response.data;
    },

    // Get audit logs for specific entity (admin only)
    getEntityAuditLogs: async (entityType, entityId, params = {}) => {
        const response = await api.get(`/admin/audit/entity/${entityType}/${entityId}`, { params });
        return response.data;
    }
};

export default auditService;