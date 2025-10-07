import { useState, useEffect } from 'react';

export function FeaturesSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [animatedPercentage, setAnimatedPercentage] = useState(60);
  const [animatedGoals, setAnimatedGoals] = useState(3);

  useEffect(() => {
    if (isHovered) {
      // Animate percentage from 60 to 80
      const percentInterval = setInterval(() => {
        setAnimatedPercentage(prev => {
          if (prev >= 80) {
            clearInterval(percentInterval);
            return 80;
          }
          return prev + 1;
        });
      }, 25); // 20 steps over 500ms

      // Animate goals from 3 to 4 (delay it slightly)
      setTimeout(() => {
        const goalsInterval = setInterval(() => {
          setAnimatedGoals(prev => {
            if (prev >= 4) {
              clearInterval(goalsInterval);
              return 4;
            }
            return prev + 1;
          });
        }, 100);
      }, 300);

      return () => {
        clearInterval(percentInterval);
      };
    } else {
      // Reset to original values with animation
      const percentInterval = setInterval(() => {
        setAnimatedPercentage(prev => {
          if (prev <= 60) {
            clearInterval(percentInterval);
            return 60;
          }
          return prev - 1;
        });
      }, 25);

      const goalsInterval = setInterval(() => {
        setAnimatedGoals(prev => {
          if (prev <= 3) {
            clearInterval(goalsInterval);
            return 3;
          }
          return prev - 1;
        });
      }, 50);

      return () => {
        clearInterval(percentInterval);
        clearInterval(goalsInterval);
      };
    }
  }, [isHovered]);

  const features = [
    {
      title: "Simple goal setup",
      description: "Add goals, tags, and timelines with ease.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      )
    },
    {
      title: "Sub-goals & checklists",
      description: "Make progress visible with manageable steps.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12l2 2 4-4"/>
          <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9"/>
          <path d="M16 12c0 2.21-1.79 4-4 4s-4-1.79-4-4"/>
        </svg>
      )
    },
    {
      title: "Works everywhere",
      description: "Mobile, tablet, desktop - sync seamlessly.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <rect x="8" y="2" width="8" height="4" rx="1"/>
          <rect x="16" y="12" width="6" height="8" rx="1"/>
        </svg>
      )
    },
    {
      title: "Progress insights",
      description: "See your momentum build over time.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
          <path d="M21 3v5h-5"/>
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
          <path d="M8 16H3v5"/>
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <span style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-medium)', color: 'var(--primary)'}}>Why It Works</span>
          </div>
          <h2 className="mb-6" style={{fontFamily: 'var(--font-family-poppins)', fontSize: '48px', fontWeight: 'var(--font-weight-semibold)', lineHeight: '1.2'}}>
            Simple by design.{' '}
            <span style={{background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>
              Powerful in practice.
            </span>
          </h2>

        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="relative group">
              <div className="relative bg-card border border-border p-8 shadow-elevation-sm" style={{borderRadius: 'var(--radius-card)'}}>
                {/* Content */}
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)', marginBottom: '12px'}}>
                    {feature.title}
                  </h3>
                  
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.6', color: 'var(--muted-foreground)'}}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature showcase */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-3xl blur-3xl"></div>
          <div className="relative bg-card/80 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-border/50">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h2)', fontWeight: 'var(--font-weight-semibold)', marginBottom: '16px'}}>
                    See your progress unfold
                  </h3>
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.6', color: 'var(--muted-foreground)'}}>
                    Visual progress tracking that keeps you motivated and on track.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)', marginBottom: '4px'}}>
                        Real-time progress
                      </h4>
                      <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.5', color: 'var(--muted-foreground)'}}>
                        Watch your goals come to life with dynamic progress bars that show your momentum building.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="m19 8 2 2-2 2"/>
                        <path d="m17 12 2-2-2-2"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)', marginBottom: '4px'}}>
                        Partner sharing
                      </h4>
                      <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.5', color: 'var(--muted-foreground)'}}>
                        View each other's personal lists and create shared goals as a couple with dedicated tabs for both.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div 
                className="relative group cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-500"></div>
                <div className="relative bg-card rounded-2xl p-6 shadow-elevation-sm border border-border group-hover:shadow-lg group-hover:scale-[1.02] transition-all duration-500">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>
                        Your 2025 Progress
                      </h3>
                      <span className="text-right" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)', color: 'var(--muted-foreground)'}}>
                        {animatedGoals} of 5 goals completed
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full relative overflow-hidden transition-all duration-100 ease-out" 
                        style={{width: `${animatedPercentage}%`}}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </div>
                    </div>

                    {/* Progress Details */}
                    <div className="flex items-center justify-between">
                      <span style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-normal)'}}>
                        {animatedPercentage}% Complete
                      </span>
                      <div className="flex items-center gap-2 text-muted-foreground text-right">
                        <span style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)'}}>
                          127 days left
                        </span>
                        <span style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)'}}>
                          until 31/12/25
                        </span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted-foreground">
                          <path d="M4 1V3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M8 1V3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M9.5 2H2.5C1.94772 2 1.5 2.44772 1.5 3V10C1.5 10.5523 1.94772 11 2.5 11H9.5C10.0523 11 10.5 10.5523 10.5 10V3C10.5 2.44772 10.0523 2 9.5 2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M1.5 5H10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}