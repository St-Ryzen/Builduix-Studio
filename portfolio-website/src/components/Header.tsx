'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();
  
  // Navigation items with their corresponding section IDs
  const navItems = useMemo(() => [
    { name: 'Home', id: 'home' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Features', id: 'features' },
    { name: 'Creators/Gallery', id: 'creators-gallery' },
    { name: 'FAQ', id: 'faq' }
  ], []);
  
  useEffect(() => {
    // Check system preference and localStorage for theme
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme based on saved preference, system preference, or default to dark
    const initialTheme = savedTheme 
      ? savedTheme === 'dark' 
      : prefersDark;
    
    setIsDarkMode(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme);
    document.documentElement.classList.toggle('light', !initialTheme);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Scrollspy functionality
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Set initial active section
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    document.documentElement.classList.toggle('light', !newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  // Handle navigation click
  const handleNavClick = (id: string) => {
    // If we're already on the home page, scroll to the section
    if (pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // If we're on a different page, navigate to home with hash
    else {
      window.location.href = `/#${id}`;
    }
    
    // Close mobile menu
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md py-2' 
          : 'py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold bodoni-text" aria-label="Buildix Studio Home">
              Buildix Studio
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id} 
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors rounded-md px-2 py-1 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-accent font-medium' 
                    : 'text-text-secondary hover:text-foreground'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Auth Buttons and Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-text-secondary hover:text-foreground transition-colors opacity-80 hover:opacity-100 hover:underline focus:outline-none focus:ring-2 focus:ring-accent rounded-md px-2 py-1 cursor-pointer">
              Login
            </button>
            <button className="bg-accent text-white rounded-2xl px-4 py-2 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer">
              Get a Quote
            </button>
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                className="text-text-secondary hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded-md px-2 py-1 cursor-pointer"
                aria-label="Change language"
              >
                EN
              </button>
            </div>
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-text-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Dark Mode Toggle for Mobile */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-text-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            
            <button 
              className="text-foreground focus:outline-none focus:ring-2 focus:ring-accent rounded-md p-1 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-surface">
            <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.id} 
                  onClick={() => handleNavClick(item.id)}
                  className={`transition-colors rounded-md px-2 py-1 text-left ${
                    activeSection === item.id 
                      ? 'text-accent font-medium' 
                      : 'text-text-secondary hover:text-foreground'
                  } cursor-pointer`}
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-surface">
                <button className="text-text-secondary hover:text-foreground transition-colors text-left rounded-md px-2 py-1 cursor-pointer">
                  Login
                </button>
                <button className="bg-accent text-white rounded-2xl px-4 py-2 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform w-full cursor-pointer">
                  Get a Quote
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;