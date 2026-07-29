import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Building2, MapPin, MessageCircle, Phone, Star } from 'lucide-react'

// Safely extract a string from a field that could be an object { id, name, slug }
const asString = (val) => {
  if (!val) return ''
  if (typeof val === 'string') return val
  if (typeof val === 'object') return val.name || ''
  return String(val)
}

function BusinessCard({ business }) {
  const categoryName = asString(business.category)
  const cityName = asString(business.city)
  const phone = business.mobileNumber || ''
  const whatsapp = business.whatsappNumber || ''

  return (
    <article className="overflow-hidden rounded-lg border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
      <Link to={`/business/${business.slug}`} className="block">
        <div className="relative h-44 bg-accent">
          {business.coverImage ? (
            <img
              src={business.coverImage}
              alt={business.businessName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
              <Building2 size={48} strokeWidth={1.5} />
            </div>
          )}
          {business.featured ? (
            <span className="absolute left-3 top-3 rounded-md bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          ) : null}
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white shadow-md shadow-indigo-500/20">
            {business.logo ? (
              <img
                src={business.logo}
                alt={business.businessName}
                className="h-full w-full rounded-lg object-cover"
              />
            ) : (
              (business.businessName?.[0] || '?').toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <Link to={`/business/${business.slug}`} className="text-lg font-semibold text-ink">
              {business.businessName}
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
              {categoryName && <span>{categoryName}</span>}
              {business.verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600 border border-blue-100">
                  <BadgeCheck size={14} /> Verified
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600 line-clamp-2">
          {business.description || 'No description available.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1.5 font-semibold text-slate-700">
            <Star size={15} className="fill-amber-400 text-amber-400" /> {business.rating ?? '—'}
            <span className="font-normal text-muted">({business.totalReviews ?? 0})</span>
          </span>
          {(business.area || cityName) && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-3 py-1.5 text-slate-600">
              <MapPin size={15} /> {[business.area, cityName].filter(Boolean).join(', ')}
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {phone ? (
            <a
              href={`tel:${phone.replaceAll(' ', '')}`}
              className="inline-flex items-center justify-center gap-1 rounded-md border border-line px-3 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
            >
              <Phone size={16} /> Call
            </a>
          ) : (
            <span className="inline-flex items-center justify-center gap-1 rounded-md border border-line px-3 py-2 text-sm text-slate-300">
              <Phone size={16} /> N/A
            </span>
          )}
          {whatsapp ? (
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
              className="inline-flex items-center justify-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700"
            >
              <MessageCircle size={16} /> Chat
            </a>
          ) : (
            <span className="inline-flex items-center justify-center gap-1 rounded-md border border-line px-3 py-2 text-sm text-slate-300">
              <MessageCircle size={16} /> N/A
            </span>
          )}
          <Link
            to={`/business/${business.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-md bg-gradient-to-r from-primary to-violet-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:scale-105"
          >
            View <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default BusinessCard
