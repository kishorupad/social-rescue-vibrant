
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { LockKeyholeOpen, Menu, X, Facebook, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.testimonials'), href: '#testimonials' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.faq'), href: '#faq' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  const servicePages = [
    { label: 'Facebook Recovery', href: '/facebook-recovery-nepal', icon: <Facebook className="h-4 w-4" /> },
    { label: 'YouTube Recovery', href: '/youtube-recovery-nepal', icon: <Youtube className="h-4 w-4" /> },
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

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300",
        isScrolled 
          ? "bg-[#0a0614]/95 backdrop-blur-md shadow-lg shadow-purple-500/10 border-b border-purple-500/20" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          {/* <LockKeyholeOpen className="h-7 w-7 text-custom-teal" /> */}
          <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Kishor Upadhyaya</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {isHomePage ? (
            navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {item.label}
              </a>
            ))
          ) : (
            <Link to="/" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors">
              Home
            </Link>
          )}
          
          {/* Service Pages Links */}
          <div className="flex items-center space-x-4">
            {servicePages.map((page) => (
              <Link
                key={page.href}
                to={page.href}
                className="flex items-center text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {page.icon}
                <span className="ml-1">{page.label}</span>
              </Link>
            ))}
          </div>
          
          <Button 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/25"
            onClick={() => {
              if (isHomePage) {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.href = '/#contact';
              }
            }}
          >
            {t('hero.cta')}
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-cyan-400" 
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
          "fixed inset-0 z-40 bg-[#0a0614]/98 backdrop-blur-md transition-all duration-300 transform",
          mobileMenuOpen 
            ? "translate-x-0 opacity-100" 
            : "translate-x-full opacity-0",
          "md:hidden"
        )}
      >
        <div className="container mx-auto pt-20 px-4">
          <nav className="flex flex-col space-y-6">
            {isHomePage ? (
              navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xl font-medium text-gray-200 hover:text-cyan-400 transition-colors"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              ))
            ) : (
              <Link
                to="/"
                className="text-xl font-medium text-gray-200 hover:text-cyan-400 transition-colors"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            )}
            
            {/* Service Pages in Mobile */}
            <div className="border-t border-purple-500/30 pt-4">
              <p className="text-sm text-gray-500 mb-3">Recovery Services</p>
              {servicePages.map((page) => (
                <Link
                  key={page.href}
                  to={page.href}
                  className="flex items-center text-lg font-medium text-gray-200 hover:text-cyan-400 transition-colors py-2"
                  onClick={closeMobileMenu}
                >
                  {page.icon}
                  <span className="ml-2">{page.label}</span>
                </Link>
              ))}
            </div>
            
            <Button 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all w-full mt-4"
              onClick={() => {
                closeMobileMenu();
                if (isHomePage) {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.href = '/#contact';
                }
              }}
            >
              {t('hero.cta')}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
