import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fetchBusinesses, fetchCategoryBySlug } from '../api/directoryApi.js'
import BusinessCard from '../components/BusinessCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import IconBadge from '../components/IconBadge.jsx'
import SearchPanel from '../components/SearchPanel.jsx'
import { useDirectoryStore } from '../store/directoryStore.js'

function CategoryPage() {
  const { slug } = useParams()
  const filters = useDirectoryStore((state) => state.filters)
  const { data: category, isLoading: categoryLoading } = useQuery({
    queryKey: ['category', slug],
    queryFn: () => fetchCategoryBySlug(slug),
  })

  const effectiveFilters = {
    ...filters,
    category: category?.name || '',
  }

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ['category-businesses', slug, filters],
    queryFn: () => fetchBusinesses(effectiveFilters),
    enabled: Boolean(category),
  })

  if (categoryLoading) {
    return <div className="container-page py-16 text-muted">Loading category...</div>
  }

  if (!category) {
    return (
      <div className="container-page py-16">
        <h1 className="text-3xl font-bold text-ink">Category not found</h1>
        <Link className="mt-4 inline-flex text-primary" to="/businesses">
          Browse categories
        </Link>
      </div>
    )
  }

  return (
    <>
      <section className="border-b border-line bg-accent py-12">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <IconBadge icon={category.icon} className="bg-white" />
            <p className="mt-5 text-sm font-semibold uppercase text-primary">Category Page</p>
            <h1 className="mt-2 text-4xl font-bold text-ink">{category.name}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{category.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {category.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>
          <SearchPanel compact showPopular={false} initialValues={{ keyword: category.name }} />
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container-page grid gap-6 lg:grid-cols-[280px_1fr]">
          <FilterPanel lockedCategory={category.name} />
          <div>
            <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-semibold text-ink">{category.name} Listings</h2>
                <p className="mt-1 text-sm text-muted">{businesses.length} verified matches found.</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
              >
                Enquiry CTA <ArrowRight size={17} />
              </Link>
            </div>
            {isLoading ? (
              <div className="rounded-lg border border-line bg-white p-8 text-center text-muted">
                Loading listings...
              </div>
            ) : (
              <div className="grid gap-5 xl:grid-cols-2">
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

export default CategoryPage
