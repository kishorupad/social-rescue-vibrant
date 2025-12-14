
import React from 'react';
import { Shield, Lock, CheckCircle } from 'lucide-react';
import AnimatedText from './AnimatedText';

const TrustSignals: React.FC = () => {
  const trustElements = [
    {
      icon: <Shield className="h-12 w-12 text-cyan-400" />,
      title: "Secure Process",
      description: "Your information is always protected. I follow strict security protocols to ensure your data remains confidential.",
      gradient: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30'
    },
    {
      icon: <Lock className="h-12 w-12 text-purple-400" />,
      title: "Privacy Guaranteed",
      description: "I never share your personal information with third parties. Your privacy is my top priority.",
      gradient: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-500/30'
    },
    {
      icon: <CheckCircle className="h-12 w-12 text-green-400" />,
      title: "Verified Results",
      description: "With hundreds of successful account recoveries, my methods are proven and reliable.",
      gradient: 'from-green-500/20 to-cyan-500/20',
      border: 'border-green-500/30'
    }
  ];

  return (
    <section id="trust-signals" className="section-padding bg-gradient-to-b from-[#1a0a2e] to-[#0a0614]">
      <div className="container mx-auto">
        <AnimatedText 
          text="Why Trust Me With Your Account Recovery" 
          className="section-heading bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
          {trustElements.map((element, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${element.gradient} p-6 rounded-xl shadow-xl border ${element.border} text-center group hover:scale-105 transition-all`}
            >
              <div className="bg-[#0a0614]/50 p-4 rounded-full mb-4 inline-block group-hover:scale-110 transition-transform">
                {element.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{element.title}</h3>
              <p className="text-gray-300">{element.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-cyan-900/30 rounded-xl max-w-4xl mx-auto border border-purple-500/30 shadow-xl shadow-purple-500/10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">Ready to recover your account?</h3>
              <p className="text-gray-300 mb-0">Contact me today for professional assistance.</p>
            </div>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-lg font-medium transition-all shadow-lg shadow-purple-500/30 hover:scale-105"
            >
              Get Help Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
