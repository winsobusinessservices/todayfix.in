import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Building2,
  Globe,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Settings,
  User,
  X,
} from "lucide-react";
import { logoutApi } from "../api/authApi.js";
import { useAuthStore } from "../store/authStore.js";
import SearchPanel from "./SearchPanel.jsx";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/businesses" },
  { label: "Cities", to: "/cities" },
  { label: "Pricing", to: "/pricing" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Auth state
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const clearSession = useAuthStore((state) => state.clearSession);
  const isLoggedIn = Boolean(accessToken && user);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logoutApi();
    clearSession();
    navigate("/login", { replace: true });
  };

  function hasRole(user, expectedRole) {
    const roles = user?.roles;
    if (!roles) return false;
    if (typeof roles === "string") return roles === expectedRole;
    if (Array.isArray(roles)) {
      return roles.some((role) =>
        typeof role === "string"
          ? role === expectedRole
          : role?.name === expectedRole,
      );
    }
    return roles?.name === expectedRole;
  }

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-accent text-primary"
        : "text-slate-700 hover:bg-slate-100 hover:text-primary"
    }`;

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-lg">
        {/* Colorful top border accent */}
        <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500"></div>
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
              <Building2 size={22} />
            </span>
            <span className="text-xl font-bold text-ink">TodayFix.in</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to + link.label}
                to={link.to}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              to="/list-your-business"
              className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              List Your Business
            </Link>
            {hasRole(user, "ADMIN") && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
              >
                <Settings size={15} /> Admin
              </Link>
            )}
            {isLoggedIn ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold text-slate-700">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white text-xs">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                    ) : (
                      <User size={14} />
                    )}
                  </span>
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-red-400 hover:text-red-600"
                >
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen ? (
          <div className="border-t border-line bg-white lg:hidden">
            <div className="container-page flex flex-col gap-2 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to + link.label}
                  to={link.to}
                  className={linkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/list-your-business"
                className="mt-2 rounded-md bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
                onClick={() => setMenuOpen(false)}
              >
                List Your Business
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 text-center text-sm font-semibold text-slate-700"
                onClick={() => setMenuOpen(false)}
              >
                <Settings size={15} /> Admin Panel
              </Link>
              {isLoggedIn ? (
                <>
                  <div className="flex items-center gap-3 rounded-md bg-accent px-4 py-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-xs">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <User size={15} />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {user.name}
                      </p>
                      <p className="text-xs text-muted">{user.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    className="rounded-md border border-line px-4 py-3 text-center text-sm font-semibold text-slate-700"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-md bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <main key={location.pathname} className="animate-fade-in">
        <Outlet />
      </main>

      <footer className="relative border-t border-slate-800 bg-slate-950 text-slate-300">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e520_1px,transparent_1px),linear-gradient(to_bottom,#4f46e520_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container-page relative grid gap-10 py-16 md:grid-cols-[1.3fr_0.9fr_0.9fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-primary">
                <Building2 size={22} />
              </span>
              <span className="text-xl font-bold">TodayFix.in</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              A professional business directory and service marketplace for
              trusted suppliers, contractors and local service providers across
              India.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Marketplace</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <Link to="/businesses">Find Businesses</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/list-your-business">List Your Business</Link>
              <Link to="/admin">Admin Panel</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Company</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <a
                className="inline-flex items-center gap-2"
                href="tel:08494939493"
              >
                <Phone size={16} /> 08494939493
              </a>
              {/* <a
                className="inline-flex items-center gap-2"
                href="tel:+919886457152"
              >
                <Phone size={16} /> +91 9886457152
              </a> */}
              <a className="inline-flex items-center gap-2" href="/businesses">
                <Search size={16} /> Search verified providers
              </a>
              <div className="mt-2 flex gap-2">
                {[Globe, Mail, MessageCircle].map((Icon, index) => (
                  <span
                    key={index}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white"
                  >
                    <Icon size={17} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
