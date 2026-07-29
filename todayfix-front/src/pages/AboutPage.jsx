import { BadgeCheck, Building2, MapPin, Users } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'

function AboutPage() {
  return (
    <section className="bg-white">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <SectionTitle eyebrow="About Us" title="A modern marketplace for local business discovery">
            TodayFix.in helps customers compare verified businesses, contractors, suppliers and
            service providers across Indian cities with useful profile data, reviews and enquiry
            forms.
          </SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Verified network', icon: BadgeCheck },
              { label: 'City-first search', icon: MapPin },
              { label: 'Lead workflows', icon: Users },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="rounded-lg border border-line bg-accent p-5">
                  <Icon className="text-primary" size={24} />
                  <p className="mt-4 text-sm font-semibold text-ink">{item.label}</p>
                </div>
              )
            })}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-line shadow-xl shadow-blue-950/10">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
            alt="TodayFix business marketplace team"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </div>

      <div className="bg-accent py-12">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {[
            ['For Customers', 'Search trusted providers by service, city, area, rating and verification status.'],
            ['For Businesses', 'Create a complete profile, receive enquiries and improve local visibility.'],
            ['For Admins', 'Manage listings, approvals, categories, cities, enquiries, users and reviews.'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-lg border border-line bg-white p-6 shadow-sm">
              <Building2 className="text-primary" size={24} />
              <h2 className="mt-5 text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutPage
