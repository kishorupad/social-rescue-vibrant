
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Link } from 'react-router-dom';

// Try multiple image sources to ensure one works
const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState('/kkk.PNG');  // Start with the PNG version from public folder

  // Try different image formats if the first one fails
  const handleImageError = () => {
    console.error("Image failed to load:", imageSrc);
    
    if (imageSrc === '/kkk.PNG') {
      console.log("Trying lowercase extension...");
      setImageSrc('/kkk.png');
    } else if (imageSrc === '/kkk.png') {
      console.log("Trying jpg extension...");
      setImageSrc('/kkk.jpg');
    } else if (imageSrc === '/kkk.jpg') {
      // Try direct import as last resort
      import('../kkk.jpg').then(img => {
        setImageSrc(img.default);
      }).catch(() => {
        console.log("All image formats failed to load");
        setImageError(true);
      });
    } else {
      console.log("All image formats failed to load");
      setImageError(true);
    }
  };

  // Reset error state when imageSrc changes
  useEffect(() => {
    setImageError(false);
  }, [imageSrc]);

  return (
    <section 
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden border-t-8 border-[#4DB6AC]"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-[#F5F5F5] border border-[#4DB6AC]">
              <ShieldCheck className="h-4 w-4 text-[#4DB6AC] mr-2" />
              <span className="text-sm font-medium text-[#4DB6AC]">Professional Account Recovery</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 font-montserrat text-[#4DB6AC] animate-fade-in">
              Kishor Upadhyaya
            </h1>
            
            <AnimatedText 
              text="Social Media Account Recovery Expert" 
              className="text-2xl md:text-3xl font-bold mb-6 text-[#6C9BCF]"
            />
            
            <AnimatedText 
              text="IT professional with over 7 years of experience helping clients recover hacked Facebook, Instagram, YouTube accounts and other social media platforms with a proven track record of success."
              className="text-xl text-[#333333] max-w-2xl mx-auto lg:mx-0 mb-8 font-roboto"
              delay={200}
            />
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <Button 
                className="bg-[#4DB6AC] hover:bg-[#4DB6AC]/90 hover:scale-105 transition-all px-6 py-6 text-lg w-full sm:w-auto text-white"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Help Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                className="border-[#4DB6AC] hover:bg-[#4DB6AC]/20 text-[#4DB6AC] hover:text-[#4DB6AC]/90 hover:scale-105 transition-all px-6 py-6 text-lg w-full sm:w-auto"
                size="lg"
                onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Success Stories
              </Button>
            </div>
          </div>

          <div className="mx-auto lg:mx-0 max-w-md relative">
            {/* Background decorative element for the image */}
            <div className="absolute inset-0 bg-[#6C9BCF]/30 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
            
            {/* Featured photo with styled container */}
            <div className="rounded-2xl overflow-hidden border-4 border-[#4DB6AC] shadow-2xl transform hover:scale-105 transition-all duration-300 relative">
              <AspectRatio ratio={3/4}>
                {imageError ? (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
                    <div className="text-center p-4">
                      <p>Image could not be loaded</p>
                      <p className="text-xs mt-2">Image path tried: {imageSrc}</p>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={imageSrc} 
                    alt="Kishor Upadhyaya - Account Recovery Specialist" 
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                )}
              </AspectRatio>
              
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-[#4DB6AC]/70 text-white p-4 backdrop-blur-sm">
                <h3 className="text-xl font-bold">Kishor Upadhyaya</h3>
                <p className="text-sm">IT Professional & Account Recovery Expert</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#6C9BCF]/20 rounded-full -z-10"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#4DB6AC]/20 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -top-10 right-0 w-72 h-72 bg-[#F5F5F5] rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F5F5F5] rounded-full blur-3xl opacity-60 -z-10"></div>
    </section>
  );
};

export default Hero;
