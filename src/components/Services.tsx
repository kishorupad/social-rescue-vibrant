
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Facebook, Instagram, Youtube, MessageSquare, Lock, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedText from './AnimatedText';
import { useLanguage } from '@/contexts/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: <Facebook className="h-10 w-10 text-blue-400" />,
      title: 'Facebook Recovery',
      description: 'Get back access to your hacked or locked Facebook account with expert assistance.',
      gradient: 'from-blue-500/20 to-purple-500/20',
      border: 'border-blue-500/30',
      titleColor: 'text-blue-400',
      link: '/facebook-recovery-nepal'
    },
    {
      icon: <Instagram className="h-10 w-10 text-pink-400" />,
      title: 'Instagram Recovery',
      description: 'Recover your Instagram account from hackers and regain control of your profile.',
      gradient: 'from-pink-500/20 to-orange-500/20',
      border: 'border-pink-500/30',
      titleColor: 'text-pink-400',
      link: null
    },
    {
      icon: <Youtube className="h-10 w-10 text-red-400" />,
      title: 'YouTube Recovery',
      description: 'Restore access to your YouTube channel and protect your content and subscribers.',
      gradient: 'from-red-500/20 to-pink-500/20',
      border: 'border-red-500/30',
      titleColor: 'text-red-400',
      link: '/youtube-recovery-nepal'
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-green-400" />,
      title: 'Social Media Support',
      description: 'Get assistance with various social media issues and platform-specific problems.',
      gradient: 'from-green-500/20 to-cyan-500/20',
      border: 'border-green-500/30',
      titleColor: 'text-green-400',
      link: null
    },
    {
      icon: <Lock className="h-10 w-10 text-yellow-400" />,
      title: 'Security Consultation',
      description: 'Learn how to secure your accounts and prevent future unauthorized access.',
      gradient: 'from-yellow-500/20 to-orange-500/20',
      border: 'border-yellow-500/30',
      titleColor: 'text-yellow-400',
      link: null
    },
    {
      icon: <Search className="h-10 w-10 text-cyan-400" />,
      title: 'Account Investigation',
      description: 'Professional investigation to determine how your account was compromised.',
      gradient: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30',
      titleColor: 'text-cyan-400',
      link: null
    },
  ];

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-[#0a0614] to-[#1a0a2e]">
      <div className="container mx-auto">
        <AnimatedText 
          text={t('services.title')} 
          className="section-heading bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
        />
        <AnimatedText 
          text={t('services.subtitle')} 
          className="section-subheading text-gray-400"
          delay={100}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service, index) => {
            const CardWrapper = service.link ? Link : 'div';
            const cardProps = service.link ? { to: service.link } : {};
            
            return (
              <CardWrapper key={index} {...cardProps} className={service.link ? 'block' : ''}>
                <Card 
                  className={`bg-gradient-to-br ${service.gradient} backdrop-blur-sm border ${service.border} overflow-hidden transition-all hover:shadow-xl hover:shadow-purple-500/20 hover:translate-y-[-5px] hover:scale-[1.02] group h-full ${service.link ? 'cursor-pointer' : ''}`}
                >
                  <CardHeader>
                    <div className="mb-4 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <CardTitle className={`text-xl font-bold ${service.titleColor}`}>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-gray-300">
                      {service.description}
                    </CardDescription>
                    {service.link && (
                      <div className="mt-4 flex items-center text-sm font-medium text-cyan-400 group-hover:text-cyan-300 transition-colors">
                        <span>Learn More</span>
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
