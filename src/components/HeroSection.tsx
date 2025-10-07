import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('how-it-works');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-r from-primary to-accent flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-accent/80" style={{background: 'linear-gradient(to bottom right, rgb(196 41 124) 0%, rgb(176 32 112) 50%, rgb(204 109 3) 100%)'}}></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Brand name */}
        <div className="mb-6">
          <p className="tracking-[0.2em] uppercase text-sm" style={{
            fontFamily: 'var(--font-family-poppins)', 
            fontWeight: 'var(--font-weight-medium)',
            background: 'linear-gradient(to right, #FFE1A8, #FECCEA)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}>
            Momentum
          </p>
        </div>

        {/* Main headline */}
        <h1 className="text-white mb-8 max-w-3xl mx-auto" style={{fontSize: '56px', fontWeight: '700', fontFamily: 'var(--font-family-poppins)'}}>
          Set your year in motion
        </h1>
        
        {/* Subheading */}
        <p className="text-white/90 mb-16 max-w-2xl mx-auto text-lg">
          Momentum is a shared goal tracker that helps you plan, grow, and celebrate together.
        </p>

        {/* Scroll indicator button */}
        <button 
          onClick={scrollToNextSection}
          className="bg-gradient-to-r from-primary to-accent p-4 rounded-2xl shadow-elevation-sm hover:shadow-lg transition-all duration-200 hover:scale-105"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            className="text-white"
          >
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
      </div>

      {/* Decorative particles/dots (optional) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-white/10 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-white/30 rounded-full animate-pulse delay-500"></div>
      </div>
    </section>
  );
}