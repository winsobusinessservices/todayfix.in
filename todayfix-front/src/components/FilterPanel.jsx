import { Filter, RotateCcw } from 'lucide-react'
import { categories, cities, states } from '../data/directoryData.js'
import { useDirectoryStore } from '../store/directoryStore.js'

function FilterPanel({ lockedCategory = '', lockedCity = '' }) {
  const filters = useDirectoryStore((state) => state.filters)
  const setFilters = useDirectoryStore((state) => state.setFilters)
  const resetFilters = useDirectoryStore((state) => state.resetFilters)

  const cityName = lockedCity || filters.city
  const selectedCity = cities.find((city) => city.name === cityName)
  const areaOptions = selectedCity ? selectedCity.areas : [...new Set(cities.flatMap((city) => city.areas))]

  return (
    <aside className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-ink">
          <Filter size={19} /> Filters
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-primary hover:text-primary"
          onClick={resetFilters}
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Category
          {lockedCategory ? (
            <input
              className="h-11 rounded-md border border-line bg-slate-50 px-3 text-sm text-slate-600"
              value={lockedCategory}
              readOnly
            />
          ) : (
            <select
              className="focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink"
              value={filters.category}
              onChange={(event) => setFilters({ category: event.target.value })}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          )}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          State
          <select
            className="focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink"
            value={filters.state}
            onChange={(event) => setFilters({ state: event.target.value, city: '', area: '' })}
          >
            <option value="">All States</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          City
          {lockedCity ? (
            <input
              className="h-11 rounded-md border border-line bg-slate-50 px-3 text-sm text-slate-600"
              value={lockedCity}
              readOnly
            />
          ) : (
            <select
              className="focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink"
              value={filters.city}
              onChange={(event) => setFilters({ city: event.target.value, area: '' })}
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city.slug} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          )}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Area
          <select
            className="focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink"
            value={filters.area}
            onChange={(event) => setFilters({ area: event.target.value })}
          >
            <option value="">All Areas</option>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Rating
          <select
            className="focus-ring h-11 rounded-md border border-line bg-white px-3 text-sm text-ink"
            value={filters.rating}
            onChange={(event) => setFilters({ rating: event.target.value })}
          >
            <option value="">Any Rating</option>
            <option value="4.8">4.8 and above</option>
            <option value="4.5">4.5 and above</option>
            <option value="4">4.0 and above</option>
          </select>
        </label>

        <label className="flex items-center justify-between rounded-md border border-line px-3 py-3 text-sm font-semibold text-slate-700">
          Verified Listings
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            checked={filters.verified}
            onChange={(event) => setFilters({ verified: event.target.checked })}
          />
        </label>

        <label className="flex items-center justify-between rounded-md border border-line px-3 py-3 text-sm font-semibold text-slate-700">
          Latest Listings
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            checked={filters.latest}
            onChange={(event) => setFilters({ latest: event.target.checked })}
          />
        </label>
      </div>
    </aside>
  )
}

export default FilterPanel
