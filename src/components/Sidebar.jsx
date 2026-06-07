import React from 'react';
import { BookOpen, CheckCircle, ChevronRight, Play } from 'lucide-react';
import { curriculum } from '../data/curriculum';

export default function Sidebar({ currentDayId, currentSubPageId, onSelectPage, progress }) {

  // Progress is tracked by subPageId
  const isCompleted = (subPageId) => {
    return progress.includes(subPageId);
  };

  const calculateTotalProgress = () => {
    let totalSubPages = 0;
    curriculum.forEach(day => {
      totalSubPages += day.subPages.length;
    });
    return Math.round((progress.length / totalSubPages) * 100);
  };

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <h2 className="logo">Full-Stack <span>Learning Path</span></h2>
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${calculateTotalProgress()}%` }}></div>
          </div>
          <span className="progress-text">{calculateTotalProgress()}% Completed</span>
        </div>
      </div>

      <nav className="nav-menu">
        {curriculum.map((day) => {
          const isActiveDay = currentDayId === day.id;

          return (
            <div key={day.id} className={`nav-group ${isActiveDay ? 'active' : ''}`}>
              <div
                className="nav-group-header"
                onClick={() => onSelectPage(day.id, day.subPages[0].id)}
              >
                <div className="nav-group-title">
                  <BookOpen size={18} className="icon-day" />
                  <span>{day.title}</span>
                </div>
                <ChevronRight size={16} className={`chevron ${isActiveDay ? 'open' : ''}`} />
              </div>

              <div className="nav-subpages">
                {day.subPages.map((sub) => {
                  const isActiveSub = currentSubPageId === sub.id;
                  const completed = isCompleted(sub.id);

                  return (
                    <button
                      key={sub.id}
                      className={`nav-item ${isActiveSub ? 'active' : ''} ${completed ? 'completed' : ''}`}
                      onClick={() => onSelectPage(day.id, sub.id)}
                    >
                      <span className="nav-item-icon">
                        {completed ? <CheckCircle size={14} className="icon-success" /> : <Play size={14} />}
                      </span>
                      <span className="nav-item-text">{sub.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
