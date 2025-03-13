
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from 'lucide-react';
import AnimatedText from './AnimatedText';

const Hero: React.FC = () => {
  return (
    <section 
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden border-dark-accent border-t-4 bg-gradient-to-b from-dark-primary to-dark-secondary"
    >
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-dark-secondary border border-dark-highlight/30 shadow-sm tech-glow">
            <ShieldCheck className="h-4 w-4 text-dark-highlight mr-2" />
            <span className="text-sm font-medium text-dark-text">Professional Account Recovery</span>
          </div>
          
          <AnimatedText 
            text="Recover Your Hacked Social Media Accounts" 
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-montserrat text-dark-text"
          />
          
          <AnimatedText 
            text="IT professional with over 7 years of experience helping clients recover hacked Facebook, Instagram, YouTube accounts and other social media platforms with a proven track record of success."
            className="text-xl text-dark-text/80 max-w-2xl mx-auto mb-8 font-roboto"
            delay={200}
          />
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button 
              className="bg-dark-accent hover:bg-dark-accent/90 hover:scale-105 transition-all px-6 py-6 text-lg shadow-lg text-dark-primary font-semibold tech-glow"
              size="lg"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Help Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              className="border-dark-highlight hover:bg-dark-secondary text-dark-highlight hover:text-dark-highlight hover:scale-105 transition-all px-6 py-6 text-lg"
              size="lg"
              onClick={() => {
                document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Success Stories
            </Button>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -top-10 right-0 w-72 h-72 bg-dark-accent/10 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-dark-highlight/10 rounded-full blur-3xl opacity-30 -z-10"></div>
      
      {/* Added decorative elements */}
      <div className="absolute top-40 left-20 w-20 h-20 bg-dark-accent/20 rounded-full opacity-20 -z-10 tech-pulse"></div>
      <div className="absolute bottom-40 right-20 w-16 h-16 bg-dark-highlight/20 rounded-full opacity-20 -z-10 tech-pulse"></div>
    </section>
  );
};

export default Hero;
