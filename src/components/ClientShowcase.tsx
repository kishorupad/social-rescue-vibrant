import React from 'react';
import { Button } from "@/components/ui/button";
import AnimatedText from './AnimatedText';
import { ArrowRight } from 'lucide-react';

const ClientShowcase: React.FC = () => {
  // Add your client photos here - you can replace these paths with your actual client images
  const clientPhotos = [
    { src: '/clients/client1.jpg', alt: 'Client 1' },
    { src: '/clients/client2.jpg', alt: 'Client 2' },
    { src: '/clients/client3.jpg', alt: 'Client 3' },
    { src: '/clients/client4.jpg', alt: 'Client 4' },
    { src: '/clients/client5.jpg', alt: 'Client 5' },
    { src: '/clients/client6.jpg', alt: 'Client 6' },
    { src: '/clients/client7.jpg', alt: 'Client 7' },
    { src: '/clients/client8.jpg', alt: 'Client 8' },
    { src: '/clients/client9.jpg', alt: 'Client 9' },
    { src: '/clients/client10.jpg', alt: 'Client 10' },
    { src: '/clients/client11.jpg', alt: 'Client 11' },
    { src: '/clients/client12.jpg', alt: 'Client 12' },
  ];

  return (
    <section id="clients" className="section-padding bg-gradient-to-b from-[#1a0a2e] to-[#0a0614]">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4 block">
            Satisfied Clients
          </span>
          
          <AnimatedText 
            text="Trusted by individuals" 
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          />
          
          <h3 className="text-3xl md:text-4xl font-normal text-gray-400 mb-6">
            who recovered their accounts
          </h3>
          
          <p className="text-lg text-gray-300 mb-8">
            Join hundreds of satisfied clients who successfully recovered their hacked social media accounts with professional assistance.
          </p>
          
          <Button 
            className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:via-pink-500 hover:to-orange-400 text-white px-8 py-6 rounded-full text-base font-medium shadow-xl shadow-purple-500/30 hover:scale-105 transition-all"
            onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Read Success Stories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Client Photos Grid */}
        <div className="relative max-w-6xl mx-auto">
          {/* Top Row - 5 photos */}
          <div className="flex justify-center items-center gap-4 mb-4 flex-wrap">
            {clientPhotos.slice(0, 5).map((photo, index) => (
              <div
                key={index}
                className={`
                  rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-0 cursor-pointer
                  hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] hover:ring-2 hover:ring-cyan-400
                  ${index === 0 ? 'w-32 h-32 md:w-36 md:h-36' : ''}
                  ${index === 1 ? 'w-36 h-36 md:w-40 md:h-40' : ''}
                  ${index === 2 ? 'w-32 h-32 md:w-36 md:h-36' : ''}
                  ${index === 3 ? 'w-36 h-36 md:w-40 md:h-40' : ''}
                  ${index === 4 ? 'w-32 h-32 md:w-36 md:h-36' : ''}
                `}
                style={{
                  transform: `rotate(${index % 2 === 0 ? '-3deg' : '3deg'})`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  onError={(e) => {
                    // Fallback to placeholder if image doesn't exist
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${photo.alt}&size=200&background=00d4ff&color=fff`;
                  }}
                />
              </div>
            ))}
          </div>

          {/* Middle Row - 4 photos */}
          <div className="flex justify-center items-center gap-4 mb-4 flex-wrap">
            {clientPhotos.slice(5, 9).map((photo, index) => (
              <div
                key={index + 5}
                className={`
                  rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-0 cursor-pointer
                  hover:shadow-[0_0_30px_rgba(255,107,157,0.6)] hover:ring-2 hover:ring-pink-400
                  ${index === 0 ? 'w-28 h-40 md:w-32 md:h-44' : ''}
                  ${index === 1 ? 'w-36 h-36 md:w-40 md:h-40' : ''}
                  ${index === 2 ? 'w-32 h-32 md:w-36 md:h-36' : ''}
                  ${index === 3 ? 'w-36 h-36 md:w-40 md:h-40' : ''}
                `}
                style={{
                  transform: `rotate(${index % 2 === 0 ? '2deg' : '-2deg'})`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${photo.alt}&size=200&background=ff6b9d&color=fff`;
                  }}
                />
              </div>
            ))}
          </div>

          {/* Bottom Row - 3 photos */}
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {clientPhotos.slice(9, 12).map((photo, index) => (
              <div
                key={index + 9}
                className={`
                  rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-0 cursor-pointer
                  hover:shadow-[0_0_30px_rgba(191,90,242,0.6)] hover:ring-2 hover:ring-purple-400
                  ${index === 0 ? 'w-32 h-40 md:w-36 md:h-44' : ''}
                  ${index === 1 ? 'w-36 h-36 md:w-40 md:h-40' : ''}
                  ${index === 2 ? 'w-32 h-32 md:w-36 md:h-36' : ''}
                `}
                style={{
                  transform: `rotate(${index % 2 === 0 ? '-2deg' : '2deg'})`,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${photo.alt}&size=200&background=bf5af2&color=fff`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientShowcase;
