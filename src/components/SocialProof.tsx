
import React from 'react';
import { Users, ShieldCheck, Award, ThumbsUp } from 'lucide-react';
import AnimatedText from './AnimatedText';

const SocialProof: React.FC = () => {
  const stats = [
    { icon: <Users className="h-8 w-8 text-cyan-400" />, count: "500+", label: "Accounts Recovered", color: "cyan" },
    { icon: <ShieldCheck className="h-8 w-8 text-green-400" />, count: "98%", label: "Success Rate", color: "green" },
    { icon: <Award className="h-8 w-8 text-yellow-400" />, count: "7+", label: "Years Experience", color: "yellow" },
    { icon: <ThumbsUp className="h-8 w-8 text-pink-400" />, count: "24h", label: "Avg. Response Time", color: "pink" }
  ];
  
  const clientLogos = [
    { name: "Facebook", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" },
    { name: "Instagram", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" },
    { name: "YouTube", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" },
    { name: "Twitter", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" },
    { name: "LinkedIn", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" },
    { name: "TikTok", imgPath: "/lovable-uploads/c26c96f6-7bef-49c1-9cb9-02da3496d9db.png" }
  ];

  return (
    <section id="trust" className="py-16 bg-gradient-to-b from-[#0a0614] via-[#1a0a2e] to-[#0a0614]">
      <div className="container mx-auto">
        <AnimatedText 
          text="Trusted by Hundreds of Users" 
          className="section-heading font-montserrat text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center group"
            >
              <div className={`bg-gradient-to-br from-${stat.color}-500/20 to-purple-500/20 p-4 rounded-full shadow-lg shadow-${stat.color}-500/20 mb-4 group-hover:scale-110 transition-transform border border-${stat.color}-500/30`}>
                {stat.icon}
              </div>
              <h3 className={`text-3xl font-bold text-${stat.color}-400 mb-2 font-montserrat`}>{stat.count}</h3>
              <p className="text-gray-400 font-roboto">{stat.label}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-[#1a0a2e] to-[#16213e] shadow-xl shadow-purple-500/10 rounded-xl p-6 mt-16 max-w-3xl mx-auto border border-purple-500/30">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 mr-4">
              <ShieldCheck className="h-6 w-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-montserrat text-white">Kishor Upadhyaya - IT Security Professional</h3>
              <p className="text-gray-400 font-roboto">Helping users regain access to hacked social media accounts since 2017</p>
            </div>
          </div>
        </div>
        
        {/* Our Customers section hidden
        <div className="mt-24 max-w-5xl mx-auto">
          <AnimatedText 
            text="Our Customers" 
            className="text-3xl md:text-4xl font-bold text-center mb-4 font-montserrat"
          />
          <AnimatedText 
            text="As a user, it is important to have a positive experience when using a website or app." 
            className="text-center text-gray-600 mb-16 max-w-3xl mx-auto"
          />
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {clientLogos.map((client, index) => (
              <div key={index} className="opacity-70 hover:opacity-100">
                <img 
                  src={client.imgPath} 
                  alt={`${client.name} logo`} 
                  className="h-8 md:h-10 object-contain grayscale hover:grayscale-0" 
                />
              </div>
            ))}
          </div>
        </div>
        */}
      </div>
    </section>
  );
};

export default SocialProof;
