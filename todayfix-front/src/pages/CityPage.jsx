import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { fetchBusinesses, fetchCategories, fetchCityBySlug } from '../api/directoryApi.js'
import BusinessCard from '../components/BusinessCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import IconBadge from '../components/IconBadge.jsx'
import SearchPanel from '../components/SearchPanel.jsx'
import { useDirectoryStore } from '../store/directoryStore.js'

function CityPage() {
  const { slug } = useParams()
  const filters = useDirectoryStore((state) => state.filters)
  const { data: city, isLoading: cityLoading } = useQuery({
    queryKey: ['city', slug],
    queryFn: () => fetchCityBySlug(slug),
  })
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  const effectiveFilters = {
    ...filters,
    city: city?.name || '',
  }

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ['city-businesses', slug, filters],
    queryFn: () => fetchBusinesses(effectiveFilters),
    enabled: Boolean(city),
  })

  if (cityLoading) {
    return <div className="container-page py-16 text-muted">Loading city...</div>
  }

  if (!city) {
    return (
      <div className="container-page py-16">
        <h1 className="text-3xl font-bold text-ink">City not found</h1>
        <Link className="mt-4 inline-flex text-primary" to="/businesses">
          Browse cities
        </Link>
      </div>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-slate-950 text-white">
        <img src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="container-page relative grid gap-8 py-14 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold">
              <MapPin size={17} /> City Page
            </p>
            <h1 className="mt-5 text-4xl font-bold md:text-5xl">Business Directory in {city.name}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-50">{city.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {city.areas.map((area) => (
                <span key={area} className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-ink">
                  {area}
                </span>
              ))}
            </div>
          </div>
          <SearchPanel compact showPopular={false} initialValues={{ city: city.name }} />
        </div>
      </section>

      <section className="bg-accent py-10">
        <div className="container-page">
          <h2 className="text-2xl font-semibold text-ink">Category Highlights</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="rounded-lg border border-line bg-white p-5 shadow-sm hover:border-primary"
              >
                <IconBadge icon={category.icon} />
                <h3 className="mt-4 font-semibold text-ink">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container-page grid gap-6 lg:grid-cols-[280px_1fr]">
          <FilterPanel lockedCity={city.name} />
          <div>
            <h2 className="text-2xl font-semibold text-ink">Top Businesses in {city.name}</h2>
            <p className="mt-1 text-sm text-muted">Local search filters are available for area, rating and listing status.</p>
            {isLoading ? (
              <div className="mt-5 rounded-lg border border-line bg-white p-8 text-center text-muted">
                Loading businesses...
              </div>
            ) : (
              <div className="mt-5 grid gap-5 xl:grid-cols-2">
                {businesses.map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default CityPage
