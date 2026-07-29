import { reviews } from '../data/reviews.js';

export const reviewService = {
  getReviewsForBusiness: async (businessName) => {
    return Promise.resolve(reviews.filter(r => r.business === businessName));
  },
  submitReview: async (reviewData) => {
    return Promise.resolve({ success: true, data: reviewData });
  }
};
