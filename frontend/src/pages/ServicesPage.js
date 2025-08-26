import React from "react";
import { Link } from "react-router-dom";
import { Heart, Pill, Utensils, Dumbbell, Microscope, FlaskConical, Chrome, Bug, Baby, Dna, ArrowRight, CheckCircle } from "lucide-react";

const ServicesPage = () => {
  const preventiveServices = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "GutGenics",
      description: "Comprehensive digestive health analysis through microbiome sequencing and genetic insights.",
      features: ["Microbiome Analysis", "Digestive Health Insights", "Personalized Recommendations", "Probiotic Guidance"],
      link: "/services/gutgenics",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <Pill className="w-8 h-8" />,
      title: "MediGenics",
      description: "Pharmacogenomics testing to optimize medication selection and dosing based on genetic profile.",
      features: ["Drug Response Analysis", "Dosage Optimization", "Safety Profiling", "Adverse Reaction Prevention"],
      link: "/services/medigenics",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "WellGenics",
      description: "Personalized lifestyle and nutrition recommendations based on genetic predispositions.",
      features: ["Nutrition Analysis", "Lifestyle Guidance", "Supplement Recommendations", "Wellness Planning"],
      link: "/services/wellgenics",
      color: "from-orange-500 to-yellow-500"
    },
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "FitGenics",
      description: "Genetic fitness profiling for optimized exercise routines and performance enhancement.",
      features: ["Exercise Optimization", "Fitness Planning", "Performance Enhancement", "Injury Prevention"],
      link: "/services/fitgenics",
      color: "from-purple-500 to-indigo-500"
    }
  ];

  const clinicalServices = [
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Next-Generation Sequencing (NGS)",
      description: "Advanced sequencing technology for comprehensive genetic analysis and variant detection.",
      features: ["Whole Genome Sequencing", "Exome Sequencing", "Targeted Panels", "Variant Analysis"],
      link: "/services/ngs",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: "MLPA Testing",
      description: "Multiplex Ligation-dependent Probe Amplification for copy number variation detection.",
      features: ["Copy Number Analysis", "Gene Deletions/Duplications", "Syndrome Screening", "High Precision"],
      link: "/services/mlpa",
      color: "from-teal-500 to-green-500"
    },
    {
      icon: <Chrome className="w-8 h-8" />,
      title: "Chromosomal Microarray Analysis",
      description: "High-resolution analysis of chromosomal abnormalities and genetic imbalances.",
      features: ["Chromosome Analysis", "Imbalance Detection", "Syndrome Diagnosis", "CNV Detection"],
      link: "/services/cma",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <Bug className="w-8 h-8" />,
      title: "Microbial Innovation & Discovery",
      description: "Advanced microbial genomics research and pathogen identification services.",
      features: ["Pathogen Identification", "Antibiotic Resistance", "Microbiome Research", "Clinical Applications"],
      link: "/services/mind",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Noninvasive Prenatal Testing",
      description: "Safe and accurate screening for genetic conditions in developing fetuses.",
      features: ["Fetal Screening", "Chromosome Analysis", "Risk Assessment", "Early Detection"],
      link: "/services/nipt",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: <Dna className="w-8 h-8" />,
      title: "Sanger Sequencing",
      description: "Gold standard DNA sequencing method for high-accuracy genetic analysis.",
      features: ["Mutation Detection", "Variant Confirmation", "Quality Control", "Research Applications"],
      link: "/services/sanger",
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Genomics Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive genomics solutions combining preventive health insights with clinical diagnostic excellence
          </p>
        </div>
      </div>

      {/* Preventive Genomics Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Preventive Genomics Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Personalized health insights to optimize your wellness journey and prevent future health issues
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {preventiveServices.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={service.link}
                    className={`inline-flex items-center bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Genomics Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Clinical Genomics Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced diagnostic solutions for clinical applications, research, and precision medicine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinicalServices.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={service.link}
                    className={`inline-flex items-center bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genetic Counseling CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Genetic Counseling Services</h2>
          <p className="text-xl mb-8 max-w-4xl mx-auto">
            Our expert genetic counselors help you understand your genetic makeup and inherited conditions, 
            providing guidance on potential tests, family planning strategies, and health management decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services/genetic-counseling"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Learn More About Genetic Counseling
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;