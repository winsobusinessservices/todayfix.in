import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import { PageTransition } from "./components/common/PageTransition.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import BusinessDetailPage from "./pages/BusinessDetailPage.jsx";
import BusinessRegistrationPage from "./pages/BusinessRegistrationPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import CitiesPage from "./pages/CitiesPage.jsx";
import CityPage from "./pages/CityPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";

function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes with standard Layout */}
          <Route element={<Layout />}>
            <Route
              index
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path="businesses"
              element={
                <PageTransition>
                  <SearchPage />
                </PageTransition>
              }
            />
            <Route
              path="business/:slug"
              element={
                <PageTransition>
                  <BusinessDetailPage />
                </PageTransition>
              }
            />
            <Route
              path="category/:slug"
              element={
                <PageTransition>
                  <CategoryPage />
                </PageTransition>
              }
            />
            <Route
              path="city/:slug"
              element={
                <PageTransition>
                  <CityPage />
                </PageTransition>
              }
            />
            <Route
              path="cities"
              element={
                <PageTransition>
                  <CitiesPage />
                </PageTransition>
              }
            />
            <Route
              path="list-your-business"
              element={
                <PageTransition>
                  <BusinessRegistrationPage />
                </PageTransition>
              }
            />
            <Route
              path="pricing"
              element={
                <PageTransition>
                  <PricingPage />
                </PageTransition>
              }
            />
            <Route
              path="about"
              element={
                <PageTransition>
                  <AboutPage />
                </PageTransition>
              }
            />
            <Route
              path="contact"
              element={
                <PageTransition>
                  <ContactPage />
                </PageTransition>
              }
            />
            <Route
              path="login"
              element={
                <PageTransition>
                  <AuthPage mode="login" />
                </PageTransition>
              }
            />
            <Route
              path="register"
              element={
                <PageTransition>
                  <AuthPage mode="register" />
                </PageTransition>
              }
            />
          </Route>

          {/* Business Dashboard Layout (Protected) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route
                index
                element={<div>Dashboard Overview Placeholder</div>}
              />
              <Route
                path="listing"
                element={<div>My Listing Placeholder</div>}
              />
              <Route
                path="inbox"
                element={<div>Leads Inbox Placeholder</div>}
              />
              <Route path="billing" element={<div>Billing Placeholder</div>} />
              <Route
                path="settings"
                element={<div>Settings Placeholder</div>}
              />
            </Route>
          </Route>

          {/* Admin Layout (Protected, Admin Only) */}
          <Route element={<ProtectedRoute requireAdmin />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminPage />} />
              <Route
                path="businesses"
                element={<div>Businesses Management</div>}
              />
              <Route
                path="categories"
                element={<div>Categories Management</div>}
              />
              <Route path="cities" element={<div>Cities Management</div>} />
              <Route path="users" element={<div>Users Management</div>} />
              <Route path="reviews" element={<div>Reviews Management</div>} />
            </Route>
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
