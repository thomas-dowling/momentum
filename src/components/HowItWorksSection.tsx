export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{fontSize: '40px', fontWeight: '700', fontFamily: 'var(--font-family-poppins)'}}>How It Works</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Step 1 */}
          <div className="group">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white mb-4" style={{fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  1
                </div>
                <div className="w-0.5 h-24 bg-gradient-to-b from-primary/30 to-transparent mx-auto"></div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="mb-4" style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>Make It a Date</h3>
                <div className="space-y-3">
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Set a "List Night" — a yearly date night to dream, plan, and set intentions.
                  </p>
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Talk about what you both want for the year ahead — your own goals and the ones you'll take on together.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="group">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white mb-4" style={{fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  2
                </div>
                <div className="w-0.5 h-24 bg-gradient-to-b from-primary/30 to-transparent mx-auto"></div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="mb-4" style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>Set Your Goals</h3>
                <div className="space-y-3">
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    In Momentum, add your personal goals and your shared goals.
                  </p>
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Break them into small, achievable steps and track your progress throughout the year.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="group">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white mb-4" style={{fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  3
                </div>
                <div className="w-0.5 h-24 bg-gradient-to-b from-primary/30 to-transparent mx-auto"></div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="mb-4" style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>Check In Together</h3>
                <div className="space-y-3">
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Schedule monthly or bi-monthly check-ins to see how things are going.
                  </p>
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Reflect, adjust, and encourage each other — it's about progress, not perfection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="group">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white mb-4" style={{fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  4
                </div>
                <div className="w-0.5 h-24 bg-gradient-to-b from-primary/30 to-transparent mx-auto"></div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="mb-4" style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>Check In & Celebrate</h3>
                <div className="space-y-3">
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Put your next "List Night" in the calendar. When the year wraps up, look back together.
                  </p>
                  <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', color: 'var(--muted-foreground)'}}>
                    Celebrate wins, laugh about the fails, and reflect on how much you've grown.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing message */}
        <div className="text-center pt-8 border-t border-border/50">
          <p className="text-muted-foreground italic" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-normal)'}}>
            Failing isn't falling — it's learning. And every step counts. Every step builds momentum.
          </p>
        </div>
      </div>
    </section>
  );
}