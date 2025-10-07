import image_9fb4b654b830400df3f11c74c01d106240129181 from 'figma:asset/9fb4b654b830400df3f11c74c01d106240129181.png';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-elevation-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <img 
                src={image_9fb4b654b830400df3f11c74c01d106240129181} 
                alt="Momentum logo" 
                className="w-5 h-5 object-contain"
              />
            </div>
            <span className={`transition-colors ${
              isScrolled ? 'text-foreground' : 'text-white'
            }`} style={{fontFamily: 'var(--font-family-poppins)', fontWeight: 'var(--font-weight-medium)'}}>Momentum</span>
          </div>
          
          {/* Mobile Get the App button */}
          <button className="md:hidden bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-button transition-all duration-200 hover:shadow-elevation-sm hover:scale-105">
            Get the App
          </button>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className={`transition-colors ${
                isScrolled 
                  ? 'text-muted-foreground hover:text-foreground' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              How it works
            </button>
            <button 
              onClick={() => scrollToSection('stories')}
              className={`transition-colors ${
                isScrolled 
                  ? 'text-muted-foreground hover:text-foreground' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Stories
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className={`transition-colors ${
                isScrolled 
                  ? 'text-muted-foreground hover:text-foreground' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className={`transition-colors ${
                isScrolled 
                  ? 'text-muted-foreground hover:text-foreground' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              FAQ
            </button>
            <button className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-button transition-all duration-200 hover:shadow-elevation-sm hover:scale-105">
              Get the App
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}