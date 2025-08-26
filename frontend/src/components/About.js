import React from "react";
import { CheckCircle, Target, Eye, Award, Users, Microscope } from "lucide-react";

const About = () => {
  const achievements = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Industry Leadership",
      description: "15+ years of excellence in genomics research and clinical applications"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Team",
      description: "World-class geneticists, bioinformaticians, and research scientists"
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Cutting-Edge Technology",
      description: "State-of-the-art equipment and advanced sequencing platforms"
    }
  ];

  const values = [
    {
      title: "Precision",
      description: "Delivering highly accurate results with rigorous quality control"
    },
    {
      title: "Innovation",
      description: "Constantly advancing genomics technology and methodologies"
    },
    {
      title: "Personalization",
      description: "Tailoring solutions to individual genetic profiles and needs"
    },
    {
      title: "Integrity",
      description: "Maintaining highest ethical standards in genetic research and testing"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Progenics Laboratories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading the future of personalized medicine through innovative genomics solutions
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Text Content */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Transforming Healthcare Through Genomics
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Progenics Laboratories Pvt. Ltd. is at the forefront of genomics innovation, 
              offering comprehensive services that bridge the gap between genetic research and 
              personalized healthcare. Our mission is to unlock the potential of genetic 
              information to improve lives and advance medical understanding.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-600">
                  <strong>Preventive Genomics:</strong> Empowering individuals with genetic insights 
                  for proactive health management and lifestyle optimization.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-600">
                  <strong>Clinical Diagnostics:</strong> Providing accurate genetic testing for 
                  medical professionals and patients worldwide.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-600">
                  <strong>Research Excellence:</strong> Contributing to scientific advancement 
                  through innovative genomics research and collaboration.
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-50 p-6 rounded-lg">
                <Target className="w-8 h-8 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h4>
                <p className="text-gray-600">
                  To democratize access to genomic insights and enable personalized healthcare 
                  solutions that improve quality of life for individuals and families.
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <Eye className="w-8 h-8 text-purple-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h4>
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

        {/* Achievements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Why Choose Progenics?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform">
                  {achievement.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{achievement.title}</h4>
                <p className="text-gray-600 leading-relaxed">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-gray-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                  <span className="text-2xl font-bold">{value.title[0]}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;