import { pricingPlans } from '../data/plans.js';

export const planService = {
  getPricingPlans: async () => {
    return Promise.resolve(pricingPlans);
  }
};
