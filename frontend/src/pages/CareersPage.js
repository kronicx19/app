import React from "react";
import { MapPin, Clock, Users, Briefcase, Heart, ArrowRight, CheckCircle, Award, Coffee, Zap } from "lucide-react";

const CareersPage = () => {
  const openPositions = [
    {
      id: 1,
      title: "Product Designer & Developer (Mid-Level) - Nutraceutical Products",
      department: "Product Development",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Join our team to develop innovative nutraceutical products that bridge genomics and nutrition. Collaborate with cross-functional teams and ensure compliance with regulatory standards.",
      requirements: [
        "Bachelor's degree in Food Science, Nutrition, or related field",
        "3-5 years experience in nutraceutical product development",
        "Knowledge of regulatory requirements for dietary supplements",
        "Experience with product formulation and testing",
        "Strong project management skills"
      ],
      responsibilities: [
        "Design and develop innovative nutraceutical products",
        "Collaborate with research and marketing teams",
        "Ensure regulatory compliance and quality standards",
        "Conduct market research and competitive analysis",
        "Manage product development timelines and budgets"
      ]
    },
    {
      id: 2,
      title: "Senior Bioinformatician",
      department: "Research & Development",
      location: "Hyderabad, India",
      type: "Full-time",
      experience: "5-8 years",
      description: "Lead bioinformatics analysis for genomic research projects. Develop computational pipelines and interpret complex genomic data to drive scientific discoveries.",
      requirements: [
        "PhD in Bioinformatics, Computational Biology, or related field",
        "5+ years experience in genomic data analysis",
        "Proficiency in Python, R, and bioinformatics tools",
        "Experience with NGS data analysis pipelines",
        "Strong statistical and analytical skills"
      ],
      responsibilities: [
        "Develop and maintain bioinformatics pipelines",
        "Analyze large-scale genomic datasets",
        "Collaborate with wet-lab scientists",
        "Publish research findings in peer-reviewed journals",
        "Mentor junior bioinformaticians"
      ]
    },
    {
      id: 3,
      title: "Clinical Genetic Counselor",
      department: "Clinical Services",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "2-4 years",
      description: "Provide genetic counseling services to patients and families. Interpret genetic test results and guide patients through complex genetic information.",
      requirements: [
        "Master's degree in Genetic Counseling",
        "Board certification in genetic counseling",
        "2+ years clinical experience",
        "Excellent communication and empathy skills",
        "Knowledge of medical genetics and genomics"
      ],
      responsibilities: [
        "Conduct genetic counseling sessions",
        "Interpret and explain genetic test results",
        "Provide risk assessment and family planning guidance",
        "Collaborate with healthcare providers",
        "Maintain detailed patient records"
      ]
    },
    {
      id: 4,
      title: "Quality Assurance Specialist",
      department: "Laboratory Operations",
      location: "Chennai, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Ensure the highest quality standards in our genomic testing laboratory. Implement quality control procedures and maintain regulatory compliance.",
      requirements: [
        "Bachelor's degree in Life Sciences or related field",
        "3+ years experience in laboratory quality assurance",
        "Knowledge of CLIA, CAP, and ISO 15189 standards",
        "Experience with quality management systems",
        "Strong attention to detail and analytical skills"
      ],
      responsibilities: [
        "Develop and implement quality control procedures",
        "Conduct laboratory audits and inspections",
        "Ensure regulatory compliance",
        "Train laboratory staff on quality procedures",
        "Investigate and resolve quality issues"
      ]
    },
    {
      id: 5,
      title: "Data Scientist - Genomics",
      department: "Data Science",
      location: "Pune, India",
      type: "Full-time",
      experience: "4-6 years",
      description: "Apply machine learning and statistical methods to genomic data. Develop predictive models and data-driven insights for personalized medicine.",
      requirements: [
        "Master's or PhD in Data Science, Statistics, or related field",
        "4+ years experience in data science and machine learning",
        "Experience with genomic data and bioinformatics",
        "Proficiency in Python, R, and ML frameworks",
        "Strong statistical and mathematical background"
      ],
      responsibilities: [
        "Develop machine learning models for genomic data",
        "Perform statistical analysis and hypothesis testing",
        "Create data visualization and reporting tools",
        "Collaborate with research and product teams",
        "Publish findings in scientific journals"
      ]
    },
    {
      id: 6,
      title: "Marketing Manager - Digital Health",
      department: "Marketing",
      location: "Delhi, India",
      type: "Full-time",
      experience: "5-7 years",
      description: "Lead marketing initiatives for our genomics products and services. Develop comprehensive marketing strategies to reach healthcare professionals and consumers.",
      requirements: [
        "Master's degree in Marketing, Business, or related field",
        "5+ years experience in healthcare or biotech marketing",
        "Digital marketing expertise and analytics skills",
        "Experience with B2B and B2C marketing strategies",
        "Strong communication and leadership skills"
      ],
      responsibilities: [
        "Develop and execute marketing strategies",
        "Manage digital marketing campaigns",
        "Create educational content and materials",
        "Analyze market trends and customer insights",
        "Collaborate with sales and product teams"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, free genetic testing, wellness programs, and mental health support"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Professional Growth",
      description: "Continuous learning opportunities, conference attendance, certification reimbursement, and career advancement"
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Work-Life Balance",
      description: "Flexible working hours, remote work options, generous PTO, and family-friendly policies"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation Culture",
      description: "Cutting-edge research projects, collaboration with leading scientists, and impact on healthcare"
    }
  ];

  const values = [
    "Scientific Excellence",
    "Patient-Centric Care",
    "Innovation & Discovery",
    "Ethical Responsibility",
    "Collaborative Spirit",
    "Continuous Learning"
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Be part of the genomics revolution and help shape the future of personalized medicine
          </p>
        </div>
      </div>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Progenics Labs?</h2>
            <p className="text-xl text-gray-600">Join a team that's revolutionizing healthcare through genomics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                  <span className="text-lg font-bold">{value[0]}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next career opportunity with us</p>
          </div>

          <div className="space-y-8">
            {openPositions.map((position) => (
              <div key={position.id} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col lg:flex-row justify-between items-start mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{position.title}</h3>
                    <p className="text-gray-600 mb-4">{position.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-2" />
                        {position.department}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {position.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {position.type}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        {position.experience}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
                      Apply Now
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Requirements:</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((req, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Responsibilities:</h4>
                    <ul className="space-y-2">
                      {position.responsibilities.map((resp, index) => (
                        <li key={index} className="flex items-start">
                          <ArrowRight className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Process</h2>
            <p className="text-xl text-gray-600">Our straightforward hiring process</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Apply Online</h3>
              <p className="text-gray-600">Submit your application and resume through our online portal</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Initial Screening</h3>
              <p className="text-gray-600">HR team reviews your application and conducts initial screening</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical Interview</h3>
              <p className="text-gray-600">Meet with our technical team and showcase your expertise</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Final Interview</h3>
              <p className="text-gray-600">Final discussion with leadership team and offer decision</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join our mission to revolutionize healthcare through genomics. Be part of a team that's making a real difference in people's lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:careers@progenicslabs.com"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Send Us Your Resume
            </a>
            <a
              href="mailto:hr@progenicslabs.com"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Ask Questions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;