import React, { useState } from "react";
import { Play, Calendar, Clock, User, Eye } from "lucide-react";

const VideosPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Videos" },
    { id: "educational", name: "Educational" },
    { id: "testimonials", name: "Testimonials" },
    { id: "research", name: "Research" },
    { id: "products", name: "Products" }
  ];

  const videos = [
    {
      id: 1,
      title: "Understanding Your Genetic Code: An Introduction to Genomics",
      description: "Learn the basics of genomics and how your DNA influences your health, wellness, and medical treatments.",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600",
      duration: "8:45",
      views: "15.2K",
      date: "Dec 15, 2024",
      category: "educational",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 2,
      title: "Ritvik's WellGenics Journey: From Skeptic to Believer",
      description: "Customer testimonial: How WellGenics transformed Ritvik's approach to health and fitness through personalized genetic insights.",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
      duration: "6:32",
      views: "8.7K",
      date: "Dec 10, 2024",
      category: "testimonials",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 3,
      title: "The Science Behind Next-Generation Sequencing",
      description: "Deep dive into NGS technology and how it enables comprehensive genetic analysis for clinical and research applications.",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600",
      duration: "12:18",
      views: "22.5K",
      date: "Dec 5, 2024",
      category: "research",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 4,
      title: "MediGenics: Personalized Medicine Through Pharmacogenomics",
      description: "Discover how MediGenics analyzes your genetic profile to optimize medication selection and reduce adverse drug reactions.",
      thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600",
      duration: "10:15",
      views: "18.9K",
      date: "Nov 28, 2024",
      category: "products",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 5,
      title: "Dr. Sarah Johnson on Clinical Genomics Excellence",
      description: "Healthcare professional shares her experience with Progenics' clinical genomics services and their impact on patient care.",
      thumbnail: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600",
      duration: "7:22",
      views: "12.3K",
      date: "Nov 20, 2024",
      category: "testimonials",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 6,
      title: "Breakthrough Research: Congenital Hearing Loss Genetics",
      description: "Learn about our groundbreaking research in identifying genetic variants responsible for congenital hearing loss in Indian populations.",
      thumbnail: "https://images.unsplash.com/photo-1641903202531-bfa6bf0c6419?w=600",
      duration: "15:30",
      views: "9.8K",
      date: "Nov 15, 2024",
      category: "research",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 7,
      title: "GutGenics: Unlocking the Secrets of Your Microbiome",
      description: "Comprehensive overview of how GutGenics analyzes your gut microbiome to provide personalized digestive health insights.",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600",
      duration: "9:45",
      views: "14.6K",
      date: "Nov 8, 2024",
      category: "products",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 8,
      title: "The Future of Personalized Medicine",
      description: "Explore how genomics is revolutionizing healthcare and what the future holds for personalized medicine and precision health.",
      thumbnail: "https://images.unsplash.com/photo-1576669801838-1b1c52121e6a?w=600",
      duration: "13:20",
      views: "28.4K",
      date: "Oct 30, 2024",
      category: "educational",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    },
    {
      id: 9,
      title: "FitGenics Success Story: Amit's Fitness Transformation",
      description: "Customer testimonial showcasing how FitGenics genetic insights helped optimize workout routines and achieve fitness goals.",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
      duration: "5:58",
      views: "11.2K",
      date: "Oct 25, 2024",
      category: "testimonials",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with actual video
    }
  ];

  const filteredVideos = selectedCategory === "all" 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Educational Videos</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Learn about genomics, see customer success stories, and discover the science behind our genetic testing services
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Video */}
      {selectedVideo && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedVideo.title}</h2>
                <p className="text-gray-600 mb-4">{selectedVideo.description}</p>
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    {selectedVideo.views} views
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {selectedVideo.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {selectedVideo.duration}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Videos Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video) => (
              <div key={video.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div 
                  className="relative cursor-pointer group"
                  onClick={() => setSelectedVideo(video)}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-blue-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {video.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {video.views}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {video.date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Stay Updated with Latest Videos</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Subscribe to our YouTube channel to get notified about new educational content, research updates, and customer success stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://youtube.com/@progenicslabs"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Subscribe on YouTube
            </a>
            <a
              href="mailto:info@progenicslabs.com"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VideosPage;