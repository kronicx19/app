import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

// Pages
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ProductsPage from "./pages/ProductsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ReviewsPage from "./pages/ReviewsPage";
import VideosPage from "./pages/VideosPage";
import BlogPage from "./pages/BlogPage";
import CareersPage from "./pages/CareersPage";
import RDPage from "./pages/RDPage";

// Individual Service Pages
import GutGenicsPage from "./pages/services/GutGenicsPage";
import MediGenicsPage from "./pages/services/MediGenicsPage";
import WellGenicsPage from "./pages/services/WellGenicsPage";
import FitGenicsPage from "./pages/services/FitGenicsPage";
import NGSPage from "./pages/services/NGSPage";
import MLPAPage from "./pages/services/MLPAPage";
import CMAPage from "./pages/services/CMAPage";
import MINDPage from "./pages/services/MINDPage";
import NIPTPage from "./pages/services/NIPTPage";
import SangerPage from "./pages/services/SangerPage";
import GeneticCounselingPage from "./pages/services/GeneticCounselingPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/gutgenics" element={<GutGenicsPage />} />
            <Route path="/services/medigenics" element={<MediGenicsPage />} />
            <Route path="/services/wellgenics" element={<WellGenicsPage />} />
            <Route path="/services/fitgenics" element={<FitGenicsPage />} />
            <Route path="/services/ngs" element={<NGSPage />} />
            <Route path="/services/mlpa" element={<MLPAPage />} />
            <Route path="/services/cma" element={<CMAPage />} />
            <Route path="/services/mind" element={<MINDPage />} />
            <Route path="/services/nipt" element={<NIPTPage />} />
            <Route path="/services/sanger" element={<SangerPage />} />
            <Route path="/services/genetic-counseling" element={<GeneticCounselingPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/research-development" element={<RDPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;