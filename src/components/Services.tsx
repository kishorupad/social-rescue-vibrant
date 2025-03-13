
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Facebook, Instagram, Youtube, MessageSquare, Lock, Search } from 'lucide-react';
import AnimatedText from './AnimatedText';

const services = [
  {
    icon: <Facebook className="h-10 w-10 text-dark-accent" />,
    title: 'Facebook Recovery',
    description: 'Get back access to your hacked or locked Facebook account with expert assistance.',
  },
  {
    icon: <Instagram className="h-10 w-10 text-dark-accent" />,
    title: 'Instagram Recovery',
    description: 'Recover your Instagram account from hackers and regain control of your profile.',
  },
  {
    icon: <Youtube className="h-10 w-10 text-dark-accent" />,
    title: 'YouTube Recovery',
    description: 'Restore access to your YouTube channel and protect your content and subscribers.',
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-dark-accent" />,
    title: 'Social Media Support',
    description: 'Get assistance with various social media issues and platform-specific problems.',
  },
  {
    icon: <Lock className="h-10 w-10 text-dark-accent" />,
    title: 'Security Consultation',
    description: 'Learn how to secure your accounts and prevent future unauthorized access.',
  },
  {
    icon: <Search className="h-10 w-10 text-dark-accent" />,
    title: 'Account Investigation',
    description: 'Professional investigation to determine how your account was compromised.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-dark-secondary to-dark-primary py-24">
      <div className="container mx-auto">
        <AnimatedText 
          text="My Services" 
          className="section-heading text-dark-text"
        />
        <AnimatedText 
          text="Professional assistance for all your social media recovery needs" 
          className="section-subheading text-dark-text/80"
          delay={100}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="glass-card border-0 overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-8px] rounded-xl bg-dark-secondary"
            >
              <CardHeader className="pb-2">
                <div className="w-16 h-16 rounded-full bg-dark-primary flex items-center justify-center mb-4 tech-glow">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold text-dark-text">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-dark-text/80">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
