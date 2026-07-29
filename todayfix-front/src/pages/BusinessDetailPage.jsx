import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import {
  BadgeCheck,
  Building2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { fetchBusinessBySlug } from "../api/directoryApi.js";
import EnquiryForm from "../components/EnquiryForm.jsx";

const asString = (val) => {
  if (!val) return "";
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.name || "";
  return String(val);
};

function BusinessDetailPage() {
  const { slug } = useParams();
  const { data: business, isLoading } = useQuery({
    queryKey: ["business", slug],
    queryFn: () => fetchBusinessBySlug(slug),
  });

  if (isLoading) {
    return (
      <div className="container-page py-16 text-muted">
        Loading business profile...
      </div>
    );
  }

  if (!business) {
    return (
      <div className="container-page py-16">
        <h1 className="text-3xl font-bold text-ink">Business not found</h1>
        <Link className="mt-4 inline-flex text-primary" to="/businesses">
          Browse listings
        </Link>
      </div>
    );
  }

  const categoryName = asString(business.category);
  const cityName = asString(business.city);
  const phone = business.mobileNumber || "";
  const whatsapp = business.whatsappNumber || "";
  const email = business.email || "";
  const website = business.website || "";

  return (
    <>
      <section className="bg-accent">
        <div className="container-page py-8">
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-xl shadow-blue-950/10">
            <div className="relative h-72 bg-accent">
              {business.coverImage ? (
                <img
                  src={business.coverImage}
                  alt={business.businessName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
                  <Building2 size={80} strokeWidth={1} />
                </div>
              )}
              <div className="absolute inset-0 bg-slate-950/35" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 text-white md:flex-row md:items-end md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white text-xl font-bold text-primary">
                    {business.logo ? (
                      <img
                        src={business.logo}
                        alt="Logo"
                        className="h-full w-full rounded-lg object-cover"
                      />
                    ) : (
                      (business.businessName?.[0] || "?").toUpperCase()
                    )}
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold md:text-4xl">
                      {business.businessName}
                    </h1>
                    <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-blue-50">
                      {categoryName && <span>{categoryName}</span>}
                      {(business.area || cityName) && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={16} />{" "}
                          {[business.area, cityName].filter(Boolean).join(", ")}
                        </span>
                      )}
                      {business.verified ? (
                        <span className="inline-flex items-center gap-1">
                          <BadgeCheck size={16} /> Verified
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-ink">
                  <Star size={17} className="fill-amber-400 text-amber-400" />{" "}
                  {business.rating ?? "—"}
                  <span className="text-muted">
                    ({business.totalReviews ?? 0} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
              {phone && (
                <a
                  href={`tel:${phone.replaceAll(" ", "")}`}
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
                >
                  <Phone size={18} /> {phone}
                </a>
              )}
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
                >
                  <Mail size={18} /> Email
                </a>
              )}
              {website && (
                <a
                  href={
                    website.startsWith("http") ? website : `https://${website}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
                >
                  <Globe size={18} /> Website
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-6">
            <article className="rounded-lg border border-line bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-ink">
                Business Profile
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {business.description}
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <Info label="Business Name" value={business.businessName} />
                <Info label="Category" value={categoryName} />
                <Info
                  label="Address"
                  value={[business.address, business.area]
                    .filter(Boolean)
                    .join(", ")}
                />
                <Info
                  label="City & State"
                  value={[cityName, business.state].filter(Boolean).join(", ")}
                />
                <Info label="Mobile Number" value={phone || "N/A"} />
                <Info label="Email" value={email || "N/A"} />
              </div>
            </article>

            {business.galleryImages?.length > 0 && (
              <article className="rounded-lg border border-line bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold text-ink">
                  Gallery Images
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {business.galleryImages.map((image) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${business.businessName} gallery`}
                      className="h-48 w-full rounded-lg object-cover"
                    />
                  ))}
                </div>
              </article>
            )}

            {business.googleMapsEmbed && (
              <article className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-ink">
                    Google Maps
                  </h2>
                </div>
                <div
                  className="w-full"
                  dangerouslySetInnerHTML={{
                    __html: business.googleMapsEmbed
                      .replace(/width="[^"]*"/, 'width="100%"')
                      .replace(/height="[^"]*"/, 'height="320"'),
                  }}
                />
              </article>
            )}
          </div>

          <aside className="h-fit rounded-lg border border-line bg-accent p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-ink">Send Enquiry</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Share your requirement and the business can respond with
              availability and pricing.
            </p>
            <div className="mt-5">
              <EnquiryForm
                defaultService={categoryName}
                defaultCity={cityName}
                businessId={business.id}
                businessSlug={business.slug}
                compact
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-accent p-4">
      <p className="text-xs font-semibold uppercase text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

export default BusinessDetailPage;
