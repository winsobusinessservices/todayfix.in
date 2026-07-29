import { fetchBusinesses, fetchBusinessBySlug, createBusinessRegistration } from '../api/directoryApi.js';
import { businesses } from '../data/businesses.js';

export const businessService = {
  // Returns all businesses (falls back to dummy if api fails)
  getAllBusinesses: async () => {
    try {
      return await fetchBusinesses();
    } catch {
      return businesses;
    }
  },
  
  // Get by slug
  getBusinessBySlug: async (slug) => {
    try {
      return await fetchBusinessBySlug(slug);
    } catch {
      return businesses.find(b => b.slug === slug) || null;
    }
  },

  // Create registration
  registerBusiness: async (payload) => {
    return await createBusinessRegistration(payload);
  }
};
