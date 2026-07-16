import React, { useEffect, useState } from 'react';

function App() {
  const [wordsVisible, setWordsVisible] = useState([]);
  const [bottomVisible, setBottomVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);

  useEffect(() => {
    // Animate words
    const timeouts = [];
    for (let i = 0; i < 5; i++) {
      timeouts.push(
        setTimeout(() => {
          setWordsVisible(prev => [...prev, i]);
        }, 100 + (i * 150))
      );
    }

    // Animate bottom containers
    timeouts.push(
      setTimeout(() => {
        setBottomVisible(true);
      }, 800)
    );

    timeouts.push(
      setTimeout(() => {
        setRightVisible(true);
      }, 1000)
    );

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="background">
      <div className="grid-lines">
        <div className="line line-1"></div>
        <div className="line line-2"></div>
        <div className="line line-3"></div>
        <div className="line line-4"></div>
      </div>
      
      <header>
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 22V12" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 12L22 7.5" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 12L2 7.5" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <nav className="nav-links">
          <a href="#">Project</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </nav>
        
        <a href="#" className="btn-book">
          <span>Book a Viewing</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </a>
      </header>

      <main>
        <h1 className="hero-title">
          <span className={`word ${wordsVisible.includes(0) ? 'visible' : ''}`}>THE</span>{' '}
          <span className={`word ${wordsVisible.includes(1) ? 'visible' : ''}`}>INFINITE</span><br/>
          <span className={`word ${wordsVisible.includes(2) ? 'visible' : ''}`}>PRECISION</span>{' '}
          <span className={`word ${wordsVisible.includes(3) ? 'visible' : ''}`}>OF</span><br/>
          <span className={`word ${wordsVisible.includes(4) ? 'visible' : ''}`}>LIVING</span>
        </h1>

        <div className="bottom-container">
          <div className={`info-box ${bottomVisible ? 'visible' : ''}`}>
            <div className="blueprint-img">
              <img src="/blueprint.jpg" alt="Blueprint" />
            </div>
            <div className="info-details">
              <div className="area-info">
                <p className="label">House Area:</p>
                <h2>160 M²</h2>
              </div>
              <div className="type-nav-row">
                <p className="type">House Type C<br/><span>- Comfort Line</span></p>
                <div className="arrows">
                  <button className="arrow-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>
                  <button className="arrow-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className={`right-content ${rightVisible ? 'visible' : ''}`}>
            <div className="map-container">
              <svg width="120" height="80" viewBox="0 0 100 60" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5">
                <path d="M5,10 L15,8 L25,12 L35,8 L45,15 L55,10 L65,15 L75,8 L85,12 L95,10 L90,25 L95,40 L85,50 L75,45 L65,55 L55,45 L45,55 L35,50 L25,55 L15,45 L5,50 L10,30 Z"/>
                <rect x="25" y="15" width="10" height="8" fill="rgba(100,150,255,0.8)" stroke="rgba(255,255,255,1)" strokeWidth="1"/>
                <path d="M15,8 L15,20 L5,20" />
                <path d="M25,12 L25,25 L15,25 L15,45" />
                <path d="M35,8 L35,25 L25,25" />
                <path d="M35,25 L45,25 L45,15" />
                <path d="M45,25 L55,25 L55,10" />
                <path d="M25,25 L25,40 L15,40" />
                <path d="M25,40 L35,40 L35,25" />
                <path d="M35,40 L45,40 L45,25" />
                <path d="M45,40 L55,40 L55,25" />
                <path d="M55,40 L65,40 L65,15" />
                <path d="M65,40 L75,40 L75,8" />
                <path d="M75,40 L85,40 L85,12" />
                <path d="M25,40 L25,55" />
                <path d="M35,40 L35,50" />
                <path d="M45,40 L45,55" />
                <path d="M55,40 L55,45" />
                <path d="M65,40 L65,55" />
                <path d="M75,40 L75,45" />
                <path d="M85,40 L85,50" />
              </svg>
            </div>
            <div className="description-and-profiles">
              <p className="description">A vision that transcends property and space, where unmatched craftsmanship inspires elegance and innovation to enrich lives.</p>
              <div className="profiles">
                <img src="/bg.jpg" alt="Profile 1" className="profile-pic" />
                <img src="/bg.jpg" alt="Profile 2" className="profile-pic" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
