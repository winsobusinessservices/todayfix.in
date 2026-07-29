export * from './categories.js';
export * from './cities.js';
export * from './businesses.js';
export * from './reviews.js';
export * from './users.js';
export * from './plans.js';
export * from './enquiries.js';
export * from './testimonials.js';

import { cities } from './cities.js';
export const states = [...new Set(cities.map((city) => city.state))];

export const popularSearches = [
  'Interior Designers',
  'Packers & Movers',
  'Pest Control',
  'Solar Installation',
  'Real Estate',
  'Digital Marketing',
  'Civil Contractors',
  'Electrical Services',
];
