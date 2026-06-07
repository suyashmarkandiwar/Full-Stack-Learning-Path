import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import MemoryVisualizer from './components/MemoryVisualizer';
import { curriculum } from './data/curriculum';

function App() {
  const [currentDayId, setCurrentDayId] = useState(curriculum[0].id);
  const [currentSubPageId, setCurrentSubPageId] = useState(curriculum[0].subPages[0].id);
  const [progress, setProgress] = useState([]);

  // Load progress from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('js-core-odyssey-progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    localStorage.setItem('js-core-odyssey-progress', JSON.stringify(progress));
  }, [progress]);

  const handleSelectPage = (dayId, subPageId) => {
    setCurrentDayId(dayId);
    setCurrentSubPageId(subPageId);
    // Scroll to top of main content
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mainEl = document.querySelector('.main-content');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizComplete = (completedSubPageId) => {
    if (!progress.includes(completedSubPageId)) {
      setProgress(prev => [...prev, completedSubPageId]);
    }
  };

  // Find the current subpage data
  const currentDay = curriculum.find(d => d.id === currentDayId);
  const currentSubPage = currentDay?.subPages.find(s => s.id === currentSubPageId);

  if (!currentSubPage) return <div className="app-container">Loading...</div>;

  return (
    <div className="app-container">
      <Sidebar 
        currentDayId={currentDayId} 
        currentSubPageId={currentSubPageId} 
        onSelectPage={handleSelectPage}
        progress={progress}
      />
      
      <main className="main-content">
        <ContentArea 
          subPage={currentSubPage} 
          onQuizComplete={handleQuizComplete} 
        />
        
        {/* Inject special interactive components based on subpage ID */}
        {currentSubPageId === 'd2-p1' && (
          <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <MemoryVisualizer />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
