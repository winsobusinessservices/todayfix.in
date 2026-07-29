import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CheckCircle2,
  MapPin,
  Quote,
  Star,
  Users,
} from "lucide-react";
import {
  fetchCategories,
  fetchFeaturedBusinesses,
} from "../api/directoryApi.js";
import BusinessCard from "../components/BusinessCard.jsx";
import IconBadge from "../components/IconBadge.jsx";
import SearchPanel from "../components/SearchPanel.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { BusinessCardSkeleton, CategoryCardSkeleton } from "../components/Skeleton.jsx";
import { testimonials } from "../data/directoryData.js";

const stats = [
  { label: "Verified Businesses", value: "2.4L+", icon: Building2 },
  { label: "Monthly Enquiries", value: "18L+", icon: Users },
  { label: "Cities Covered", value: "500+", icon: MapPin },
  { label: "Categories", value: "100+", icon: BarChart3 },
];

function HomePage() {
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  const { data: featuredBusinesses = [], isLoading: isLoadingBusinesses } = useQuery({
    queryKey: ["businesses", "featured"],
    queryFn: fetchFeaturedBusinesses,
  });

  return (
    <>
      <div className="w-full max-lg:hidden bg-white">
        <SearchPanel />
      </div>
      <section className="relative overflow-hidden bg-slate-950 text-white border-b-4 border-primary">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        {/* Colorful glowing orbs behind the text */}
        <div className="absolute -left-20 top-0 h-[500px] w-[500px] rounded-full bg-primary/40 blur-[120px]"></div>
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-violet-600/30 blur-[100px]"></div>
        
        <div className="container-page relative grid gap-10 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-200 backdrop-blur-md">
              <BadgeCheck size={18} className="text-indigo-400" /> Verified India-wide marketplace
            </div>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Find Trusted Suppliers, Products & Services Across India
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-100/80">
              Connect with verified businesses, contractors, suppliers and
              service providers near you.
            </p>
            <div className="mt-8 max-w-5xl lg:hidden">
              <SearchPanel />
            </div>
          </div>

          <div className="grid gap-4">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
              <img
                src="https://img.magnific.com/premium-photo/indian-business-team-collaborating-working-together-modern-office-environment_641503-130336.jpg?w=360"
                alt="Business owners reviewing service marketplace leads"
                className="h-72 w-full object-cover"
              />
              <div className="grid gap-3 p-5">
                {["Verified suppliers", "Real reviews", "Local enquiries"].map(
                  (item, i) => {
                    const colors = ["bg-emerald-500/20 text-emerald-300", "bg-amber-500/20 text-amber-300", "bg-blue-500/20 text-blue-300"];
                    const iconColors = ["text-emerald-400", "text-amber-400", "text-blue-400"];
                    return (
                      <div
                        key={item}
                        className={`flex items-center gap-3 rounded-lg ${colors[i]} p-3 border border-white/5 backdrop-blur-md`}
                      >
                        <CheckCircle2 className={iconColors[i]} size={20} />
                        <span className="text-sm font-semibold">
                          {item}
                        </span>
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-12">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const bgColors = ["bg-blue-50", "bg-purple-50", "bg-emerald-50", "bg-amber-50"];
            const iconColors = ["text-blue-600", "text-purple-600", "text-emerald-600", "text-amber-600"];
            const borderColors = ["border-blue-100", "border-purple-100", "border-emerald-100", "border-amber-100"];
            
            return (
              <div
                key={stat.label}
                className={`rounded-xl border ${borderColors[i]} ${bgColors[i]} p-6 shadow-sm`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white shadow-sm">
                  <Icon className={iconColors[i]} size={24} />
                </div>
                <p className="mt-5 text-4xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wide text-slate-600">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Categories"
              title="Explore high-demand services"
            >
              Browse professional categories built for quick comparison and
              reliable local discovery.
            </SectionTitle>
            <Link
              to="/businesses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              View all categories <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {isLoadingCategories
              ? Array.from({ length: 8 }).map((_, i) => (
                  <CategoryCardSkeleton key={i} />
                ))
              : categories.slice(0, 11).map((category, i) => {
                  const borderHoverColors = ["hover:border-blue-400", "hover:border-purple-400", "hover:border-pink-400", "hover:border-emerald-400", "hover:border-amber-400"];
                  const hoverColor = borderHoverColors[i % borderHoverColors.length];
                  return (
                    <Link
                      key={category.slug}
                      to={`/category/${category.slug}`}
                      className={`group rounded-xl border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 ${hoverColor} hover:shadow-xl hover:shadow-primary/5`}
                    >
                      <div className="transition-transform group-hover:scale-110 group-hover:rotate-3 origin-left">
                        <IconBadge icon={category.icon} />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {category.highlights.join(" • ")}
                      </p>
                    </Link>
                  )
                })}
          </div>
        </div>
      </section>

      <section className="section-band bg-accent">
        <div className="container-page">
          <SectionTitle
            eyebrow="Featured Businesses"
            title="Top verified listings"
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {isLoadingBusinesses
              ? Array.from({ length: 3 }).map((_, i) => (
                  <BusinessCardSkeleton key={i} />
                ))
              : featuredBusinesses.map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
          </div>
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="container-page">
          <SectionTitle
            eyebrow="Customer Reviews"
            title="Trusted by customers and businesses"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="rounded-lg border border-line bg-white p-6 shadow-sm"
              >
                <Quote className="text-primary" size={28} />
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {testimonial.review}
                </p>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="font-semibold text-ink">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-black">
        <div className="container-page flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-blue-100">
              List Your Business Today
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Reach customers searching for your services.
            </h2>
          </div>
          <Link
            to="/list-your-business"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-accent"
          >
            Start Listing <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
