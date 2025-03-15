
import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Linkedin, LockKeyholeOpen } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <LockKeyholeOpen className="h-6 w-6 text-custom-teal" />
              <span className="text-xl font-bold">Kishor Upadhyaya</span>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Specialized IT services for recovering hacked social media accounts and resolving platform-specific issues with a high success rate.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-custom-teal transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-custom-teal transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-custom-teal transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-custom-teal transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-custom-teal transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-600 hover:text-custom-teal transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="text-gray-600 hover:text-custom-teal transition-colors">Services</a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-600 hover:text-custom-teal transition-colors">Success Stories</a>
              </li>
              <li>
                <a href="#about" className="text-gray-600 hover:text-custom-teal transition-colors">About</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-600 hover:text-custom-teal transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-custom-teal transition-colors">Facebook Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-custom-teal transition-colors">Instagram Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-custom-teal transition-colors">YouTube Recovery</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-custom-teal transition-colors">Security Consultation</a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-custom-teal transition-colors">Account Investigation</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Kishor Upadhyaya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
