import React from 'react';
import './GreenBunchFeatures.css';

const FloatingParticle = ({ delay, duration, startX, startY }) => (
  <div
    className="greenbunchfeatures-floating-particle"
    style={{
      left: `${startX}%`,
      top: `${startY}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    }}
  />
);

// Icon Components
const ZapIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const LockIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const MessageIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const CloudIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
  </svg>
);

const BotIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
    <circle cx="12" cy="5" r="2"></circle>
    <path d="M12 7v4"></path>
    <line x1="8" y1="16" x2="8" y2="16"></line>
    <line x1="16" y1="16" x2="16" y2="16"></line>
  </svg>
);

const ChartIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

const FeatureCard = ({ IconComponent, title, description, index }) => {
  return (
    <div
      className="greenbunchfeatures-feature-card-wrapper"
      style={{
        animationDelay: `${index * 0.1}s`,
      }}
    >
      <div className="greenbunchfeatures-card-glow" />
      
      <div className="greenbunchfeatures-feature-card">
        <div className="greenbunchfeatures-card-bg-decoration" />
        
        <div className="greenbunchfeatures-card-content">
          <div className="greenbunchfeatures-icon-wrapper">
            <IconComponent />
          </div>
          
          <h3 className="greenbunchfeatures-feature-title">{title}</h3>
          <p className="greenbunchfeatures-feature-description">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default function GreenBunchFeatures() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
  }));

  const features = [
    {
      IconComponent: ZapIcon,
      title: "Quick Approvals",
      description: "Fast loan processing with instant approvals. Get your funds when you need them most.",
    },
    {
      IconComponent: LockIcon,
      title: "Secure Transactions",
      description: "Bank-level encryption to protect your financial data and property documents.",
    },
    {
      IconComponent: MessageIcon,
      title: "24/7 Support",
      description: "We're here to assist — anytime you need guidance on loans or real estate.",
    },
    {
      IconComponent: CloudIcon,
      title: "Digital Solutions",
      description: "Complete loan and property management accessible from anywhere, anytime.",
    },
    {
      IconComponent: BotIcon,
      title: "Smart Processing",
      description: "AI-powered loan assessment for accurate eligibility and better interest rates.",
    },
    {
      IconComponent: ChartIcon,
      title: "Investment Insights",
      description: "Smart analytics for property investments and loan portfolio management.",
    },
  ];

  return (
    <div className="greenbunchfeatures-container">
      {particles.map((particle, i) => (
        <FloatingParticle key={i} {...particle} />
      ))}

      <div className="greenbunchfeatures-bg-decoration-top" />
      <div className="greenbunchfeatures-bg-decoration-bottom" />
      
      <div className="greenbunchfeatures-content-wrapper">
        <div className="greenbunchfeatures-header-section">
          <h1 className="greenbunchfeatures-main-title">
            Why Choose Green Bunch?
          </h1>
          <p className="greenbunchfeatures-subtitle">Your Trusted Partner for Loans & Real Estate Solutions</p>
        </div>

        <div className="greenbunchfeatures-features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}