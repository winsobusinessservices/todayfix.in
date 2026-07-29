import { fetchBusinessesSearch } from '../api/directoryApi.js';
import { businesses } from '../data/businesses.js';

export const searchService = {
  searchBusinesses: async (filters = {}, page = 0, size = 20) => {
    try {
      return await fetchBusinessesSearch(filters, page, size);
    } catch {
      // Dummy filter logic
      let result = [...businesses];
      if (filters.category) result = result.filter(b => b.category === filters.category);
      if (filters.city) result = result.filter(b => b.city === filters.city);
      if (filters.keyword) {
        const query = filters.keyword.toLowerCase();
        result = result.filter(b => b.businessName.toLowerCase().includes(query) || b.services.some(s => s.toLowerCase().includes(query)));
      }
      return result;
    }
  }
};
