import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Schedule from "./pages/Schedule";
import Pricing from "./pages/Pricing";
import Nutrition from "./pages/Nutrition";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Overview from "./admin/Overview";
import Leads from "./admin/Leads";
import PricingAdmin from "./admin/Pricing";
import ProgramsAdmin from "./admin/Programs";
import HoursAdmin from "./admin/Hours";
import GalleryAdmin from "./admin/Gallery";
import TestimonialsAdmin from "./admin/TestimonialsAdmin";
import FAQsAdmin from "./admin/FAQs";
import SettingsAdmin from "./admin/Settings";

import { getToken } from "./lib/storage";
import { setAuthToken } from "./lib/api";

function RequireAuth({ children }) {
  const token = getToken();
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  React.useEffect(() => {
    const token = getToken();
    setAuthToken(token);
  }, []);

  return (
    <Routes>
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Overview />} />
        <Route path="leads" element={<Leads />} />
        <Route path="pricing" element={<PricingAdmin />} />
        <Route path="programs" element={<ProgramsAdmin />} />
        <Route path="hours" element={<HoursAdmin />} />
        <Route path="gallery" element={<GalleryAdmin />} />
        <Route path="testimonials" element={<TestimonialsAdmin />} />
        <Route path="faqs" element={<FAQsAdmin />} />
        <Route path="settings" element={<SettingsAdmin />} />
      </Route>

      <Route
        path="*"
        element={
          <div className="min-h-screen flex flex-col">
            <TopBar />
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/nutrition" element={<Nutrition />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <StickyCTA />
          </div>
        }
      />
    </Routes>
  );
}
