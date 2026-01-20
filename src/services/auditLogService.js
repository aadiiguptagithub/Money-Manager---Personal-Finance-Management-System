import api from './api';

export const auditLogService = {
    // Get all audit logs for the user
    getAuditLogs: async (page = 0, size = 20) => {
        const response = await api.get(`/admin/audit?page=${page}&size=${size}`);
        return response.data.data; // Extract data from ApiResponse wrapper
    },

    // Get audit logs by entity type
    getAuditLogsByEntity: async (entityType, entityId) => {
        const response = await api.get(`/admin/audit/entity/${entityType}/${entityId}`);
        return response.data.data;
    },

    // Get audit logs by action
    getAuditLogsByAction: async (action) => {
        const response = await api.get(`/admin/audit?action=${action}`);
        return response.data.data;
    }
};

export default auditLogService;