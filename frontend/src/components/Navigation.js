import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Dna, ChevronDown } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const services = [
    { name: "All Services", path: "/services" },
    { divider: true },
    { name: "Preventive Genomics", header: true },
    { name: "GutGenics", path: "/services/gutgenics" },
    { name: "MediGenics", path: "/services/medigenics" },
    { name: "WellGenics", path: "/services/wellgenics" },
    { name: "FitGenics", path: "/services/fitgenics" },
    { divider: true },
    { name: "Clinical Genomics", header: true },
    { name: "NGS Sequencing", path: "/services/ngs" },
    { name: "MLPA Testing", path: "/services/mlpa" },
    { name: "CMA Analysis", path: "/services/cma" },
    { name: "MIND Research", path: "/services/mind" },
    { name: "NIPT Testing", path: "/services/nipt" },
    { name: "Sanger Sequencing", path: "/services/sanger" },
    { divider: true },
    { name: "Genetic Counseling", path: "/services/genetic-counseling" }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Dna className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Progenics Labs</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 ${
                    location.pathname.startsWith("/services")
                      ? "text-blue-600 bg-blue-50" 
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {isServicesOpen && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    {services.map((service, index) => {
                      if (service.divider) {
                        return <hr key={index} className="my-2 border-gray-200" />;
                      }
                      if (service.header) {
                        return (
                          <div key={index} className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            {service.name}
                          </div>
                        );
                      }
                      return (
                        <Link
                          key={index}
                          to={service.path}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          {service.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/products"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/products") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Products
              </Link>

              <Link
                to="/research-development"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/research-development") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                R&D
              </Link>

              <Link
                to="/about"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/about") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                About
              </Link>

              <Link
                to="/reviews"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/reviews") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Reviews
              </Link>

              <Link
                to="/videos"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/videos") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Videos
              </Link>

              <Link
                to="/blog"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/blog") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Blog
              </Link>

              <Link
                to="/careers"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/careers") 
                    ? "text-blue-600 bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Careers
              </Link>

              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/products"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/research-development"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                R&D
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/reviews"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Reviews
              </Link>
              <Link
                to="/videos"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Videos
              </Link>
              <Link
                to="/blog"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/careers"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Careers
              </Link>
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;