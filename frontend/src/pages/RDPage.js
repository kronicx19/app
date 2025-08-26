import React from "react";
import { Microscope, Dna, Heart, Users, Globe, Award, ArrowRight, CheckCircle, Calendar, FileText } from "lucide-react";

const RDPage = () => {
  const researchAreas = [
    {
      icon: <Dna className="w-12 h-12" />,
      title: "Unveiling the Genetic Basis of Congenital Hearing Loss",
      description: "Identifying genetic variants responsible for congenital hearing loss in Indian populations to improve diagnosis and treatment outcomes.",
      focus: ["Genetic variant identification", "Population-specific research", "Clinical applications", "Preventive strategies"],
      status: "Ongoing",
      publications: 8,
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Advancing Women's Health Through Genomics",
      description: "Comprehensive genetic insights into breast and cervical cancers across diverse Indian populations for better prevention and treatment.",
      focus: ["Cancer genomics", "Women's health", "Population diversity", "Precision medicine"],
      status: "Active",
      publications: 12,
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Sustainable Aquaculture Through Microbial Dynamics",
      description: "Exploring microbial dynamics to enhance disease resistance and promote environmental stewardship in aquaculture systems.",
      focus: ["Microbial genomics", "Aquaculture sustainability", "Disease resistance", "Environmental protection"],
      status: "Ongoing",
      publications: 6,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Microscope className="w-12 h-12" />,
      title: "Neurodevelopmental Disorders Genomics",
      description: "Advanced research into the genetic basis of neurodevelopmental disorders to improve early diagnosis and intervention strategies.",
      focus: ["Neurodevelopment", "Early diagnosis", "Intervention strategies", "Family counseling"],
      status: "Expanding",
      publications: 15,
      color: "from-purple-500 to-indigo-500"
    }
  ];

  const recentPublications = [
    {
      title: "Genetic Architecture of Congenital Hearing Loss in South Asian Populations",
      journal: "Nature Genetics",
      date: "December 2024",
      authors: "Sharma P., Kumar R., Nair M., et al.",
      impact: "High Impact",
      abstract: "Comprehensive analysis of genetic variants associated with congenital hearing loss across diverse South Asian populations..."
    },
    {
      title: "Pharmacogenomics in Indian Healthcare: Current Status and Future Directions",
      journal: "Genomic Medicine",
      date: "November 2024",
      authors: "Gupta A., Patel R., Singh V., et al.",
      impact: "Medium Impact",
      abstract: "Review of pharmacogenomics implementation in Indian healthcare systems and recommendations for advancement..."
    },
    {
      title: "Microbiome Dynamics in Sustainable Aquaculture Systems",
      journal: "Environmental Microbiology",
      date: "October 2024",
      authors: "Krishnan M., Sharma A., Kumar S., et al.",
      impact: "High Impact",
      abstract: "Investigation of microbial community structures and their role in sustainable aquaculture practices..."
    },
    {
      title: "BRCA Mutations in Indian Women: A Population-Based Study",
      journal: "Journal of Medical Genetics",
      date: "September 2024",
      authors: "Nair P., Johnson S., Patel V., et al.",
      impact: "High Impact",
      abstract: "Large-scale population study of BRCA mutations in Indian women and their clinical implications..."
    }
  ];

  const collaborations = [
    {
      name: "Indian Institute of Science (IISc), Bangalore",
      type: "Academic Partnership",
      focus: "Bioinformatics and Computational Biology"
    },
    {
      name: "All India Institute of Medical Sciences (AIIMS), Delhi",
      type: "Clinical Collaboration",
      focus: "Clinical Genomics and Patient Care"
    },
    {
      name: "Council of Scientific and Industrial Research (CSIR)",
      type: "Research Collaboration",
      focus: "Genomics Technology Development"
    },
    {
      name: "International Genomics Consortium",
      type: "Global Partnership",
      focus: "Population Genomics Studies"
    }
  ];

  const achievements = [
    {
      year: "2024",
      achievement: "Breakthrough Discovery in Congenital Hearing Loss Genetics",
      description: "Identified novel genetic variants specific to Indian populations"
    },
    {
      year: "2023",
      achievement: "Excellence in Women's Health Genomics Research",
      description: "Published landmark study on BRCA mutations in diverse populations"
    },
    {
      year: "2022",
      achievement: "Innovation in Sustainable Aquaculture",
      description: "Developed microbiome-based solutions for disease resistance"
    },
    {
      year: "2021",
      achievement: "Pharmacogenomics Implementation Award",
      description: "Recognized for advancing personalized medicine in India"
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Research & Development</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Pioneering genomics research to advance human health and transform medical care through innovative discoveries
          </p>
        </div>
      </div>

      {/* Research Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Research Focus</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading groundbreaking research in genomics to address critical health challenges and improve patient outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {researchAreas.map((area, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <div className={`w-20 h-20 bg-gradient-to-r ${area.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                  {area.icon}
                </div>
                
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 flex-1">{area.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ml-4 ${
                    area.status === 'Active' ? 'bg-green-100 text-green-800' :
                    area.status === 'Ongoing' ? 'bg-blue-100 text-blue-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {area.status}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{area.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Focus Areas:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {area.focus.map((item, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <FileText className="w-4 h-4 mr-2" />
                    <span>{area.publications} publications</span>
                  </div>
                  <button className={`bg-gradient-to-r ${area.color} text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all`}>
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Publications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recent Publications</h2>
            <p className="text-xl text-gray-600">Latest research contributions to the scientific community</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {recentPublications.map((pub, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    pub.impact === 'High Impact' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {pub.impact}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    {pub.date}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pub.title}</h3>
                <p className="text-blue-600 font-medium mb-2">{pub.journal}</p>
                <p className="text-gray-600 text-sm mb-4">{pub.authors}</p>
                <p className="text-gray-700 text-sm leading-relaxed">{pub.abstract}</p>
                
                <button className="mt-4 text-blue-600 hover:text-purple-600 font-semibold flex items-center">
                  Read Full Paper
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Collaborations</h2>
            <p className="text-xl text-gray-600">Strategic partnerships driving innovation in genomics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collaborations.map((collab, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 flex-1">{collab.name}</h3>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium ml-4">
                    {collab.type}
                  </span>
                </div>
                <p className="text-gray-600">{collab.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Milestones</h2>
            <p className="text-xl text-gray-600">Key achievements in our research journey</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
            
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {achievement.year.slice(-2)}
                        </div>
                        <div className="ml-4">
                          <div className="text-lg font-bold text-gray-900">{achievement.achievement}</div>
                          <div className="text-sm text-gray-500">{achievement.year}</div>
                        </div>
                      </div>
                      <p className="text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Collaborate with Us</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Interested in collaborating on groundbreaking genomics research? We welcome partnerships with academic institutions, healthcare organizations, and research groups.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:research@progenicslabs.com"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start a Collaboration
            </a>
            <a
              href="mailto:publications@progenicslabs.com"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Request Publications
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RDPage;