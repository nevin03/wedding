import { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const videoRef = useRef(null);

  const handleOpen = () => {
    setIsVideoPlaying(true);
  };

  useEffect(() => {
    if (isVideoPlaying && videoRef.current) {
      videoRef.current.play().catch(e => console.error("Video play failed:", e));
    }
  }, [isVideoPlaying]);

  const handleEnded = () => {
    setIsVideoEnded(true);
    
    // Slight delay before showing details for a cinematic crossfade
    setTimeout(() => {
      setShowDetails(true);
    }, 600);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 2.5 && !isVideoEnded) {
      videoRef.current.pause();
      handleEnded();
    }
  };

  return (
    <div className="home-container">
      {/* 1. Cover Screen */}
      {!isVideoPlaying && !isVideoEnded && (
        <div className="cover-screen" onClick={handleOpen}>
          <div className="cover-border">
            <h1 className="cover-title swirl-in-bck">You're Invited</h1>
            <div className="pulse-button fade-in-up">
              <span>Touch to Open</span>
            </div>
          </div>
        </div>
      )}
      
      {/* 2. Video Player */}
      {(!isVideoEnded) && (
        <div className={`video-container ${isVideoPlaying ? 'visible fade-in' : 'hidden'}`}>
          <video 
            ref={videoRef}
            src="/Envelope_opens,_button_202604092351.mp4" 
            onEnded={handleEnded}
            onTimeUpdate={handleTimeUpdate}
            playsInline
            muted
            className="wedding-video"
          ></video>
        </div>
      )}

      {/* 3. High-End Final Wedding Details Page */}
      {showDetails && (
        <div className="details-container fade-in-slow">
          {/* Animated floating particles */}
          <div className="particles">
            <div className="particle p1"></div>
            <div className="particle p2"></div>
            <div className="particle p3"></div>
            <div className="particle p4"></div>
            <div className="particle p5"></div>
            <div className="particle p6"></div>
          </div>

          <div className="glass-card">
            <div className="corner corner-tl"></div>
            <div className="corner corner-tr"></div>
            <div className="corner corner-bl"></div>
            <div className="corner corner-br"></div>
            
            <div className="floral-ornament top slide-down">
              <svg width="80" height="40" viewBox="0 0 100 50" fill="none">
                <path d="M50 0C60 20 80 25 100 25C80 25 60 30 50 50C40 30 20 25 0 25C20 25 40 20 50 0Z" fill="url(#gold-gradient)"/>
                <defs>
                  <linearGradient id="gold-gradient" x1="0" y1="25" x2="100" y2="25" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E2C275"/>
                    <stop offset="0.5" stopColor="#FFF2D6"/>
                    <stop offset="1" stopColor="#E2C275"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <h1 className="couple-names reveal-text glow-text">Sarah &amp; James</h1>
            
            <p className="invite-text fade-in-up delay-1">
              Together with their families, request the honor of your presence at their beautiful celebration of love.
            </p>
            
            <div className="elegant-line fade-in delay-2">
              <div className="diamond"></div>
            </div>
            
            <div className="grid-details">
              <div className="detail-box fade-in-up delay-3 scale-in">
                <h3 className="detail-heading">Date & Time</h3>
                <p className="detail-main">Saturday, October 24th, 2026</p>
                <p className="detail-sub softly">Four O'Clock in the Afternoon</p>
              </div>
              
              <div className="vertical-divider fade-in delay-4"></div>
              
              <div className="detail-box fade-in-up delay-5 scale-in">
                <h3 className="detail-heading">Ceremony & Reception</h3>
                <p className="detail-main">The Grand Blossom Estate</p>
                <p className="detail-sub softly">123 Romance Avenue, Springville</p>
              </div>
            </div>
            
            <div className="elegant-line fade-in delay-6">
              <div className="diamond"></div>
            </div>
            
            <div className="rsvp-section fade-in-up delay-7">
              <p className="rsvp-text">Kindly reply by the first of September</p>
              <button className="rsvp-button shimmer-effect">
                <span className="btn-text">Accept with Pleasure</span>
              </button>
            </div>
            
            <div className="floral-ornament bottom slide-up delay-8">
              <svg width="80" height="40" viewBox="0 0 100 50" fill="none">
                <path d="M50 0C60 20 80 25 100 25C80 25 60 30 50 50C40 30 20 25 0 25C20 25 40 20 50 0Z" fill="url(#gold-gradient-bottom)"/>
                <defs>
                  <linearGradient id="gold-gradient-bottom" x1="0" y1="25" x2="100" y2="25" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E2C275"/>
                    <stop offset="0.5" stopColor="#FFF2D6"/>
                    <stop offset="1" stopColor="#E2C275"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
