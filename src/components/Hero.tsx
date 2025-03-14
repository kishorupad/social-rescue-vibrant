
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Hero: React.FC = () => {
  return (
    <section 
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden border-blue-600 border-t-8"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-blue-50 border border-blue-100">
              <ShieldCheck className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">Professional Account Recovery</span>
            </div>
            
            <AnimatedText 
              text="Recover Your Hacked Social Media Accounts" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-montserrat"
            />
            
            <AnimatedText 
              text="IT professional with over 7 years of experience helping clients recover hacked Facebook, Instagram, YouTube accounts and other social media platforms with a proven track record of success."
              className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 mb-8 font-roboto"
              delay={200}
            />
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <Button 
                className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all px-6 py-6 text-lg"
                size="lg"
              >
                Get Help Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                className="border-blue-200 hover:bg-blue-50 text-blue-700 hover:text-blue-800 hover:scale-105 transition-all px-6 py-6 text-lg"
                size="lg"
              >
                View Success Stories
              </Button>
            </div>
          </div>

          <div className="mx-auto lg:mx-0 max-w-md">
            <div className="rounded-2xl overflow-hidden border-4 border-blue-600 shadow-xl transform hover:scale-105 transition-all duration-300">
              <AspectRatio ratio={3/4}>
                <img 
                  src="/kishor-portrait.jpg" 
                  alt="Kishor Upadhyaya - Account Recovery Specialist" 
                  className="w-full h-full object-cover" 
                />
              </AspectRatio>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -top-10 right-0 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60 -z-10"></div>
    </section>
  );
};

export default Hero;
