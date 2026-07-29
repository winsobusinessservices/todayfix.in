import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { Search, SearchX } from 'lucide-react'
import { fetchBusinesses } from '../api/directoryApi.js'
import BusinessCard from '../components/BusinessCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import SearchPanel from '../components/SearchPanel.jsx'
import { BusinessCardSkeleton } from '../components/Skeleton.jsx'
import { useDirectoryStore } from '../store/directoryStore.js'

function SearchPage() {
  const [searchParams] = useSearchParams()
  const filters = useDirectoryStore((state) => state.filters)
  const setFilters = useDirectoryStore((state) => state.setFilters)

  useEffect(() => {
    const nextFilters = {
      keyword: searchParams.get('keyword') || '',
      city: searchParams.get('city') || '',
      area: searchParams.get('area') || '',
    }
    setFilters(nextFilters)
  }, [searchParams, setFilters])

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ['businesses', filters],
    queryFn: () => fetchBusinesses(filters),
  })

  return (
    <section className="bg-accent py-10">
      <div className="container-page">
        <div className="rounded-lg border border-line bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-primary">Search System</p>
              <h1 className="mt-2 text-3xl font-bold text-ink">Find verified businesses</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                Search by keyword, category, city or area. Filters update results instantly without
                page reload.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-sm font-semibold text-slate-700">
              <Search size={17} /> {businesses.length} results
            </div>
          </div>
          <div className="mt-6">
            <SearchPanel compact showPopular={false} initialValues={filters} />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
          <FilterPanel />
          <div>
            {isLoading ? (
              <div className="grid gap-5 xl:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <BusinessCardSkeleton key={i} />
                ))}
              </div>
            ) : businesses.length ? (
              <div className="grid gap-5 xl:grid-cols-2">
                {businesses.map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-white p-12 text-center">
                <div className="mb-4 rounded-full bg-slate-50 p-4 text-slate-300">
                  <SearchX size={48} strokeWidth={1.5} />
                </div>
                <h2 className="text-xl font-semibold text-ink">No listings found</h2>
                <p className="mt-2 text-sm text-muted">Try removing a filter or searching a nearby city.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SearchPage
