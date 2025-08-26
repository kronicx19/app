import React from "react";
import { CheckCircle, Target, Eye, Award, Users, Microscope, Globe, Heart, Shield, Zap } from "lucide-react";

const AboutPage = () => {
  const achievements = [
    {
      icon: <Award className="w-12 h-12" />,
      title: "Industry Leadership",
      description: "15+ years of excellence in genomics research and clinical applications",
      stats: "Since 2009"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Expert Team",
      description: "World-class geneticists, bioinformaticians, and research scientists",
      stats: "50+ Experts"
    },
    {
      icon: <Microscope className="w-12 h-12" />,
      title: "Cutting-Edge Technology",
      description: "State-of-the-art equipment and advanced sequencing platforms",
      stats: "99.9% Accuracy"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Global Impact",
      description: "Contributing to international genomics research and healthcare advancement",
      stats: "50K+ Tests"
    }
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Precision",
      description: "Delivering highly accurate results with rigorous quality control and validation processes"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Constantly advancing genomics technology and methodologies to stay at the forefront"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Personalization",
      description: "Tailoring solutions to individual genetic profiles and unique health needs"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Integrity",
      description: "Maintaining highest ethical standards in genetic research and patient care"
    }
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      position: "Chief Executive Officer & Founder",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
      bio: "PhD in Molecular Biology with 20+ years experience in genomics research and biotechnology leadership."
    },
    {
      name: "Dr. Priya Sharma",
      position: "Chief Scientific Officer",
      image: "https://images.unsplash.com/photo-1594824475559-33bb76cd1d0b?w=400",
      bio: "Leading geneticist specializing in population genomics and precision medicine applications."
    },
    {
      name: "Dr. Amit Gupta",
      position: "Head of Clinical Genomics",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
      bio: "Board-certified clinical geneticist with expertise in rare disease diagnosis and genetic counseling."
    },
    {
      name: "Dr. Meera Nair",
      position: "Director of Research",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400",
      bio: "Computational biologist leading breakthrough research in cancer genomics and therapeutic development."
    }
  ];

  const milestones = [
    {
      year: "2009",
      title: "Company Founded",
      description: "Established Progenics Labs with a vision to revolutionize personalized medicine"
    },
    {
      year: "2012",
      title: "First Clinical Tests",
      description: "Launched our first clinical genomics services with CLIA certification"
    },
    {
      year: "2015",
      title: "Research Breakthroughs",
      description: "Published landmark research on genetic variants in Indian populations"
    },
    {
      year: "2018",
      title: "Preventive Genomics Launch",
      description: "Introduced consumer genomics products for wellness and prevention"
    },
    {
      year: "2021",
      title: "Technology Innovation",
      description: "Implemented next-generation sequencing and AI-powered analysis"
    },
    {
      year: "2024",
      title: "Global Recognition",
      description: "Achieved international acclaim for contributions to genomics research"
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Progenics Labs</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Leading the future of personalized medicine through innovative genomics solutions and cutting-edge research
          </p>
        </div>
      </div>

      {/* Main Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Text Content */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Transforming Healthcare Through Genomics
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Progenics Laboratories Pvt. Ltd. stands at the forefront of genomics innovation, 
                offering comprehensive services that bridge the gap between genetic research and 
                personalized healthcare. Founded in 2009, our mission is to unlock the potential 
                of genetic information to improve lives and advance medical understanding.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Preventive Genomics</h3>
                    <p className="text-gray-600">
                      Empowering individuals with genetic insights for proactive health management 
                      and lifestyle optimization through our comprehensive wellness tests.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Clinical Diagnostics</h3>
                    <p className="text-gray-600">
                      Providing accurate genetic testing for medical professionals and patients 
                      worldwide with state-of-the-art technology and rigorous quality control.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Research Excellence</h3>
                    <p className="text-gray-600">
                      Contributing to scientific advancement through innovative genomics research 
                      and collaboration with leading institutions worldwide.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <Target className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                  <p className="text-gray-600">
                    To democratize access to genomic insights and enable personalized healthcare 
                    solutions that improve quality of life for individuals and families.
                  </p>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl">
                  <Eye className="w-10 h-10 text-purple-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
                  <p className="text-gray-600">
                    To be the global leader in genomics innovation, setting new standards 
                    for genetic testing accuracy, accessibility, and clinical impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581056771085-3ce30d907416?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxnZW5vbWljcyUyMGxhYm9yYXRvcnl8ZW58MHx8fHwxNzU2MjE3NDg3fDA&ixlib=rb-4.1.0&q=85"
                  alt="Progenics Laboratory"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-blue-600 mb-1">50,000+</div>
                <div className="text-gray-600">Tests Completed</div>
              </div>
              <div className="absolute -top-8 -right-8 bg-white rounded-xl p-6 shadow-xl">
                <div className="text-3xl font-bold text-purple-600 mb-1">99.9%</div>
                <div className="text-gray-600">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Progenics?</h2>
            <p className="text-xl text-gray-600">Excellence in every aspect of genomics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {achievement.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{achievement.description}</p>
                <div className="text-lg font-semibold text-blue-600">{achievement.stats}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex items-start space-x-6 p-8 bg-gray-50 rounded-2xl">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-xl text-gray-600">Visionary leaders driving genomics innovation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{member.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our growth and innovation</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {milestone.year.slice(-2)}
                        </div>
                        <div className="ml-4">
                          <div className="text-lg font-bold text-gray-900">{milestone.title}</div>
                          <div className="text-sm text-gray-500">{milestone.year}</div>
                        </div>
                      </div>
                      <p className="text-gray-600">{milestone.description}</p>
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
          <h2 className="text-3xl font-bold mb-4">Ready to Partner with Us?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Whether you're a healthcare professional, researcher, or individual seeking genetic insights, 
            we're here to support your genomics journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/careers"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;