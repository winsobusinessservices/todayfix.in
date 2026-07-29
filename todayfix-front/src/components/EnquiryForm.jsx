import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Send, Loader2 } from 'lucide-react'
import { createCustomerEnquiry } from '../api/directoryApi.js'
import { cities } from '../data/directoryData.js'

const emptyForm = {
  name: '',
  mobile: '',
  email: '',
  serviceRequired: '',
  city: '',
  message: '',
}

function EnquiryForm({
  defaultService = '',
  defaultCity = '',
  compact = false,
  businessId,
  businessSlug,
}) {
  const [form, setForm] = useState({
    ...emptyForm,
    serviceRequired: defaultService,
    city: defaultCity,
  })
  const [errors, setErrors] = useState({})

  const mutation = useMutation({
    mutationFn: createCustomerEnquiry,
    onSuccess: () => {
      setForm({ ...emptyForm, serviceRequired: defaultService, city: defaultCity })
      setErrors({})
    },
  })

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!/^[0-9+\-\s]{10,}$/.test(form.mobile)) nextErrors.mobile = 'Valid mobile number is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Valid email is required'
    if (!form.serviceRequired.trim()) nextErrors.serviceRequired = 'Service is required'
    if (!form.city) nextErrors.city = 'City is required'
    if (!form.message.trim()) nextErrors.message = 'Message is required'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submitForm = (event) => {
    event.preventDefault()
    if (!validate()) return
    mutation.mutate({
      ...form,
      ...(businessId && { businessId }),
      ...(businessSlug && { businessSlug }),
    })
  }

  const fieldClass = 'focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink'

  return (
    <form className="grid gap-4" onSubmit={submitForm}>
      <div className={compact ? 'grid gap-4' : 'grid gap-4 md:grid-cols-2'}>
        <Field label="Name" error={errors.name}>
          <input
            className={fieldClass}
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
          />
        </Field>
        <Field label="Mobile" error={errors.mobile}>
          <input
            className={fieldClass}
            value={form.mobile}
            onChange={(event) => updateField('mobile', event.target.value)}
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            className={fieldClass}
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
          />
        </Field>
        <Field label="Service Required" error={errors.serviceRequired}>
          <input
            className={fieldClass}
            value={form.serviceRequired}
            onChange={(event) => updateField('serviceRequired', event.target.value)}
          />
        </Field>
        <Field label="City" error={errors.city}>
          <select
            className={fieldClass}
            value={form.city}
            onChange={(event) => updateField('city', event.target.value)}
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city.slug} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" error={errors.message}>
        <textarea
          className="focus-ring min-h-28 rounded-md border border-line bg-white px-3 py-3 text-sm text-ink"
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
        />
      </Field>

      {mutation.isSuccess ? (
        <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          Enquiry submitted successfully.
        </p>
      ) : null}

      {mutation.isError ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {mutation.error?.response?.data?.message || 'Unable to submit enquiry. Please try again.'}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60"
      >
        {mutation.isPending ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
        {mutation.isPending ? 'Submitting...' : 'Send Enquiry'}
      </button>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      {children}
      {error ? <span className="text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  )
}

export default EnquiryForm
