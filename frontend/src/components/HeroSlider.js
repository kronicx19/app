import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1579154204628-0489d1e5c0f2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxnZW5vbWljcyUyMGxhYm9yYXRvcnl8ZW58MHx8fHwxNzU2MjE5NjgyfDA&ixlib=rb-4.1.0&q=85",
      title: "Unlocking the Secrets of Your DNA",
      subtitle: "Advanced genomics solutions for personalized health, wellness, and clinical insights.",
      cta1: { text: "Explore Our Services", link: "/services" },
      cta2: { text: "Learn More", link: "/about" }
    },
    {
      image: "https://images.unsplash.com/photo-1576669801838-1b1c52121e6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxnZW5vbWljcyUyMGxhYm9yYXRvcnl8ZW58MHx8fHwxNzU2MjE5NjgyfDA&ixlib=rb-4.1.0&q=85",
      title: "Personalized Medicine Through Genomics",
      subtitle: "Discover how your genes affect medication response, nutrition, and wellness.",
      cta1: { text: "View Products", link: "/products" },
      cta2: { text: "Watch Videos", link: "/videos" }
    },
    {
      image: "https://images.unsplash.com/photo-1581056771085-3ce30d907416?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxnZW5vbWljcyUyMGxhYm9yYXRvcnl8ZW58MHx8fHwxNzU2MjE5NjgyfDA&ixlib=rb-4.1.0&q=85",
      title: "Clinical Genomics Excellence",
      subtitle: "State-of-the-art NGS, MLPA, CMA, and other advanced genetic testing services.",
      cta1: { text: "Clinical Services", link: "/services" },
      cta2: { text: "Our Research", link: "/research-development" }
    },
    {
      image: "https://images.unsplash.com/photo-1641903202531-bfa6bf0c6419?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxETkElMjByZXNlYXJjaHxlbnwwfHx8fDE3NTYyMTk2OTB8MA&ixlib=rb-4.1.0&q=85",
      title: "Leading Genomics Research",
      subtitle: "Pioneering research in neurodevelopmental disorders, cancer genomics, and precision medicine.",
      cta1: { text: "Research & Development", link: "/research-development" },
      cta2: { text: "Join Our Team", link: "/careers" }
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            index === currentSlide ? 'translate-x-0' : 
            index < currentSlide ? '-translate-x-full' : 'translate-x-full'
          }`}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/80"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                {slide.title.split(" ").map((word, wordIndex) => (
                  <span key={wordIndex}>
                    {wordIndex === Math.floor(slide.title.split(" ").length / 2) ? (
                      <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        {word}
                      </span>
                    ) : (
                      word
                    )}
                    {wordIndex < slide.title.split(" ").length - 1 && " "}
                  </span>
                ))}
              </h1>

              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link
                  to={slide.cta1.link}
                  className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
                >
                  <span>{slide.cta1.text}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  to={slide.cta2.link}
                  className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 border border-white/20"
                >
                  <Play className="w-5 h-5" />
                  <span>{slide.cta2.text}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all duration-300"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all duration-300"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/20 backdrop-blur-sm py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1">99.9%</div>
              <div className="text-sm text-gray-300">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1">15+</div>
              <div className="text-sm text-gray-300">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold mb-1">50K+</div>
              <div className="text-sm text-gray-300">Tests Completed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;