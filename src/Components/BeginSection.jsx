import React, { useEffect, useRef } from 'react';
import './BeginSection.css';

const BeginSection = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.z = Math.random() * 20 + 1;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.3 + 0.1;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.opacity = Math.random() * 0.2 + 0.1;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        if (this.y > canvas.height + 10) {
          this.reset();
        }
        if (this.x < 0 || this.x > canvas.width) {
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      }
    }

    for (let i = 0; i < 60; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="beginsection-wrapper">
      <div 
        className="beginsection-hero-bg"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200')"
        }}
      />
      <div className="beginsection-hero-overlay" />
      
      <canvas ref={canvasRef} className="beginsection-canvas" />
      
      <div className="beginsection-container">
        <div className="beginsection-content">
          <div className="beginsection-icon-wrapper">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <path d="M30 40 L20 30 L30 20 M50 40 L60 30 L50 20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="40" cy="30" r="10" fill="white" opacity="0.9"/>
            </svg>
          </div>
          
          <h1 className="beginsection-title">
            Together, we can<br />make a difference!
          </h1>
          
          <div className="beginsection-button-group">
            <button 
              className="beginsection-button beginsection-button-primary"
              onClick={() => window.open('https://greennbunchhloanss.vercel.app/', '_blank')}
            >
              <span>Explore Green Bunch Loans</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="beginsection-arrow">
                <path d="M7 3 L14 10 L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <button 
              className="beginsection-button beginsection-button-secondary"
              onClick={() => window.open('https://greennbunchhgroup.vercel.app/', '_blank')}
            >
              <span>Explore Green Bunch Group</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="beginsection-arrow">
                <path d="M7 3 L14 10 L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeginSection;