/**
 * directoryApi.js
 *
 * All business/listing data now comes from the Spring Boot backend.
 * Local data (categories, cities, states) is ONLY used for dropdown options
 * in forms — the backend doesn't expose those list endpoints yet.
 *
 * Backend endpoints used:
 *   GET  /businesses              → List<BusinessResponse>
 *   GET  /businesses/{slug}       → BusinessResponse
 *   GET  /businesses/search       → Page<BusinessResponse> (with filters)
 *   POST /businesses (multipart)  → BusinessResponse  [auth required]
 *   DELETE /businesses/{id}       → 204              [auth required]
 *
 *   GET  /users                   → List<UserDto>    [auth required]
 *   GET  /users/{id}              → UserDto          [auth required]
 *   PUT  /users/{id}              → UserDto          [auth required]
 *   DELETE /users/{id}            → void             [auth required]
 *
 * BusinessResponse shape from backend:
 *   { id, businessName, slug, logo, coverImage, category: {id,name,slug},
 *     description, address, area, city: {id,name,slug,state}, state,
 *     mobileNumber, whatsappNumber, email, website, googleMapsEmbed,
 *     rating, totalReviews, verified, latest, featured,
 *     services: string[], galleryImages: string[] }
 */

import { authClient } from './authApi.js'

// ── Axios instance for directory (business) calls ───────────────────────────
const directoryClient = authClient

// ── Business APIs ────────────────────────────────────────────────────────────

/** GET /businesses → all businesses */
export const fetchBusinesses = async (filters = {}) => {
  // If any filter param is provided, use the search endpoint
  const hasFilter = Object.values(filters).some((v) => v !== '' && v !== false && v !== 0)
  if (hasFilter) {
    return fetchBusinessesSearch(filters)
  }
  const { data } = await directoryClient.get('/businesses')
  return data
}

/** GET /businesses/search with pagination + filters */
export const fetchBusinessesSearch = async (filters = {}, page = 0, size = 20) => {
  const params = {
    ...(filters.keyword && { slug: filters.keyword }),
    ...(filters.category && { category: filters.category }),
    ...(filters.state && { state: filters.state }),
    ...(filters.city && { city: filters.city }),
    ...(filters.area && { area: filters.area }),
    page,
    size,
  }
  const { data } = await directoryClient.get('/businesses/search', { params })
  // Backend returns a Page object: { content, totalElements, ... }
  // Return content array for backward compatibility
  return data.content ?? data
}

/** GET /businesses (filter featured client-side since backend doesn't have that filter) */
export const fetchFeaturedBusinesses = async () => {
  const { data } = await directoryClient.get('/businesses')
  return Array.isArray(data) ? data.filter((b) => b.featured) : []
}

/** GET /businesses/{slug} */
export const fetchBusinessBySlug = async (slug) => {
  const { data } = await directoryClient.get(`/businesses/${slug}`)
  return data
}

/**
 * POST /businesses (multipart/form-data)
 * businessRequest is a JSON blob, images are separate parts.
 */
export const createBusinessRegistration = async ({
  businessRequest,
  logo,
  coverImage,
  galleryImages,
}) => {
  const formData = new FormData()

  // Serialize the business payload as a JSON Blob with the correct content type
  formData.append(
    'businessRequest',
    new Blob([JSON.stringify(businessRequest)], { type: 'application/json' }),
  )

  if (logo) formData.append('logo', logo)
  if (coverImage) formData.append('coverImage', coverImage)
  if (galleryImages?.length) {
    galleryImages.forEach((img) => formData.append('galleryImages', img))
  }

  const { data } = await directoryClient.post('/businesses', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

/** DELETE /businesses/{id} */
export const deleteBusiness = async (id) => {
  await directoryClient.delete(`/businesses/${id}`)
  return { id }
}

// ── User APIs ────────────────────────────────────────────────────────────────

/** GET /users */
export const fetchAllUsers = async () => {
  const { data } = await directoryClient.get('/users')
  return data
}

/** GET /users/{id} */
export const fetchUserById = async (id) => {
  const { data } = await directoryClient.get(`/users/${id}`)
  return data
}

/** PUT /users/{id} */
export const updateUser = async (id, userDto) => {
  const { data } = await directoryClient.put(`/users/${id}`, userDto)
  return data
}

/** DELETE /users/{id} */
export const deleteUser = async (id) => {
  await directoryClient.delete(`/users/${id}`)
  return { id }
}

// Enquiry APIs

/** POST /enquiries */
export const createCustomerEnquiry = async (payload) => {
  const { data } = await directoryClient.post('/enquiries', payload)
  return data
}

/** GET /enquiries */
export const fetchEnquiries = async () => {
  const { data } = await directoryClient.get('/enquiries')
  return data
}

/** GET /enquiries/{id} */
export const fetchEnquiryById = async (id) => {
  const { data } = await directoryClient.get(`/enquiries/${id}`)
  return data
}

/** PUT /enquiries/{id} */
export const updateEnquiry = async ({ id, updates }) => {
  const { data } = await directoryClient.put(`/enquiries/${id}`, updates)
  return data
}

/** PATCH /enquiries/{id}/contacted */
export const setEnquiryContacted = async ({ id, contacted = true }) => {
  const { data } = await directoryClient.patch(`/enquiries/${id}/contacted`, null, {
    params: { contacted },
  })
  return data
}

/** DELETE /enquiries/{id} */
export const deleteEnquiry = async (id) => {
  await directoryClient.delete(`/enquiries/${id}`)
  return { id }
}

// ── Stub APIs kept for legacy page compatibility ────────────────────────────
// (CategoryPage, CityPage use these to filter businesses by category/city)

/** Fetch categories from local data (backend endpoints not implemented yet) */
export const fetchCategories = async () => {
  const { categories } = await import('../data/directoryData.js')
  return categories
}

/** Fetch a single category by slug from local data */
export const fetchCategoryBySlug = async (slug) => {
  const { categories } = await import('../data/directoryData.js')
  return categories.find((c) => c.slug === slug) || null
}

/** Fetch cities from local data (backend endpoints not implemented yet) */
export const fetchCities = async () => {
  const { cities } = await import('../data/directoryData.js')
  return cities
}

/** Fetch a single city by slug from local data */
export const fetchCityBySlug = async (slug) => {
  const { cities } = await import('../data/directoryData.js')
  return cities.find((c) => c.slug === slug) || null
}

// ── Admin summary (aggregated from backend) ─────────────────────────────────

export const fetchAdminSummary = async () => {
  const [businesses, users, enquiries] = await Promise.all([
    directoryClient.get('/businesses').then((r) => r.data),
    directoryClient.get('/users').then((r) => r.data).catch(() => []),
    directoryClient.get('/enquiries').then((r) => r.data).catch(() => []),
  ])

  const businessList = Array.isArray(businesses) ? businesses : []
  const userList = Array.isArray(users) ? users : []
  const enquiryList = Array.isArray(enquiries) ? enquiries : []

  return {
    businesses: businessList,
    users: userList,
    enquiries: enquiryList,
    registrations: [],
    totals: {
      approved: businessList.filter((b) => b.verified).length,
      pending: businessList.filter((b) => !b.verified).length,
      enquiries: enquiryList.length,
      users: userList.length,
    },
  }
}

// ── Business status update (for admin approve) ───────────────────────────────
// Backend doesn't have a dedicated status PATCH yet — placeholder
export const updateBusinessStatus = async ({ id, updates }) => {
  // When backend adds PATCH /businesses/{id}, wire it here
  console.warn('updateBusinessStatus: endpoint not yet implemented in backend', { id, updates })
  return { id, ...updates }
}

// ── Enquiry (stub — backend controller is empty) ────────────────────────────
