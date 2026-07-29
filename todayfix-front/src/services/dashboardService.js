import { dashboardStats } from '../data/dashboard.js';
import { enquiries } from '../data/enquiries.js';

export const dashboardService = {
  getStats: async () => {
    return Promise.resolve(dashboardStats);
  },
  getInboxLeads: async () => {
    return Promise.resolve(enquiries);
  }
};
