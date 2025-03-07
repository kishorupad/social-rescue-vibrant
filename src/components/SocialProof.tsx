
import React from 'react';
import { Users, ShieldCheck, Award, ThumbsUp } from 'lucide-react';
import AnimatedText from './AnimatedText';

const SocialProof: React.FC = () => {
  const stats = [
    { icon: <Users className="h-8 w-8 text-blue-600" />, count: "500+", label: "Accounts Recovered" },
    { icon: <ShieldCheck className="h-8 w-8 text-blue-600" />, count: "98%", label: "Success Rate" },
    { icon: <Award className="h-8 w-8 text-blue-600" />, count: "7+", label: "Years Experience" },
    { icon: <ThumbsUp className="h-8 w-8 text-blue-600" />, count: "24h", label: "Avg. Response Time" }
  ];

  return (
    <section id="trust" className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto">
        <AnimatedText 
          text="Trusted by Hundreds of Users" 
          className="section-heading font-montserrat text-3xl md:text-4xl font-bold text-center mb-4"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105"
              style={{ 
                opacity: 0, 
                animation: 'fade-in 0.5s ease-out forwards', 
                animationDelay: `${200 + (index * 100)}ms` 
              }}
            >
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2 font-montserrat">{stat.count}</h3>
              <p className="text-gray-600 font-roboto">{stat.label}</p>
            </div>
          ))}
        </div>
        
        <div 
          className="bg-white shadow-md rounded-xl p-6 mt-16 max-w-3xl mx-auto border border-blue-100 transition-all duration-300 hover:shadow-lg"
          style={{ 
            opacity: 0, 
            animation: 'fade-in 0.5s ease-out forwards', 
            animationDelay: '600ms' 
          }}
        >
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-50 mr-4">
              <ShieldCheck className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-montserrat">Kishor Upadhyaya - IT Security Professional</h3>
              <p className="text-gray-600 font-roboto">Helping users regain access to hacked social media accounts since 2017</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
