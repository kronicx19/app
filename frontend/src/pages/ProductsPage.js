import React from "react";
import { Link } from "react-router-dom";
import { Heart, Pill, Utensils, Shield, CheckCircle, Star, ArrowRight, Download, Package } from "lucide-react";

const ProductsPage = () => {
  const products = [
    {
      name: "WellGenics",
      subtitle: "Comprehensive Wellness Test",
      price: "₹12,999",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500",
      description: "A comprehensive wellness test offering insights into nutrition, metabolism, heart health, immunity, brain function, and gut health.",
      features: [
        "Nutrition & Metabolism Analysis",
        "Heart Health Assessment", 
        "Immunity Profiling",
        "Brain Function Insights",
        "Gut Health Analysis",
        "Personalized Recommendations",
        "Lifestyle Optimization",
        "Supplement Guidance"
      ],
      benefits: [
        "Personalized diet plans based on genetics",
        "Optimized exercise recommendations",
        "Targeted supplement suggestions",
        "Risk assessment for common conditions",
        "Improved overall wellness"
      ],
      link: "/services/wellgenics",
      color: "from-green-500 to-emerald-500",
      popular: true
    },
    {
      name: "MediGenics",
      subtitle: "Pharmacogenomics Test",
      price: "₹8,999",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500",
      description: "A pharmacogenomics test that analyzes genetic profiles to predict responses to various medications, optimizing treatment efficacy.",
      features: [
        "Drug Response Analysis",
        "Dosage Optimization",
        "Adverse Reaction Prevention",
        "Metabolism Profiling",
        "Safety Assessment",
        "Personalized Prescriptions",
        "Treatment Efficacy",
        "Side Effect Minimization"
      ],
      benefits: [
        "Reduced adverse drug reactions",
        "Optimized medication dosing",
        "Improved treatment outcomes",
        "Personalized therapy selection",
        "Enhanced patient safety"
      ],
      link: "/services/medigenics",
      color: "from-blue-500 to-cyan-500",
      popular: false
    },
    {
      name: "GutGenics",
      subtitle: "Digestive Health Test",
      price: "₹9,999",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
      description: "Comprehensive digestive health analysis through microbiome sequencing and genetic insights for optimal gut health.",
      features: [
        "Microbiome Analysis",
        "Digestive Health Insights",
        "Probiotic Recommendations",
        "Food Sensitivity Testing",
        "Gut-Brain Connection",
        "Inflammation Assessment",
        "Personalized Diet Plans",
        "Supplement Guidance"
      ],
      benefits: [
        "Improved digestive health",
        "Better nutrient absorption",
        "Reduced inflammation",
        "Enhanced immune function",
        "Personalized gut health plan"
      ],
      link: "/services/gutgenics",
      color: "from-orange-500 to-red-500",
      popular: false
    },
    {
      name: "FitGenics",
      subtitle: "Fitness Optimization Test",
      price: "₹7,999",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
      description: "Genetic fitness profiling for optimized exercise routines, performance enhancement, and injury prevention.",
      features: [
        "Exercise Response Analysis",
        "Muscle Fiber Composition",
        "Recovery Time Assessment",
        "Injury Risk Evaluation",
        "Cardio vs Strength Training",
        "Performance Optimization",
        "Nutrition for Athletes",
        "Training Personalization"
      ],
      benefits: [
        "Optimized workout routines",
        "Enhanced athletic performance",
        "Reduced injury risk",
        "Faster recovery times",
        "Personalized fitness plans"
      ],
      link: "/services/fitgenics",
      color: "from-purple-500 to-pink-500",
      popular: false
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Products</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive genetic testing products designed to unlock your personal health insights and optimize your wellness journey
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                {product.popular && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-center py-2 font-semibold">
                    <Star className="w-4 h-4 inline mr-2" />
                    Most Popular
                  </div>
                )}
                
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2">
                    <Package className={`w-6 h-6 bg-gradient-to-r ${product.color} bg-clip-text text-transparent`} />
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h3>
                      <p className="text-gray-600">{product.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{product.price}</div>
                      <div className="text-sm text-gray-500">One-time test</div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">What's Included:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {product.features.slice(0, 6).map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    {product.features.length > 6 && (
                      <div className="text-sm text-gray-500 mt-2">
                        +{product.features.length - 6} more features
                      </div>
                    )}
                  </div>

                  {/* Benefits */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {product.benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="flex items-center">
                          <Shield className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to={product.link}
                      className={`flex-1 bg-gradient-to-r ${product.color} text-white px-6 py-3 rounded-lg font-semibold text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                    >
                      Learn More
                    </Link>
                    <Link
                      to="/contact"
                      className="flex-1 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold text-center hover:bg-gray-200 transition-colors"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple steps to unlock your genetic insights</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Order Your Kit</h3>
              <p className="text-gray-600">Choose your genetic test and receive your collection kit at home</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Collect Sample</h3>
              <p className="text-gray-600">Simple saliva collection that takes just a few minutes</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lab Analysis</h3>
              <p className="text-gray-600">Our experts analyze your DNA using advanced genomic technologies</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Results</h3>
              <p className="text-gray-600">Receive comprehensive, actionable insights in 2-3 weeks</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How accurate are the genetic tests?</h3>
              <p className="text-gray-600">Our tests maintain a 99.9% accuracy rate using state-of-the-art sequencing technology and rigorous quality control processes.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How long does it take to get results?</h3>
              <p className="text-gray-600">Results are typically available within 2-3 weeks after we receive your sample at our laboratory.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is my genetic data secure?</h3>
              <p className="text-gray-600">Yes, we use industry-leading security measures to protect your genetic information and never share your data without explicit consent.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I download my raw genetic data?</h3>
              <p className="text-gray-600">Yes, you can download your raw genetic data and reports through our secure online portal at any time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Genetic Journey?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Choose the test that's right for you and discover personalized insights that can transform your health and wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Order Your Test Today
            </Link>
            <Link
              to="/services/genetic-counseling"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Speak with a Counselor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;