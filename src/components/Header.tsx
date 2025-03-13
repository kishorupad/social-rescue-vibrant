
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { LockKeyholeOpen, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Success Stories', href: '#testimonials' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    closeMobileMenu();
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300",
        isScrolled 
          ? "bg-dark-primary/90 backdrop-blur-md border-b border-dark-highlight/10" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center space-x-2">
          <LockKeyholeOpen className="h-7 w-7 text-dark-accent tech-glow" />
          <span className="text-xl font-bold font-montserrat text-dark-text">Kishor Upadhyaya</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-dark-text hover:text-dark-accent transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dark-accent transition-all group-hover:w-full"></span>
            </a>
          ))}
          <Button 
            className="bg-dark-accent hover:bg-dark-accent/90 transition-colors shadow-md text-dark-primary"
            onClick={scrollToContact}
          >
            Get Help Now
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-dark-text" 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-dark-primary/95 backdrop-blur-md transition-all duration-300 transform",
          mobileMenuOpen 
            ? "translate-x-0 opacity-100" 
            : "translate-x-full opacity-0",
          "md:hidden"
        )}
      >
        <div className="container mx-auto pt-20 px-4">
          <nav className="flex flex-col space-y-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xl font-medium text-dark-text hover:text-dark-accent transition-colors"
                onClick={closeMobileMenu}
              >
                {item.label}
              </a>
            ))}
            <Button 
              className="bg-dark-accent hover:bg-dark-accent/90 transition-colors w-full mt-4 shadow-md text-dark-primary"
              onClick={scrollToContact}
            >
              Get Help Now
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
