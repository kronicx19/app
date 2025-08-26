import React from "react";
import { Star, Quote, CheckCircle, ThumbsUp, Award } from "lucide-react";

const ReviewsPage = () => {
  const testimonials = [
    {
      name: "Ritvik Patel",
      location: "Mumbai, India",
      service: "WellGenics",
      rating: 5,
      text: "I was skeptical about genetic testing at first, but Progenics Labs made the process seamless and enlightening. The results were not only comprehensive but also actionable—I learned about my metabolism, optimal exercise types, and even sleep patterns. The platform was user-friendly, and I loved how they broke down complex data into practical recommendations. It's like having a blueprint for a healthier life!",
      date: "December 2024",
      verified: true
    },
    {
      name: "Dr. Sarah Johnson",
      location: "Delhi, India",
      service: "NGS Clinical Testing",
      rating: 5,
      text: "As a practicing physician, I've been impressed with the clinical genomics services provided by Progenics Labs. Their NGS and MLPA testing helped us provide better patient care and make more informed treatment decisions. The turnaround time is excellent, and the reports are comprehensive and easy to interpret.",
      date: "November 2024",
      verified: true
    },
    {
      name: "Amit Sharma",
      location: "Bangalore, India",
      service: "FitGenics",
      rating: 5,
      text: "FitGenics completely changed my approach to health and fitness. The personalized recommendations based on my genetics were incredibly helpful. I discovered I respond better to strength training than cardio, and the nutrition suggestions have helped me achieve my fitness goals faster than ever before.",
      date: "November 2024",
      verified: true
    },
    {
      name: "Priya Nair",
      location: "Chennai, India",
      service: "MediGenics",
      rating: 5,
      text: "The pharmacogenomics test was eye-opening. I've had adverse reactions to medications in the past, and MediGenics helped me understand why. Now my doctor can prescribe medications that work better for my genetic profile. It's given me confidence in my treatment plans.",
      date: "October 2024",
      verified: true
    },
    {
      name: "Dr. Raj Gupta",
      location: "Pune, India",
      service: "Genetic Counseling",
      rating: 5,
      text: "The genetic counseling service was exceptional. The counselor was knowledgeable, patient, and helped us understand our family's genetic risks. The session was informative and gave us the tools to make better health decisions for our children.",
      date: "October 2024",
      verified: true
    },
    {
      name: "Meera Krishnan",
      location: "Hyderabad, India",
      service: "GutGenics",
      rating: 5,
      text: "I've struggled with digestive issues for years. GutGenics provided insights into my microbiome that helped me understand the root causes. The personalized diet and probiotic recommendations have significantly improved my digestive health and overall well-being.",
      date: "September 2024",
      verified: true
    },
    {
      name: "Vikram Singh",
      location: "Chandigarh, India",
      service: "WellGenics",
      rating: 4,
      text: "Great service overall. The test was easy to do at home, and the results came back quickly. The recommendations were helpful, though I wish there were more specific supplement suggestions. Customer service was responsive when I had questions.",
      date: "September 2024",
      verified: true
    },
    {
      name: "Dr. Anita Sharma",
      location: "Kolkata, India",
      service: "NIPT Testing",
      rating: 5,
      text: "The NIPT test provided peace of mind during my pregnancy. The process was straightforward, and the results were delivered with clear explanations. The genetic counselor was available to answer all our questions and concerns.",
      date: "August 2024",
      verified: true
    },
    {
      name: "Ravi Kumar",
      location: "Jaipur, India",
      service: "Comprehensive Package",
      rating: 5,
      text: "I opted for multiple tests, and the comprehensive package was excellent value. The integrated report showing how different aspects of my genetics interconnect was fascinating. Highly recommend for anyone serious about personalized health.",
      date: "August 2024",
      verified: true
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Customers" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "98%", label: "Would Recommend" },
    { number: "15+", label: "Years Experience" }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Customer Reviews</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Real experiences from our satisfied customers who have transformed their health through genomics
          </p>
        </div>
      </div>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Verified reviews from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex">{renderStars(testimonial.rating)}</div>
                    {testimonial.verified && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <Quote className="w-8 h-8 text-blue-200" />
                </div>

                {/* Review Text */}
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Customer Info */}
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.location}</div>
                  <div className="text-sm text-blue-600 mt-1">{testimonial.service}</div>
                  <div className="text-xs text-gray-400 mt-2">{testimonial.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Customers Trust Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Verified Results</h3>
              <p className="text-gray-600">99.9% accuracy rate with rigorous quality control and validation processes</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert Team</h3>
              <p className="text-gray-600">World-class geneticists and counselors with 15+ years of experience</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <ThumbsUp className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customer First</h3>
              <p className="text-gray-600">Dedicated support team and comprehensive genetic counseling services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Review Form CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Share Your Experience</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Have you used our services? We'd love to hear about your experience and how genomics has impacted your health journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:reviews@progenicslabs.com"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Write a Review
            </a>
            <a
              href="tel:+15551234363"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsPage;