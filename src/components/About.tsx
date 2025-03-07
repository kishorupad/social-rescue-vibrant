
import React from 'react';
import { Shield, Award, CheckCircle } from 'lucide-react';
import AnimatedText from './AnimatedText';

const About: React.FC = () => {
  const stats = [
    { value: '98%', label: 'Success Rate' },
    { value: '500+', label: 'Accounts Recovered' },
    { value: '24h', label: 'Average Response Time' },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-blue-50 border border-blue-100">
              <span className="text-sm font-medium text-blue-700">About Me</span>
            </div>
            
            <AnimatedText 
              text="IT Professional Specialized in Account Recovery" 
              className="text-3xl md:text-4xl font-bold mb-6"
              animation="slide-in-left"
            />
            
            <AnimatedText 
              text="With years of experience in IT security and social media platforms, I help people regain access to their hacked accounts and provide expert guidance on securing their online presence."
              className="text-lg text-gray-600 mb-6"
              animation="slide-in-left"
              delay={100}
            />
            
            <div className="space-y-4 mb-8">
              {[
                'Specialized knowledge of platform-specific recovery processes',
                'Advanced understanding of social engineering and cyber security',
                'Direct channels to platform support teams',
                'Step-by-step guidance throughout the recovery process',
                'Preventative security measures to protect your accounts'
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start"
                  style={{ 
                    opacity: 0, 
                    animation: 'fade-in 0.5s ease-out forwards', 
                    animationDelay: `${200 + (index * 100)}ms` 
                  }}
                >
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-blue-50 rounded-3xl transform rotate-3 scale-105"></div>
            <div className="relative bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="text-center p-4"
                    style={{ 
                      opacity: 0, 
                      animation: 'fade-in 0.5s ease-out forwards', 
                      animationDelay: `${300 + (index * 150)}ms` 
                    }}
                  >
                    <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-6">
                <div 
                  className="flex items-start p-4 rounded-xl bg-blue-50"
                  style={{ 
                    opacity: 0, 
                    animation: 'fade-in 0.5s ease-out forwards', 
                    animationDelay: '600ms' 
                  }}
                >
                  <Shield className="h-12 w-12 text-blue-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Security Focused</h3>
                    <p className="text-gray-700">Not just recovery, but ensuring your accounts stay protected in the future.</p>
                  </div>
                </div>
                
                <div 
                  className="flex items-start p-4 rounded-xl bg-blue-50"
                  style={{ 
                    opacity: 0, 
                    animation: 'fade-in 0.5s ease-out forwards', 
                    animationDelay: '750ms' 
                  }}
                >
                  <Award className="h-12 w-12 text-blue-600 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Proven Experience</h3>
                    <p className="text-gray-700">Years of successful account recovery across all major social platforms.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
