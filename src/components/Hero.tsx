
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

// Try multiple image sources to ensure one works
const Hero: React.FC = () => {
  const { t } = useLanguage();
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
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0614 0%, #1a0a2e 30%, #16213e 60%, #0a0614 100%)' }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-purple-900/50 to-cyan-900/50 border border-cyan-500/30">
              <ShieldCheck className="h-4 w-4 text-cyan-400 mr-2" />
              <span className="text-sm font-medium text-cyan-300">{t('hero.badge')}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 font-montserrat bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
              Kishor Upadhyaya
            </h1>
            
            <AnimatedText 
              text={t('hero.title')} 
              className="text-2xl md:text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400"
            />
            
            <AnimatedText 
              text={t('hero.description')}
              className="text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 mb-8 font-roboto leading-relaxed"
              delay={200}
            />
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <Button 
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:via-pink-500 hover:to-orange-400 hover:scale-105 transition-all px-8 py-6 text-lg w-full sm:w-auto text-white shadow-xl shadow-purple-500/30"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                className="border-2 border-cyan-500/50 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 hover:scale-105 transition-all px-8 py-6 text-lg w-full sm:w-auto backdrop-blur-sm"
                size="lg"
                onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t('hero.success')}
              </Button>
            </div>
          </div>

          <div className="mx-auto lg:mx-0 max-w-md relative">
            {/* Background decorative element for the image */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 rounded-2xl transform rotate-3 scale-105 -z-10 blur-sm"></div>
            
            {/* Featured photo with styled container */}
            <div className="rounded-2xl overflow-hidden border-2 border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 p-[2px] shadow-2xl shadow-purple-500/30 transform hover:scale-105 transition-all duration-300 relative">
              <div className="rounded-2xl overflow-hidden bg-[#0a0614]">
                <AspectRatio ratio={3/4}>
                  <img 
                    src="/kkk.PNG" 
                    alt="Kishor Upadhyaya - Account Recovery Specialist" 
                    className="w-full h-full object-cover" 
                  />
                </AspectRatio>
              
                {/* Caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-purple-600/90 via-pink-600/90 to-cyan-600/90 text-white p-4 backdrop-blur-sm">
                  <h3 className="text-xl font-bold">Kishor Upadhyaya</h3>
                  <p className="text-sm text-gray-100">IT Professional & Account Recovery Expert</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-500/20 rounded-full -z-10"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-cyan-500/20 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -top-10 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
    </section>
  );
};

export default Hero;
