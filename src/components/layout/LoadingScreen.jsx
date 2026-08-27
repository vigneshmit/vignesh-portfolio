import React, { useState, useEffect } from 'react';
import { personalData } from '../../data/portfolioData';
import { Terminal, CheckCircle2 } from 'lucide-react';
import './LoadingScreen.scss';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const statusMessages = [
    "Initializing developer environment...",
    "Compiling React architecture...",
    "Mounting GSAP motion engine...",
    "Polishing UI micro-interactions...",
    "Ready."
  ];

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // Fast and snappy (under 2 seconds)

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(currentProgress);

      if (currentProgress < 30) {
        setStatusIndex(0);
      } else if (currentProgress < 60) {
        setStatusIndex(1);
      } else if (currentProgress < 85) {
        setStatusIndex(2);
      } else if (currentProgress < 99) {
        setStatusIndex(3);
      } else {
        setStatusIndex(4);
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600); // Allow curtain animation to finish
        }, 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loading-screen-overlay ${isFinished ? 'fade-out' : ''}`}>
      <div className="loading-content-box">
        {/* Logo / Name Assembly */}
        <div className="developer-tag">
          <span className="terminal-icon"><Terminal /></span>
          <span className="name-letters font-mono">
            {personalData.name.split('').map((char, index) => (
              <span 
                key={index} 
                className="letter-animate" 
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
        </div>

        {/* Role Subtitle */}
        <p className="loading-role font-mono">{personalData.role}</p>

        {/* Progress Line */}
        <div className="loading-bar-wrapper">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Status log & Percentage */}
        <div className="loading-footer font-mono">
          <span className="loading-status">
            {progress === 100 && <CheckCircle2 className="ready-icon" />}
            {statusMessages[statusIndex]}
          </span>
          <span className="loading-percent">{progress}%</span>
        </div>
      </div>

      {/* Decorative ambient background */}
      <div className="loader-glow" />
    </div>
  );
};
