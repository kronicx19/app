import React from "react";
import { Heart, Pill2, Utensils, Dumbbell, Microscope, FlaskConical, ChromeIcon, Bacteria, Baby, Dna } from "lucide-react";

const Services = () => {
  const preventiveServices = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "GutGenics",
      description: "Provides insights into digestive health, aiding in personalized wellness strategies and optimal gut microbiome balance.",
      features: ["Microbiome Analysis", "Digestive Health Insights", "Personalized Recommendations"]
    },
    {
      icon: <Pill2 className="w-8 h-8" />,
      title: "MediGenics",
      description: "Analyzes how genes affect medication responses to optimize treatment plans and reduce adverse drug reactions.",
      features: ["Drug Response Analysis", "Dosage Optimization", "Safety Profiling"]
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "WellGenics",
      description: "Guides individuals toward ideal lifestyles, personalized diets, and appropriate nutrient supplementation for optimal health.",
      features: ["Nutrition Analysis", "Lifestyle Guidance", "Supplement Recommendations"]
    },
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "FitGenics",
      description: "Focuses on physical, mental, cardiac, and muscular fitness optimization based on genetic predispositions.",
      features: ["Exercise Optimization", "Fitness Planning", "Performance Enhancement"]
    }
  ];

  const clinicalServices = [
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Next-Generation Sequencing (NGS)",
      description: "Advanced sequencing technology for comprehensive genetic analysis and variant detection.",
      features: ["Whole Genome Sequencing", "Exome Sequencing", "Targeted Panels"]
    },
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: "Multiplex Ligation-dependent Probe Amplification (MLPA)",
      description: "Detects copy number variations in specific genes with high precision and reliability.",
      features: ["Copy Number Analysis", "Gene Deletions/Duplications", "Syndrome Screening"]
    },
    {
      icon: <ChromeIcon className="w-8 h-8" />,
      title: "Chromosomal Microarray Analysis (CMA)",
      description: "Identifies chromosomal abnormalities and genetic imbalances at high resolution.",
      features: ["Chromosome Analysis", "Imbalance Detection", "Syndrome Diagnosis"]
    },
    {
      icon: <Bacteria className="w-8 h-8" />,
      title: "Microbial Innovation and Discovery (MIND)",
      description: "Focuses on microbial genomics research and pathogen identification for clinical applications.",
      features: ["Pathogen ID", "Antibiotic Resistance", "Microbiome Research"]
    },
    {
      icon: <Baby className="w-8 h-8" />,
      title: "Noninvasive Prenatal Testing (NIPT)",
      description: "Screens for genetic conditions in fetuses using maternal blood samples with high accuracy.",
      features: ["Fetal Screening", "Chromosome Analysis", "Risk Assessment"]
    },
    {
      icon: <Dna className="w-8 h-8" />,
      title: "Sanger Sequencing",
      description: "Gold standard method for determining the nucleotide sequence of DNA with high accuracy.",
      features: ["Mutation Detection", "Variant Confirmation", "Quality Control"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Genomics Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive genomics solutions for preventive health and clinical diagnostics, 
            powered by cutting-edge technology and scientific expertise.
          </p>
        </div>

        {/* Preventive Genomics Services */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Preventive Genomics Services</h3>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Personalized health insights to optimize your wellness journey
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {preventiveServices.map((service, index) => (
              <div key={index} className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Genomics Services */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Clinical Genomics Services</h3>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Advanced diagnostic solutions for clinical applications and research
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinicalServices.map((service, index) => (
              <div key={index} className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Genetic Counseling CTA */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Genetic Counseling Services</h3>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Our expert genetic counselors help you understand your genetic makeup and inherited conditions, 
            providing guidance on potential tests and family planning strategies.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;