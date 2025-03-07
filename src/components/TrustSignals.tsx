
import React from 'react';
import { Shield, Lock, CheckCircle } from 'lucide-react';
import AnimatedText from './AnimatedText';

const TrustSignals: React.FC = () => {
  const trustElements = [
    {
      icon: <Shield className="h-12 w-12 text-blue-600" />,
      title: "Secure Process",
      description: "Your information is always protected. I follow strict security protocols to ensure your data remains confidential."
    },
    {
      icon: <Lock className="h-12 w-12 text-blue-600" />,
      title: "Privacy Guaranteed",
      description: "I never share your personal information with third parties. Your privacy is my top priority."
    },
    {
      icon: <CheckCircle className="h-12 w-12 text-blue-600" />,
      title: "Verified Results",
      description: "With hundreds of successful account recoveries, my methods are proven and reliable."
    }
  ];

  return (
    <section id="trust-signals" className="section-padding bg-white">
      <div className="container mx-auto">
        <AnimatedText 
          text="Why Trust Me With Your Account Recovery" 
          className="section-heading"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
          {trustElements.map((element, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm border border-blue-100 flex flex-col items-center text-center"
              style={{ 
                opacity: 0, 
                animation: 'fade-in 0.5s ease-out forwards', 
                animationDelay: `${200 + (index * 150)}ms` 
              }}
            >
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                {element.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{element.title}</h3>
              <p className="text-gray-600">{element.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-blue-50 rounded-xl max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Ready to recover your account?</h3>
              <p className="text-gray-600 mb-0">Contact me today for professional assistance.</p>
            </div>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-medium transition-colors">
              Get Help Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
