import { fetchAdminSummary } from '../api/directoryApi.js';
import { adminStats } from '../data/admin.js';

export const adminService = {
  getSummary: async () => {
    try {
      return await fetchAdminSummary();
    } catch {
      return Promise.resolve(adminStats);
    }
  }
};
