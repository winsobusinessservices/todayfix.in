import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Building2, ImagePlus, Map, Plus, UploadCloud, X } from 'lucide-react'
import { createBusinessRegistration } from '../api/directoryApi.js'
import { categories, cities, states } from '../data/directoryData.js'
import { useDirectoryStore } from '../store/directoryStore.js'

const requiredFields = [
  'businessName',
  'mobileNumber',
  'whatsappNumber',
  'email',
  'businessCategory',
  'description',
  'address',
  'area',
  'city',
  'state',
]

function BusinessRegistrationPage() {
  const draft = useDirectoryStore((state) => state.registrationDraft)
  const setDraft = useDirectoryStore((state) => state.setRegistrationDraft)
  const resetDraft = useDirectoryStore((state) => state.resetRegistrationDraft)
  const [errors, setErrors] = useState({})
  const [serviceInput, setServiceInput] = useState('')
  const selectedCity = cities.find((city) => city.name === draft.city)

  // Store actual File objects (not just names) for multipart upload
  const [logoFile, setLogoFile] = useState(null)
  const [coverImageFile, setCoverImageFile] = useState(null)
  const [galleryFiles, setGalleryFiles] = useState([])

  const mutation = useMutation({
    mutationFn: () =>
      createBusinessRegistration({
        businessRequest: {
          businessName: draft.businessName,
          category: draft.businessCategory,
          phoneNumber: draft.mobileNumber,
          whatsappNumber: draft.whatsappNumber,
          email: draft.email,
          website: draft.websiteUrl,
          description: draft.description,
          address: draft.address,
          city: draft.city,
          state: draft.state,
          area: draft.area,
          googleMapsEmbed: draft.googleMapEmbed,
          services: draft.services,
        },
        logo: logoFile,
        coverImage: coverImageFile,
        galleryImages: galleryFiles,
      }),
    onSuccess: () => {
      resetDraft()
      setErrors({})
      setServiceInput('')
      setLogoFile(null)
      setCoverImageFile(null)
      setGalleryFiles([])
    },
  })

  const updateField = (key, value) => {
    setDraft({
      [key]: value,
      ...(key === 'city' ? { area: '', state: cities.find((city) => city.name === value)?.state || '' } : {}),
    })
  }

  // ── Services helpers ────────────────────────────────────────────
  const addService = () => {
    const trimmed = serviceInput.trim()
    if (!trimmed || draft.services.includes(trimmed)) return
    setDraft({ services: [...draft.services, trimmed] })
    setServiceInput('')
  }

  const removeService = (service) => {
    setDraft({ services: draft.services.filter((s) => s !== service) })
  }

  const handleServiceKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addService()
    }
  }

  // ── Business Images helpers ─────────────────────────────────────
  const handleBusinessImages = (e) => {
    const files = Array.from(e.target.files || [])
    setGalleryFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name))
      const newFiles = files.filter((f) => !existingNames.has(f.name))
      return [...prev, ...newFiles]
    })
    // Also update draft for display
    const names = files.map((f) => f.name)
    const merged = [...new Set([...draft.businessImages, ...names])]
    setDraft({ businessImages: merged })
    e.target.value = ''
  }

  const removeBusinessImage = (name) => {
    setGalleryFiles((prev) => prev.filter((f) => f.name !== name))
    setDraft({ businessImages: draft.businessImages.filter((n) => n !== name) })
  }

  const validate = () => {
    const nextErrors = {}
    requiredFields.forEach((field) => {
      if (!draft[field]?.trim()) nextErrors[field] = 'Required'
    })
    if (draft.email && !/^\S+@\S+\.\S+$/.test(draft.email)) nextErrors.email = 'Enter a valid email'
    if (draft.mobileNumber && !/^[0-9+\-\s]{10,}$/.test(draft.mobileNumber)) {
      nextErrors.mobileNumber = 'Enter a valid mobile number'
    }
    if (draft.whatsappNumber && !/^[0-9+\-\s]{10,}$/.test(draft.whatsappNumber)) {
      nextErrors.whatsappNumber = 'Enter a valid WhatsApp number'
    }
    if (draft.websiteUrl && !/^https?:\/\/.+\..+/.test(draft.websiteUrl)) {
      nextErrors.websiteUrl = 'Use a full URL starting with https://'
    }
    if (draft.googleMapEmbed && !draft.googleMapEmbed.includes('<iframe')) {
      nextErrors.googleMapEmbed = 'Paste a valid Google Maps embed code (iframe)'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submitForm = (event) => {
    event.preventDefault()
    if (!validate()) return
    mutation.mutate()
  }

  return (
    <section className="bg-accent py-10">
      <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        {/* ── Sidebar ────────────────────────────────────────────── */}
        <aside className="h-fit rounded-lg border border-line bg-white p-6 shadow-sm">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
            <Building2 size={24} />
          </span>
          <h1 className="mt-5 text-3xl font-bold text-ink">List Your Business</h1>
          <p className="mt-4 leading-7 text-muted">
            Create a complete marketplace profile with contact details, location, category, services,
            images and an interactive map. Submitted listings appear in the admin approval queue.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              'Verified profile badge',
              'Category & city discovery',
              'Lead enquiry form',
              'Google Maps location',
              'Photo gallery showcase',
            ].map((item) => (
              <div key={item} className="rounded-md bg-accent px-4 py-3 text-sm font-semibold text-slate-700">
                ✓ {item}
              </div>
            ))}
          </div>
        </aside>

        {/* ── Form ───────────────────────────────────────────────── */}
        <form className="rounded-lg border border-line bg-white p-5 shadow-sm md:p-6" onSubmit={submitForm}>

          {/* ── Section: Basic Info ──────────────────────────────── */}
          <SectionHeading>Basic Information</SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Business Name" error={errors.businessName}>
              <input
                id="businessName"
                className={inputClass}
                placeholder="e.g. Sharma Electricals"
                value={draft.businessName}
                onChange={(e) => updateField('businessName', e.target.value)}
              />
            </Field>
            <Field label="Business Category" error={errors.businessCategory}>
              <select
                id="businessCategory"
                className={inputClass}
                value={draft.businessCategory}
                onChange={(e) => updateField('businessCategory', e.target.value)}
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Mobile Number" error={errors.mobileNumber}>
              <input
                id="mobileNumber"
                className={inputClass}
                placeholder="+91 98765 43210"
                value={draft.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
              />
            </Field>
            <Field label="WhatsApp Number" error={errors.whatsappNumber}>
              <input
                id="whatsappNumber"
                className={inputClass}
                placeholder="+91 98765 43210"
                value={draft.whatsappNumber}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                id="email"
                type="email"
                className={inputClass}
                placeholder="business@example.com"
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </Field>
            <Field label="Website URL" error={errors.websiteUrl}>
              <input
                id="websiteUrl"
                className={inputClass}
                placeholder="https://example.com"
                value={draft.websiteUrl}
                onChange={(e) => updateField('websiteUrl', e.target.value)}
              />
            </Field>
          </div>

          <Field label="Description" error={errors.description} className="mt-4">
            <textarea
              id="description"
              className="focus-ring min-h-28 rounded-md border border-line bg-white px-3 py-3 text-sm text-ink"
              placeholder="Describe your business, specialties, years of experience…"
              value={draft.description}
              onChange={(e) => updateField('description', e.target.value)}
            />
          </Field>

          {/* ── Section: Location ──────────────────────────────────── */}
          <SectionHeading className="mt-6">Location</SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Address" error={errors.address}>
              <input
                id="address"
                className={inputClass}
                placeholder="Street / Building / Plot no."
                value={draft.address}
                onChange={(e) => updateField('address', e.target.value)}
              />
            </Field>
            <Field label="City" error={errors.city}>
              <select
                id="city"
                className={inputClass}
                value={draft.city}
                onChange={(e) => updateField('city', e.target.value)}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city.slug} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="State" error={errors.state}>
              <select
                id="state"
                className={inputClass}
                value={draft.state}
                onChange={(e) => updateField('state', e.target.value)}
              >
                <option value="">Select State</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Area" error={errors.area}>
              <select
                id="area"
                className={inputClass}
                value={draft.area}
                onChange={(e) => updateField('area', e.target.value)}
              >
                <option value="">Select Area</option>
                {(selectedCity?.areas || []).map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          {/* ── Section: Google Map ──────────────────────────────────── */}
          <SectionHeading className="mt-6">
            <Map size={18} className="inline-block mr-1 text-primary" />
            Google Maps Embed
          </SectionHeading>
          <Field
            label='Paste your Google Maps embed code (Go to Google Maps → Share → Embed a map → Copy HTML)'
            error={errors.googleMapEmbed}
          >
            <textarea
              id="googleMapEmbed"
              className="focus-ring min-h-24 rounded-md border border-line bg-white px-3 py-3 font-mono text-xs text-ink"
              placeholder='<iframe src="https://www.google.com/maps/embed?..." width="600" height="450" ...></iframe>'
              value={draft.googleMapEmbed}
              onChange={(e) => updateField('googleMapEmbed', e.target.value)}
            />
          </Field>
          {draft.googleMapEmbed && draft.googleMapEmbed.includes('<iframe') && (
            <div
              className="mt-3 overflow-hidden rounded-lg border border-line"
              dangerouslySetInnerHTML={{ __html: draft.googleMapEmbed.replace(/width="[^"]*"/, 'width="100%"').replace(/height="[^"]*"/, 'height="300"') }}
            />
          )}

          {/* ── Section: Business Services ───────────────────────────── */}
          <SectionHeading className="mt-6">Business Services</SectionHeading>
          <p className="mb-3 text-sm text-muted">Add each service you offer (press Enter or click Add).</p>
          <div className="flex gap-2">
            <input
              id="serviceInput"
              className={`${inputClass} flex-1`}
              placeholder="e.g. AC Repair, Wiring Installation…"
              value={serviceInput}
              onChange={(e) => setServiceInput(e.target.value)}
              onKeyDown={handleServiceKeyDown}
            />
            <button
              type="button"
              onClick={addService}
              className="inline-flex h-11 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              <Plus size={16} /> Add
            </button>
          </div>
          {draft.services.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {draft.services.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-accent px-3 py-1.5 text-sm font-medium text-slate-700"
                >
                  {service}
                  <button
                    type="button"
                    onClick={() => removeService(service)}
                    className="text-slate-400 hover:text-red-500"
                    aria-label={`Remove ${service}`}
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* ── Section: Images ──────────────────────────────────────── */}
          <SectionHeading className="mt-6">
            <ImagePlus size={18} className="inline-block mr-1 text-primary" />
            Business Images
          </SectionHeading>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Cover Image */}
            <Field label="Cover Image" error={errors.coverImage}>
              <label className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-dashed border-line bg-accent px-3 text-sm font-semibold text-slate-600 hover:border-primary">
                <UploadCloud size={18} className="text-primary" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    setCoverImageFile(file || null)
                    updateField('coverImage', file?.name || '')
                  }}
                />
                {draft.coverImage ? (
                  <span className="truncate text-ink">{draft.coverImage}</span>
                ) : (
                  <span className="text-muted">Choose cover image</span>
                )}
              </label>
            </Field>

            {/* Logo */}
            <Field label="Business Logo" error={errors.logoUpload}>
              <label className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-dashed border-line bg-accent px-3 text-sm font-semibold text-slate-600 hover:border-primary">
                <UploadCloud size={18} className="text-primary" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    setLogoFile(file || null)
                    updateField('logoUpload', file?.name || '')
                  }}
                />
                {draft.logoUpload ? (
                  <span className="truncate text-ink">{draft.logoUpload}</span>
                ) : (
                  <span className="text-muted">Choose logo file</span>
                )}
              </label>
            </Field>
          </div>

          {/* Multiple Business Images */}
          <div className="mt-4">
            <label className="block text-sm font-semibold text-slate-700">
              Gallery Images
              <span className="ml-1 text-xs font-normal text-muted">(select multiple)</span>
            </label>
            <label className="mt-2 flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line bg-accent px-4 py-3 text-sm font-semibold text-slate-600 hover:border-primary">
              <ImagePlus size={18} className="text-primary" />
              <span>Click to add photos</span>
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleBusinessImages}
              />
            </label>
            {draft.businessImages.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {draft.businessImages.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm"
                  >
                    📷 {name}
                    <button
                      type="button"
                      onClick={() => removeBusinessImage(name)}
                      className="text-slate-400 hover:text-red-500"
                      aria-label={`Remove ${name}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ── Success / Error / Submit ─────────────────────────────────────── */}
          {mutation.isSuccess ? (
            <p className="mt-6 rounded-md bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              ✓ Business registration submitted successfully! It will appear in the admin approval queue.
            </p>
          ) : null}

          {mutation.isError ? (
            <p className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              Error: {mutation.error?.response?.data?.message || mutation.error?.message || 'Failed to submit business registration.'}
            </p>
          ) : null}

          <button
            id="submitBusiness"
            type="submit"
            disabled={mutation.isPending}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-semibold text-white shadow-sm shadow-blue-200 hover:bg-primary-dark disabled:opacity-60"
          >
            {mutation.isPending ? 'Saving…' : 'Submit Business'}
          </button>
        </form>
      </div>
    </section>
  )
}

const inputClass = 'focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink w-full'

function SectionHeading({ children, className = '' }) {
  return (
    <h2 className={`text-base font-bold text-ink ${className}`}>
      {children}
      <hr className="mt-2 border-line" />
    </h2>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`grid gap-2 text-sm font-semibold text-slate-700 ${className}`}>
      {label}
      {children}
      {error ? <span className="text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  )
}

export default BusinessRegistrationPage
