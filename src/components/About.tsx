
import React from 'react';
import { Shield, Award, CheckCircle, GraduationCap, Globe } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { useLanguage } from '@/contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  
  const stats = [
    { value: '98%', label: t('about.stats.success') },
    { value: '500+', label: t('about.stats.recovered') },
    { value: '7+', label: t('about.stats.experience') },
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-[#0a0614] to-[#1a0a2e]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border border-cyan-500/30">
              <span className="text-sm font-medium text-cyan-400">{t('about.title')}</span>
            </div>
            
            <AnimatedText 
              text="Kishor Upadhyaya" 
              className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            />
            
            <AnimatedText 
              text={t('about.subtitle')} 
              className="text-2xl md:text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400"
            />
            
            <AnimatedText 
              text="I am a seasoned IT professional with over 7 years of experience. My curiosity and dedication to technology began at an early age and have grown into a passionate career."
              className="text-lg text-gray-300 mb-4"
            />
            
            <AnimatedText 
              text="Currently pursuing a Bachelor's degree in Computer Engineering from Nepal Engineering College (NEC), I specialize in helping individuals recover hacked social media accounts and resolving various platform issues."
              className="text-lg text-gray-300 mb-6"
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
                >
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 rounded-3xl transform rotate-3 scale-105 blur-sm"></div>
            <div className="relative bg-gradient-to-br from-[#1a0a2e] to-[#16213e] rounded-3xl shadow-xl shadow-purple-500/20 p-8 border border-purple-500/30">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="text-center p-4"
                  >
                    <div className={`text-4xl font-bold mb-2 ${index === 0 ? 'text-green-400' : index === 1 ? 'text-cyan-400' : 'text-yellow-400'}`}>{stat.value}</div>
                    <div className="text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-6">
                <div 
                  className="flex items-start p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20"
                >
                  <GraduationCap className="h-12 w-12 text-cyan-400 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-white">Education</h3>
                    <p className="text-gray-300">Bachelor's in Computer Engineering, Nepal Engineering College (NEC), Changunarayan, Bhaktapur, Nepal</p>
                  </div>
                </div>
                
                <div 
                  className="flex items-start p-4 rounded-xl bg-gradient-to-r from-pink-500/10 to-orange-500/10 border border-pink-500/20"
                >
                  <Globe className="h-12 w-12 text-pink-400 mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-white">Approach</h3>
                    <p className="text-gray-300">My work is driven by extensive research, keeping up-to-date with cybersecurity and social media policies. Effective communication and cooperation are my primary attributes.</p>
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
