import { CheckCircle2 } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import { pricingPlans } from '../data/directoryData.js'

const comparison = [
  ['Business profile', true, true, true],
  ['City and category listing', true, true, true],
  ['Verified badge', false, true, true],
  ['Priority enquiry routing', false, true, true],
  ['Homepage placement', false, false, true],
  ['Category spotlight', false, false, true],
]

function PricingPage() {
  return (
    <section className="bg-accent py-12">
      <div className="container-page">
        <SectionTitle eyebrow="Pricing" title="Choose a listing plan" align="center">
          Compare Basic Listing, Premium Listing and Featured Listing options for your business.
        </SectionTitle>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-lg border bg-white p-6 shadow-sm ${
                plan.name === 'Premium Listing' ? 'border-primary shadow-xl shadow-blue-950/10' : 'border-line'
              }`}
            >
              <h2 className="text-xl font-semibold text-ink">{plan.name}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{plan.description}</p>
              <p className="mt-6 text-3xl font-bold text-primary">{plan.price}</p>
              <div className="mt-6 grid gap-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <CheckCircle2 size={17} className="text-primary" /> {feature}
                  </div>
                ))}
              </div>
              <button className="mt-6 h-11 w-full rounded-md bg-primary text-sm font-semibold text-white hover:bg-primary-dark">
                Select Plan
              </button>
            </article>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-lg border border-line bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-5 py-4">Feature</th>
                  <th className="px-5 py-4">Basic Listing</th>
                  <th className="px-5 py-4">Premium Listing</th>
                  <th className="px-5 py-4">Featured Listing</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([feature, basic, premium, featured]) => (
                  <tr key={feature} className="border-t border-line">
                    <td className="px-5 py-4 font-semibold text-ink">{feature}</td>
                    {[basic, premium, featured].map((enabled, index) => (
                      <td key={index} className="px-5 py-4 text-slate-600">
                        {enabled ? (
                          <CheckCircle2 className="text-primary" size={19} />
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingPage
