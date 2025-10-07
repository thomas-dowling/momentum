import { useState } from 'react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqSections = [
    {
      title: "💡 About the App",
      faqs: [
        {
          question: "What is Momentum?",
          answer: "Momentum is a goal-tracking app designed to help you set yearly goals — both personal and shared — and stay motivated throughout the year. It's built to make reflection, progress, and celebration part of your routine."
        },
        {
          question: "Is Momentum just for couples, or can I use it on my own?",
          answer: "While it started as a couple's idea, anyone can use Momentum. Whether solo or with a Goal Buddy, it's designed to help you focus on growth and build lasting habits."
        },
        {
          question: "Why is it called \"Momentum\"?",
          answer: "Because real progress comes from small, consistent steps forward. Momentum represents the movement that happens when you keep going — one goal at a time."
        }
      ]
    },
    {
      title: "🧭 How It Works",
      faqs: [
        {
          question: "What is a \"List Night\"?",
          answer: "\"List Night\" is your yearly goal-setting date night — a chance to step away from the routine and dream together. Go out for dinner, grab a drink, or have a cosy picnic in the park — just the two of you. It's your time to talk about what you want to achieve in the year ahead, reflect on the past, and set goals that inspire you both."
        },
        {
          question: "How do check-ins work?",
          answer: "We recommend regular check-ins — monthly or every few months — to see how things are going. Reflect, adjust, and encourage each other. It's about progress, not perfection."
        },
        {
          question: "What happens at the end of the year?",
          answer: "Plan a reflection night — look back at everything you accomplished, celebrate wins, laugh at the fails, and get ready to start fresh with a new list."
        }
      ]
    },
    {
      title: "💕 For Couples",
      faqs: [
        {
          question: "Can we both edit shared goals?",
          answer: "Yes! Both partners can add, edit, and update shared goals — making teamwork easy and natural."
        },
        {
          question: "What are \"Goal Buddies\"?",
          answer: "A Goal Buddy is someone who joins you on your journey — your partner, a friend, or anyone who helps you stay motivated and accountable."
        }
      ]
    }
  ];

  const globalIndex = (sectionIndex: number, faqIndex: number) => {
    let index = 0;
    for (let i = 0; i < sectionIndex; i++) {
      index += faqSections[i].faqs.length;
    }
    return index + faqIndex;
  };

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h2)', fontWeight: 'var(--font-weight-semibold)'}}>
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {section.faqs.map((faq, faqIndex) => {
                const currentIndex = globalIndex(sectionIndex, faqIndex);
                return (
                  <div key={faqIndex} className="bg-card border border-border overflow-hidden mb-4" style={{borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-elevation-sm)'}}>
                    <button
                      className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-muted/50 transition-all duration-200"
                      onClick={() => setOpenIndex(openIndex === currentIndex ? null : currentIndex)}
                    >
                      <h4 style={{
                        fontFamily: 'var(--font-family-poppins)', 
                        fontSize: 'var(--text-h4)', 
                        fontWeight: 'var(--font-weight-medium)',
                        color: 'var(--foreground)',
                        lineHeight: '1.4'
                      }}>
                        {faq.question}
                      </h4>
                      <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5"
                        className={`text-muted-foreground transition-transform duration-300 flex-shrink-0 ml-4 ${
                          openIndex === currentIndex ? 'rotate-180' : ''
                        }`}
                      >
                        <path d="M6 9l6 6 6-6"/>
                      </svg>
                    </button>
                    
                    {openIndex === currentIndex && (
                      <div className="px-8 pb-6">
                        <div className="border-t border-border/50 pt-6">
                          <p style={{
                            fontFamily: 'var(--font-family-inter)', 
                            fontSize: 'var(--text-p)', 
                            color: 'var(--muted-foreground)',
                            lineHeight: '1.7'
                          }}>
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}