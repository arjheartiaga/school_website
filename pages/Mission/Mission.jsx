// src/MissionVisionGoals.js
import React, { useEffect, useRef } from 'react';
import './Mission.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const MissionVisionGoals = () => {
  const goalsScrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = goalsScrollRef.current;
    if (!scrollContainer) return;

    // Auto-scroll functionality for desktop
    const startAutoScroll = () => {
      if (window.innerWidth >= 768) {
        let scrollAmount = 0;
        const scrollSpeed = 1;
        const scrollDelay = 30;

        let scrollInterval = setInterval(scroll, scrollDelay);

        function scroll() {
          if (scrollContainer) {
            scrollAmount += scrollSpeed;
            scrollContainer.scrollLeft = scrollAmount;
            
            if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
              scrollAmount = 0;
            }
          }
        }

        const pauseScroll = () => clearInterval(scrollInterval);
        const resumeScroll = () => {
          if (window.innerWidth >= 768) {
            scrollInterval = setInterval(scroll, scrollDelay);
          }
        };

        scrollContainer.addEventListener('mouseenter', pauseScroll);
        scrollContainer.addEventListener('mouseleave', resumeScroll);

        return () => {
          clearInterval(scrollInterval);
          scrollContainer.removeEventListener('mouseenter', pauseScroll);
          scrollContainer.removeEventListener('mouseleave', resumeScroll);
        };
      }
    };

    const autoScrollCleanup = startAutoScroll();
    return () => {
      if (autoScrollCleanup) autoScrollCleanup();
    };
  }, []);

  return (
    <div className="dtc-website">
      <main className="main-content">
        <div className="container">
          {/* Vision and Mission Container - Side by Side */}
          <div className="vision-mission-container">
            {/* Vision Section */}
            <div className="vision-section">
              <div className="section-header">
                <div className="section-icon">👁️</div>
                <h2>Vision</h2>
              </div>
              <div className="section-content">
                <p className="vision-text">
                  Danao Technological College, a premier institution of technological education 
                  in Central Visayas, producing globally competitive and morally upright professionals 
                  who are catalysts for sustainable development and technological innovation.
                </p>
              </div>
            </div>

            {/* Mission Section */}
            <div className="mission-section">
              <div className="section-header">
                <div className="section-icon">🎯</div>
                <h2>Mission</h2>
              </div>
              <div className="section-content">
                <p className="mission-text">
                  To provide quality technological education through innovative instruction, 
                  relevant research, and responsive community extension services that empower 
                  individuals and transform communities towards sustainable progress.
                </p>
              </div>
            </div>
          </div>

          {/* Goals Section with Auto-scroll */}
          <section className="content-section goals-section">
            <div className="section-header">
              <div className="section-icon">🚀</div>
              <h2>Goals</h2>
            </div>
            <div 
              className="goals-scroll-container"
              ref={goalsScrollRef}
            >
              <div className="goals-track">
                <div className="goal-card">
                  <div className="goal-icon">🌱</div>
                  <h3>Quality Education</h3>
                  <p>Deliver excellence in technological education and professional training</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🔬</div>
                  <h3>Research & Innovation</h3>
                  <p>Foster research culture and technological innovation</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🤝</div>
                  <h3>Community Engagement</h3>
                  <p>Provide responsive extension services to communities</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🌍</div>
                  <h3>Global Competitiveness</h3>
                  <p>Produce graduates who are globally competitive professionals</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">💼</div>
                  <h3>Industry Partnership</h3>
                  <p>Strengthen industry-academe collaboration</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">👥</div>
                  <h3>DTC Assistant SUS teams</h3>
                  <p>Supporting student success initiatives</p>
                </div>
                {/* Duplicate for seamless looping */}
                <div className="goal-card">
                  <div className="goal-icon">🌱</div>
                  <h3>Quality Education</h3>
                  <p>Deliver excellence in technological education and professional training</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🔬</div>
                  <h3>Research & Innovation</h3>
                  <p>Foster research culture and technological innovation</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🤝</div>
                  <h3>Community Engagement</h3>
                  <p>Provide responsive extension services to communities</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">🌍</div>
                  <h3>Global Competitiveness</h3>
                  <p>Produce graduates who are globally competitive professionals</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">💼</div>
                  <h3>Industry Partnership</h3>
                  <p>Strengthen industry-academe collaboration</p>
                </div>
                <div className="goal-card">
                  <div className="goal-icon">👥</div>
                  <h3>DTC Assistant SUS teams</h3>
                  <p>Supporting student success initiatives</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
    
    </div>
  );
};

export default MissionVisionGoals;