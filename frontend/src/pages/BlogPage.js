import React, { useState } from "react";
import { Calendar, Clock, User, ArrowRight, Search, Tag } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", name: "All Articles" },
    { id: "research", name: "Research" },
    { id: "health", name: "Health & Wellness" },
    { id: "technology", name: "Technology" },
    { id: "case-studies", name: "Case Studies" }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Advancing Neurodevelopmental Disorder Care Through Genomics",
      excerpt: "Discover how integrating genomic insights into clinical care is revolutionizing the diagnosis and treatment of neurodevelopmental disorders.",
      content: "Full article content about neurodevelopmental disorder care...",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800",
      author: "Dr. Priya Sharma",
      date: "December 15, 2024",
      readTime: "8 min read",
      category: "research",
      tags: ["Genomics", "Neurodevelopment", "Clinical Care"],
      featured: true
    },
    {
      id: 2,
      title: "Impact of Ultra-Rapid Genomic Sequencing in Critical Care",
      excerpt: "Exploring how rapid genomic sequencing is transforming diagnosis and treatment decisions in intensive care units worldwide.",
      content: "Full article content about ultra-rapid genomic sequencing...",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800",
      author: "Dr. Rajesh Kumar",
      date: "December 10, 2024",
      readTime: "12 min read",
      category: "research",
      tags: ["NGS", "Critical Care", "Rapid Diagnosis"],
      featured: false
    },
    {
      id: 3,
      title: "Microproteins in Cancer: Genomic Discoveries and Therapeutic Potential",
      excerpt: "Examining the identification, biological functions, and clinical implications of microproteins in cancer research and treatment.",
      content: "Full article content about microproteins in cancer...",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800",
      author: "Dr. Meera Nair",
      date: "December 5, 2024",
      readTime: "15 min read",
      category: "research",
      tags: ["Cancer Research", "Microproteins", "Therapeutics"],
      featured: false
    },
    {
      id: 4,
      title: "Personalized Nutrition: How Your Genes Influence Your Diet",
      excerpt: "Learn how genetic variations affect nutrient metabolism and how personalized nutrition can optimize your health outcomes.",
      content: "Full article content about personalized nutrition...",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800",
      author: "Dr. Amit Gupta",
      date: "November 28, 2024",
      readTime: "10 min read",
      category: "health",
      tags: ["Nutrition", "Genetics", "Wellness"],
      featured: false
    },
    {
      id: 5,
      title: "The Future of Pharmacogenomics in Indian Healthcare",
      excerpt: "Exploring the potential of pharmacogenomics to revolutionize medication prescribing and reduce adverse drug reactions in India.",
      content: "Full article content about pharmacogenomics...",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800",
      author: "Dr. Sarah Johnson",
      date: "November 20, 2024",
      readTime: "9 min read",
      category: "health",
      tags: ["Pharmacogenomics", "Healthcare", "Precision Medicine"],
      featured: false
    },
    {
      id: 6,
      title: "CRISPR and Gene Editing: Current Applications and Future Possibilities",
      excerpt: "A comprehensive look at CRISPR technology, its current applications in research and medicine, and future therapeutic possibilities.",
      content: "Full article content about CRISPR and gene editing...",
      image: "https://images.unsplash.com/photo-1641903202531-bfa6bf0c6419?w=800",
      author: "Dr. Vikram Singh",
      date: "November 15, 2024",
      readTime: "14 min read",
      category: "technology",
      tags: ["CRISPR", "Gene Editing", "Biotechnology"],
      featured: false
    },
    {
      id: 7,
      title: "Success Story: How Genetic Testing Prevented a Medical Crisis",
      excerpt: "Real-world case study showing how proactive genetic testing identified risk factors and prevented a potentially life-threatening condition.",
      content: "Full article content about the success story...",
      image: "https://images.unsplash.com/photo-1576669801838-1b1c52121e6a?w=800",
      author: "Dr. Anita Sharma",
      date: "November 8, 2024",
      readTime: "6 min read",
      category: "case-studies",
      tags: ["Case Study", "Prevention", "Success Story"],
      featured: false
    },
    {
      id: 8,
      title: "Understanding Hereditary Cancer Syndromes Through Genomic Analysis",
      excerpt: "Deep dive into how genomic analysis helps identify hereditary cancer syndromes and guides preventive care strategies.",
      content: "Full article content about hereditary cancer syndromes...",
      image: "https://images.unsplash.com/photo-1579154204628-0489d1e5c0f2?w=800",
      author: "Dr. Ravi Patel",
      date: "October 30, 2024",
      readTime: "11 min read",
      category: "research",
      tags: ["Cancer Genetics", "Hereditary Syndromes", "Prevention"],
      featured: false
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const recentPosts = filteredPosts.filter(post => !post.featured).slice(0, 6);

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Genomics Blog</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Latest insights, research, and discoveries in the world of genomics and personalized medicine
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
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
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-6">
                    <User className="w-4 h-4 mr-2" />
                    <span className="mr-4">{featuredPost.author}</span>
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="mr-4">{featuredPost.date}</span>
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
                    Read Full Article
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-xl text-gray-600">Stay updated with the latest in genomics research and innovation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <article key={post.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      post.category === 'research' ? 'bg-blue-100 text-blue-800' :
                      post.category === 'health' ? 'bg-green-100 text-green-800' :
                      post.category === 'technology' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {categories.find(cat => cat.id === post.category)?.name || post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <User className="w-4 h-4 mr-1" />
                    <span className="mr-3">{post.author}</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-3">{post.date}</span>
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="text-blue-600 hover:text-purple-600 font-semibold flex items-center">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Subscribe to our newsletter to receive the latest genomics research, health insights, and company updates directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;