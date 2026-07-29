import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, 'src', 'data');
const originalFile = path.join(dataDir, 'directoryData.js');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const fileContent = fs.readFileSync(originalFile, 'utf-8');

// Regex to extract exports
const extractArray = (varName) => {
  const regex = new RegExp(`export const ${varName} = \\s*(\\[[\\s\\S]*?\\])\\s*(?:\\nexport|$)`, 'm');
  const match = fileContent.match(regex);
  return match ? match[1] : '[]';
};

const categories = extractArray('categories');
const cities = extractArray('cities');
const businesses = extractArray('businesses');
const reviews = extractArray('reviews');
const users = extractArray('users');
const pricingPlans = extractArray('pricingPlans');
const initialEnquiries = extractArray('initialEnquiries');
const testimonials = extractArray('testimonials');

const writeDataFile = (fileName, varName, content) => {
  fs.writeFileSync(path.join(dataDir, fileName), `export const ${varName} = ${content};\n`);
};

writeDataFile('categories.js', 'categories', categories);
writeDataFile('cities.js', 'cities', cities);
writeDataFile('businesses.js', 'businesses', businesses);
writeDataFile('reviews.js', 'reviews', reviews);
writeDataFile('users.js', 'users', users);
writeDataFile('plans.js', 'pricingPlans', pricingPlans);
writeDataFile('enquiries.js', 'enquiries', initialEnquiries);
writeDataFile('testimonials.js', 'testimonials', testimonials);

// Generate missing dummy files requested by user
fs.writeFileSync(path.join(dataDir, 'blogs.js'), `export const blogs = [\n  { id: 1, title: "How to find a good interior designer", category: "Tips", author: "Admin", date: "2026-07-20" }\n];\n`);
fs.writeFileSync(path.join(dataDir, 'dashboard.js'), `export const dashboardStats = {\n  totalLeads: 145,\n  activeListings: 2,\n  profileViews: 1204\n};\n`);
fs.writeFileSync(path.join(dataDir, 'admin.js'), `export const adminStats = {\n  totalBusinesses: 520,\n  totalUsers: 1400,\n  pendingApprovals: 12\n};\n`);
fs.writeFileSync(path.join(dataDir, 'notifications.js'), `export const notifications = [\n  { id: 1, text: "New lead received", read: false }\n];\n`);

console.log("Data successfully split into separate files!");
