import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AlertCircle, Building2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const location = useLocation();
  const { login, register, loginPending, registerPending, error, clearError } =
    useAuth();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [localErrors, setLocalErrors] = useState({});

  // Clear API error when user starts typing
  useEffect(() => {
    if (error) clearError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  // Reset form when switching between login/register
  useEffect(() => {
    setForm({ name: "", email: "", password: "" });
    setLocalErrors({});
    clearError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const isPending = isRegister ? registerPending : loginPending;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setLocalErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (isRegister && !form.name.trim()) errs.name = "Full name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.password) errs.password = "Password is required";
    else if (isRegister && form.password.length < 6)
      errs.password = "Minimum 6 characters";
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    if (isRegister) {
      register({ name: form.name, email: form.email, password: form.password });
    } else {
      login({ email: form.email, password: form.password });
    }
  };

  // Redirect destination hint (from ProtectedRoute)
  const from = location.state?.from?.pathname;

  return (
    <section className="bg-accent py-12">
      <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* ── Left panel ───────────────────────────────────────── */}
        <div>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
            <Building2 size={24} />
          </span>
          <h1 className="mt-5 text-4xl font-bold text-ink">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-muted">
            {isRegister
              ? "Join TodayFix.in to list your business, manage enquiries and access the full marketplace."
              : "Log in to manage your listings, review enquiries and access business management tools."}
          </p>

          {from && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
              <AlertCircle size={16} /> You need to log in to access that page.
            </p>
          )}

          <div className="mt-6 grid gap-3">
            {[
              "Verified business listings",
              "Lead enquiry management",
              "City & category discovery",
            ].map((item) => (
              <div
                key={item}
                className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
              >
                ✓ {item}
              </div>
            ))}
          </div>
        </div>

        {/* ── Form ─────────────────────────────────────────────── */}
        <form
          className="rounded-lg border border-line bg-white p-6 shadow-xl shadow-blue-950/10"
          onSubmit={handleSubmit}
          noValidate
        >
          <h2 className="text-2xl font-semibold text-ink">
            {isRegister ? "Create Account" : "Login"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {isRegister
              ? "Fill in your details to get started."
              : "Enter your credentials to continue."}
          </p>

          {/* ── API error ── */}
          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <div className="mt-5 grid gap-4">
            {/* Full Name (register only) */}
            {isRegister && (
              <Field label="Full Name" error={localErrors.name}>
                <input
                  id="auth-name"
                  className={inputClass(localErrors.name)}
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  autoComplete="name"
                />
              </Field>
            )}

            {/* Email */}
            <Field label="Email" error={localErrors.email}>
              <input
                id="auth-email"
                className={inputClass(localErrors.email)}
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                autoComplete={isRegister ? "email" : "username"}
              />
            </Field>

            {/* Password */}
            <Field label="Password" error={localErrors.password}>
              <div className="relative">
                <input
                  id="auth-password"
                  className={`${inputClass(localErrors.password)} pr-11`}
                  type={showPassword ? "text" : "password"}
                  placeholder={isRegister ? "Min. 6 characters" : "••••••••"}
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                />
                <button
                  type="button"
                  tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </Field>
          </div>

          {/* Submit */}
          <button
            id="auth-submit"
            type="submit"
            disabled={isPending}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-primary-dark disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {isRegister ? "Creating account…" : "Logging in…"}
              </>
            ) : isRegister ? (
              "Create Account"
            ) : (
              "Login"
            )}
          </button>

          {/* Switch mode */}
          <p className="mt-4 text-center text-sm text-muted">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              className="font-semibold text-primary hover:underline"
              to={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Login" : "Register"}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}

const inputClass = (hasError) =>
  `focus-ring h-11 w-full rounded-md border px-3 text-sm text-ink ${
    hasError ? "border-red-400 bg-red-50" : "border-line bg-white"
  }`;

function Field({ label, error, children }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
      {label}
      {children}
      {error ? (
        <span className="text-xs font-medium text-red-600">{error}</span>
      ) : null}
    </label>
  );
}

export default AuthPage;
