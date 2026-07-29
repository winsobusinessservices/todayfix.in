import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Search } from 'lucide-react'
import { cities, popularSearches } from '../data/directoryData.js'
import { useDirectoryStore } from '../store/directoryStore.js'

const toQuery = (values) => {
  const params = new URLSearchParams()
  Object.entries(values).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  return params.toString()
}

function SearchPanel({ compact = false, showPopular = true, initialValues = {} }) {
  const navigate = useNavigate()
  const storeFilters = useDirectoryStore((state) => state.filters)
  const setFilters = useDirectoryStore((state) => state.setFilters)
  const [values, setValues] = useState({
    keyword: initialValues.keyword || storeFilters.keyword,
    city: initialValues.city || storeFilters.city,
    area: initialValues.area || storeFilters.area,
  })

  const selectedCity = cities.find((city) => city.name === values.city)
  const areaOptions = selectedCity ? selectedCity.areas : [...new Set(cities.flatMap((city) => city.areas))]

  const updateValue = (key, value) => {
    setValues((current) => ({
      ...current,
      [key]: value,
      ...(key === 'city' ? { area: '' } : {}),
    }))
  }

  const submitSearch = (event) => {
    event.preventDefault()
    setFilters(values)
    const query = toQuery(values)
    navigate(`/businesses${query ? `?${query}` : ''}`)
  }

  const choosePopular = (keyword) => {
    const nextValues = { ...values, keyword }
    setFilters(nextValues)
    navigate(`/businesses?${toQuery(nextValues)}`)
  }

  return (
    <div
      className={`rounded-lg border border-line bg-white shadow-xl shadow-blue-950/10 ${
        compact ? 'p-4' : 'p-4 md:p-5'
      }`}
    >
      <form className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_auto]" onSubmit={submitSearch}>
        <label className="grid gap-2 text-left text-sm font-semibold text-slate-700">
          Service Search
          <span className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input
              className="focus-ring h-12 w-full rounded-md border border-line bg-white pl-10 pr-3 text-sm text-ink"
              placeholder="Interior Designer Bangalore"
              value={values.keyword}
              onChange={(event) => updateValue('keyword', event.target.value)}
            />
          </span>
        </label>

        <label className="grid gap-2 text-left text-sm font-semibold text-slate-700">
          City Search
          <span className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <select
              className="focus-ring h-12 w-full rounded-md border border-line bg-white pl-10 pr-3 text-sm text-ink"
              value={values.city}
              onChange={(event) => updateValue('city', event.target.value)}
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city.slug} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="grid gap-2 text-left text-sm font-semibold text-slate-700">
          Area Search
          <select
            className="focus-ring h-12 w-full rounded-md border border-line bg-white px-3 text-sm text-ink"
            value={values.area}
            onChange={(event) => updateValue('area', event.target.value)}
          >
            <option value="">All Areas</option>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-dark"
        >
          <Search size={18} />
          Search
        </button>
      </form>

      {showPopular ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">Popular Searches:</span>
          {popularSearches.map((search) => (
            <button
              key={search}
              type="button"
              className="rounded-md border border-line bg-accent px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
              onClick={() => choosePopular(search)}
            >
              {search}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default SearchPanel
