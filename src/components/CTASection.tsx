export function CTASection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-primary to-accent rounded-card p-16 text-center text-white relative overflow-hidden" style={{boxShadow: 'var(--shadow-elevation-sm)'}}>
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
          
          <div className="max-w-3xl sm:max-w-2xl mx-auto relative z-10">
            <h2 style={{fontFamily: 'var(--font-family-poppins)', fontSize: '32px', fontWeight: 'var(--font-weight-semibold)', lineHeight: '1.3', marginBottom: '16px', color: 'white'}}>
              Your goals are waiting. Start today.
            </h2>
            <p style={{fontFamily: 'var(--font-family-inter)', fontSize: '18px', fontWeight: 'var(--font-weight-normal)', lineHeight: '1.6', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '32px'}}>
              Join thousands building momentum toward their dreams with simple, powerful goal tracking.
            </p>
            
            <button className="bg-white text-primary px-12 py-5 rounded-button transition-all duration-300 hover:scale-105 hover:shadow-2xl transform text-center" style={{fontFamily: 'var(--font-family-inter)', fontSize: '18px', fontWeight: 'var(--font-weight-semibold)'}}>
              Get started for free
            </button>
            
            <div className="flex justify-center items-center gap-6 mt-8" style={{fontSize: 'var(--text-label)', color: 'rgba(255, 255, 255, 0.8)'}}>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Works everywhere</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}