// components/About.jsx
import React from 'react';
import { portfolioData } from '../data/portfolioData';
// Import your profile image - adjust the path as needed
import profileImage from '../assets/profile.jpg'; // or .png, .webp

const About = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          About Me
        </h2>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image - REPLACE THIS SECTION */}
          <div className="w-full md:w-1/3 flex justify-center">
            {/* Option 1: Using your actual image */}
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img 
                src={profileImage} 
                alt={`${personalInfo.name} - ${personalInfo.title}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* About Content - rest remains the same */}
          <div className="w-full md:w-2/3">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Hello! I'm {personalInfo.name}
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {personalInfo.longBio}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 mr-2">Email:</span>
                <span className="text-gray-600">{personalInfo.email}</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 mr-2">Location:</span>
                <span className="text-gray-600">{personalInfo.location}</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 mr-2">Focus:</span>
                <span className="text-gray-600">Web Development</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 mr-2">Experience:</span>
                <span className="text-gray-600">3+ Years</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <a 
                href="#contact" 
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get In Touch
              </a>
              <a 
                href="/resume.pdf" 
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;