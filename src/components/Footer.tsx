
import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Linkedin, LockKeyholeOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#050308] pt-16 pb-8 border-t border-purple-500/20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <LockKeyholeOpen className="h-6 w-6 text-cyan-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Kishor Upadhyaya</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Specialized IT services for recovering hacked social media accounts and resolving platform-specific issues with a high success rate.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-pink-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-red-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-cyan-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-cyan-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-pink-400 transition-colors">Services</a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-400 hover:text-purple-400 transition-colors">Success Stories</a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-green-400 transition-colors">About</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-pink-400">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Facebook Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Instagram Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-400 transition-colors">YouTube Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Security Consultation</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Account Investigation</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-purple-500/20 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} <span className="text-cyan-400">Kishor Upadhyaya</span>. {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
