import { useState, useEffect } from 'react';

interface Goal {
  id: string;
  text: string;
  category: string;
  icon: string;
  completed: boolean;
}

export function MobileAppDemo() {
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', text: 'Buy a house', category: 'Home', icon: '🏠', completed: false },
    { id: '2', text: 'Run a marathon', category: 'Health', icon: '🏃‍♀️', completed: false },
    { id: '3', text: 'Visit Japan', category: 'Adventure', icon: '✈️', completed: false },
    { id: '4', text: 'Learn guitar', category: 'Personal', icon: '🎸', completed: false },
    { id: '5', text: 'Start a garden', category: 'Home', icon: '🌱', completed: false },
  ]);

  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredGoal, setHoveredGoal] = useState<string | null>(null);

  const completedGoals = goals.filter(goal => goal.completed).length;
  const progressPercentage = Math.round((completedGoals / goals.length) * 100);

  const handleGoalHover = (goalId: string) => {
    setHoveredGoal(goalId);
  };

  const handleGoalLeave = () => {
    setHoveredGoal(null);
  };

  const toggleGoal = (goalId: string) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setIsScrolled(scrollTop > 10);
  };

  return (
    <div className="relative group cursor-pointer">
      {/* Glow Effect */}
      <div className="absolute -inset-6 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-700"></div>
      
      {/* Mobile Device Frame */}
      <div className="relative">
        {/* iPhone Frame */}
        <div className="relative bg-black rounded-[3rem] p-2 shadow-2xl">
          {/* Screen */}
          <div className="bg-white rounded-[2.5rem] overflow-hidden relative">
            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20"></div>
            
            {/* App Content */}
            <div 
              className="h-[600px] overflow-y-auto scrollbar-hide relative"
              onScroll={handleScroll}
            >
              {/* Header */}
              <div className={`sticky top-0 z-10 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'}`}>
                <div className="px-6 pt-12 pb-4">
                  <div className="flex items-center justify-between">
                    <h1 style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h3)', fontWeight: 'var(--font-weight-semibold)'}}>
                      Yearly Goals Tracker
                    </h1>
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-white" style={{fontSize: 'var(--text-label)', fontWeight: 'var(--font-weight-semibold)'}}>C</span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="px-6 pb-4">
                  <div className="flex space-x-1 bg-muted rounded-lg p-1">
                    <button className="flex-1 bg-white text-primary rounded-md py-2 px-4 shadow-sm transition-all" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', fontWeight: 'var(--font-weight-medium)'}}>
                      Claire
                    </button>
                    <button className="flex-1 text-muted-foreground rounded-md py-2 px-4 transition-all hover:text-foreground" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', fontWeight: 'var(--font-weight-medium)'}}>
                      Together
                    </button>
                  </div>
                </div>
              </div>

              {/* Progress Section */}
              <div className="px-6 pb-6">
                <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-4 border border-primary/10">
                  <div className="flex items-center justify-between mb-3">
                    <span style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)'}}>
                      2025 Progress
                    </span>
                    <span className="text-muted-foreground" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)'}}>
                      {completedGoals} of {goals.length} completed
                    </span>
                  </div>
                  
                  {/* Animated Progress Bar */}
                  <div className="w-full bg-white rounded-full h-3 mb-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-700 ease-out relative"
                      style={{width: `${progressPercentage}%`}}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)'}}>
                      {progressPercentage}% Complete
                    </span>
                    <span className="text-muted-foreground" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)'}}>
                      237 days left
                    </span>
                  </div>
                </div>
              </div>

              {/* Add New Goal Section */}
              <div className="px-6 pb-6">
                <button className="w-full bg-gradient-to-r from-primary to-accent text-white rounded-xl py-4 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  <span style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-p)', fontWeight: 'var(--font-weight-semibold)'}}>
                    Add New Goal
                  </span>
                </button>
              </div>

              {/* Goals List */}
              <div className="px-6 space-y-3 pb-8">
                {goals.map((goal) => (
                  <div
                    key={goal.id}
                    className={`bg-card rounded-xl p-4 border transition-all duration-300 ${
                      goal.completed 
                        ? 'border-primary/20 bg-primary/5' 
                        : hoveredGoal === goal.id
                        ? 'border-primary/30 bg-primary/5 shadow-md transform scale-[1.02]'
                        : 'border-border hover:border-primary/20 hover:shadow-sm'
                    }`}
                    onMouseEnter={() => handleGoalHover(goal.id)}
                    onMouseLeave={handleGoalLeave}
                    onClick={() => toggleGoal(goal.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{goal.icon}</div>
                        <div>
                          <h3 className={`transition-all duration-300 ${goal.completed ? 'line-through text-muted-foreground' : ''}`} style={{fontFamily: 'var(--font-family-poppins)', fontSize: 'var(--text-h4)', fontWeight: 'var(--font-weight-medium)'}}>
                            {goal.text}
                          </h3>
                          <p className="text-muted-foreground" style={{fontFamily: 'var(--font-family-inter)', fontSize: 'var(--text-label)'}}>
                            {goal.category}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            goal.completed 
                              ? 'bg-primary border-primary text-white' 
                              : hoveredGoal === goal.id
                              ? 'border-primary text-primary bg-primary/10'
                              : 'border-border text-muted-foreground hover:border-primary hover:text-primary'
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleGoal(goal.id);
                          }}
                        >
                          {goal.completed ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M20 6L9 17l-5-5"/>
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 5v14M5 12h14"/>
                            </svg>
                          )}
                        </button>
                        
                        <button className="w-8 h-8 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 flex items-center justify-center transition-all duration-300">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}