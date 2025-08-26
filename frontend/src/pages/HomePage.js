import React from "react";
import HeroSlider from "../components/HeroSlider";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Pill, Utensils, Dumbbell, Microscope, FlaskConical, Chrome, Bug, Baby, Dna, Star, Play, Award, Users, Shield } from "lucide-react";

const HomePage = () => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "GutGenics",
      description: "Digestive health insights and microbiome analysis",
      link: "/services/gutgenics"
    },
    {
      icon: <Pill className="w-8 h-8" />,
      title: "MediGenics",
      description: "Personalized medication response analysis",
      link: "/services/medigenics"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "WellGenics",
      description: "Lifestyle and nutrition optimization",
      link: "/services/wellgenics"
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "NGS Sequencing",
      description: "Next-Generation Sequencing for comprehensive analysis",
      link: "/services/ngs"
    }
  ];

  const testimonials = [
    {
      name: "Ritvik Patel",
      text: "I was skeptical about genetic testing at first, but Progenics Labs made the process seamless and enlightening. The results were comprehensive and actionable.",
      rating: 5
    },
    {
      name: "Dr. Sarah Johnson",
      text: "The clinical genomics services provided by Progenics are exceptional. Their NGS and MLPA testing helped us provide better patient care.",
      rating: 5
    },
    {
      name: "Amit Sharma",
      text: "WellGenics changed my approach to health and fitness. The personalized recommendations based on my genetics were incredibly helpful.",
      rating: 5
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Genomics Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive genomics solutions for preventive health and clinical diagnostics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {services.map((service, index) => (
              <Link 
                key={index}
                to={service.link}
                className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center text-blue-600 group-hover:text-purple-600 transition-colors">
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Progenics Labs?</h2>
            <p className="text-xl text-gray-600">Leading the future of personalized medicine</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Shield className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">99.9% Accuracy</h3>
              <p className="text-gray-600">Industry-leading accuracy in genetic testing with rigorous quality control</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">15+ Years Experience</h3>
              <p className="text-gray-600">Extensive experience in genomics research and clinical applications</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">50K+ Tests</h3>
              <p className="text-gray-600">Successfully completed thousands of genetic tests across diverse populations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Real experiences from our satisfied customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/reviews"
              className="inline-flex items-center text-blue-600 hover:text-purple-600 font-semibold transition-colors"
            >
              Read More Reviews
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest from Blog */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Research & Insights</h2>
            <p className="text-xl text-gray-600">Stay updated with the latest in genomics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400" 
                alt="Neurodevelopmental Research"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Advancing Neurodevelopmental Disorder Care Through Genomics
                </h3>
                <p className="text-gray-600 mb-4">
                  Integrating genomic insights into clinical care for better patient outcomes.
                </p>
                <Link to="/blog" className="text-blue-600 hover:text-purple-600 font-semibold">
                  Read More
                </Link>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400" 
                alt="Genomic Sequencing"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Impact of Ultra-Rapid Genomic Sequencing
                </h3>
                <p className="text-gray-600 mb-4">
                  Revolutionary approach to genetic disease diagnosis in intensive care.
                </p>
                <Link to="/blog" className="text-blue-600 hover:text-purple-600 font-semibold">
                  Read More
                </Link>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400" 
                alt="Cancer Research"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Microproteins in Cancer Research
                </h3>
                <p className="text-gray-600 mb-4">
                  Exploring therapeutic potential of microproteins in cancer treatment.
                </p>
                <Link to="/blog" className="text-blue-600 hover:text-purple-600 font-semibold">
                  Read More
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              View All Articles
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Unlock Your Genetic Potential?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get started with our comprehensive genomics services and discover what your genes can tell you about your health, wellness, and future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started Today
            </Link>
            <Link
              to="/videos"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;