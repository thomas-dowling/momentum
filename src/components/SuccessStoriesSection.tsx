import image_1693fbf118add7f9e5f477530e41f71ca03c7dd8 from 'figma:asset/1693fbf118add7f9e5f477530e41f71ca03c7dd8.png';
import image_9118f9a290bb681a8dff72f96721fc7d75704e96 from 'figma:asset/9118f9a290bb681a8dff72f96721fc7d75704e96.png';
export function SuccessStoriesSection() {
  const stories = [
    {
      name: "Claire",
      quote: "Momentum helped me finally stick to my goals—I've read 12 books this year!",
      avatar: "C",
      rating: 5
    },
    {
      name: "Tom", 
      quote: "We use it together as Goal Buddies. It's teamwork for real life.",
      avatar: "T",
      rating: 5
    },
    {
      name: "Ava",
      quote: "Small steps, big change. I'm the most consistent I've ever been.",
      avatar: "A", 
      rating: 5
    }
  ];

  return (
    <section id="stories" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4" style={{fontSize: '40px', fontWeight: '700', fontFamily: 'var(--font-family-poppins)'}}>How It All Started</h2>

        </div>

        <div className="space-y-8">
          {/* Chapter 1: The Challenge */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-card rounded-card p-8 shadow-elevation-sm border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white" style={{fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  1
                </div>
                <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>2020</h3>
              </div>
              <p className="mb-4" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                In 2020, at the height of lockdown, we (Claire and Tom) had just cancelled our full-time travel plans and returned to the UK.
              </p>
              <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                I was drowning in work, Tom was freelancing from home, and after months of seeing each other every day while travelling — suddenly, we couldn't. It was tough.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-card p-8 text-center">
              <div className="text-4xl mb-4">💔</div>
              <p className="text-foreground italic" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.6'}}>
                "Travel plans cancelled, connection lost"
              </p>
            </div>
          </div>

          {/* Chapter 2: The Spark */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-card p-8 text-center order-2 md:order-1">
              <div className="text-4xl mb-4">💡</div>
              <p className="text-foreground italic" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.6'}}>
                "A simple idea that reignited our drive."
              </p>
            </div>
            <div className="bg-card rounded-card p-8 shadow-elevation-sm border border-border order-1 md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white" style={{fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  2
                </div>
                <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>The Spark</h3>
              </div>
              <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                To pull us out of the rut, Tom suggested we needed something to look forward to — something that would bring excitement back into our days. That's when he said, "Let's set some goals for the year." Goals that would keep us connected, motivated, and moving toward something meaningful together.
              </p>
            </div>
          </div>

          {/* Chapter 3: The First List */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Main content card */}
            <div className="bg-card rounded-card p-8 shadow-elevation-sm border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white" style={{fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  3
                </div>
                <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>Our First List Night</h3>
              </div>
              <div className="space-y-4">
                <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                  We decided to make our own yearly lists: part self-improvement, part adventure.
                </p>
                <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                  We met at a restaurant, exchanged our lists, and shared why each goal mattered.
                </p>
              </div>
            </div>

            {/* Gradient box */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-card p-6">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">📝</div>
              </div>
              <p className="mb-3 text-center" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)'}}>Our goals included:</p>
              <ul className="space-y-2" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', color: 'var(--foreground)'}}>
                <li>• Learn how to do our own plumbing</li>
                <li>• Go on a road trip</li>
                <li>• See the Northern Lights</li>
                <li>• Piano lessons (spoiler: didn't happen!)</li>
              </ul>
            </div>
          </div>

          {/* Chapter 4: The Tradition */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-card rounded-card p-8 shadow-elevation-sm border border-border md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white" style={{fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                  4
                </div>
                <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>A Tradition Born</h3>
              </div>
              <p className="mb-4" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                Every year since, we've done our "List Night." It's become a tradition — a moment to pause, plan, and grow together.
              </p>
              <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)'}}>
                The goals we've achieved over these years have shaped our lives more than we ever expected.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-card p-8 text-center md:order-1">
              <div className="text-4xl mb-4">🎯</div>
              <p className="text-foreground italic" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', lineHeight: '1.6'}}>
                "Years of growth, connection, and shared achievements"
              </p>
            </div>
          </div>

          {/* Chapter 5: Momentum is Born */}
          <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-card p-8 md:p-12 text-center border-2 border-primary/10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white" style={{fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'var(--font-family-poppins)'}}>
                5
              </div>
              <h3 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h2)', fontWeight: 'var(--font-weight-semibold)'}}>2025</h3>
            </div>
            <p className="mb-4" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-medium)'}}>
              And so, in 2025, one of the goals on our list was to share this idea with the world.
            </p>
            <p className="mb-6" style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h2)', lineHeight: '1.7', fontWeight: 'var(--font-weight-semibold)', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>
              That's how Momentum was born.
            </p>
            <p style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-h4)', lineHeight: '1.7', fontWeight: 'var(--font-weight-normal)', fontStyle: 'italic', color: 'var(--foreground)'}}>
              It started as a way to keep us connected — now it's helping others do the same.
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <img 
              src={image_1693fbf118add7f9e5f477530e41f71ca03c7dd8} 
              alt="Claire and Tom" 
              className="w-8 h-8 rounded-full object-cover border-2 border-primary/20"
            />
            <span style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)'}}>— Claire & Tom</span>
          </div>
        </div>
      </div>
    </section>
  );
}