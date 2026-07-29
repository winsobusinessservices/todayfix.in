import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import { fetchCities } from '../api/directoryApi.js'
import SectionTitle from '../components/SectionTitle.jsx'

function CitiesPage() {
  const { data: cities = [], isLoading } = useQuery({
    queryKey: ['cities'],
    queryFn: fetchCities,
  })

  return (
    <>
      <section className="border-b border-line bg-accent py-12">
        <div className="container-page">
          <p className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-primary shadow-sm">
            <MapPin size={16} /> Browse by City
          </p>
          <h1 className="mt-4 text-4xl font-bold text-ink">Explore Businesses by City</h1>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-700">
            Find verified suppliers, contractors and service providers across major cities in India.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-page">
          <SectionTitle eyebrow="All Cities" title="Select your city to explore local listings" />

          {isLoading ? (
            <div className="mt-8 rounded-lg border border-line bg-white p-10 text-center text-muted">
              Loading cities...
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  to={`/city/${city.slug}`}
                  className="group relative overflow-hidden rounded-lg border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-blue-950/10"
                >
                  {city.image && (
                    <img
                      src={city.image}
                      alt={city.name}
                      className="h-36 w-full object-cover transition group-hover:scale-105"
                    />
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-ink">{city.name}</h2>
                        <p className="mt-1 text-sm text-muted">{city.state}</p>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-accent text-primary transition group-hover:bg-primary group-hover:text-white">
                        <ArrowRight size={17} />
                      </span>
                    </div>
                    {city.areas && city.areas.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {city.areas.slice(0, 3).map((area) => (
                          <span
                            key={area}
                            className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-slate-600"
                          >
                            {area}
                          </span>
                        ))}
                        {city.areas.length > 3 && (
                          <span className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-slate-600">
                            +{city.areas.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default CitiesPage
