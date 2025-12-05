import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Home Loan Customer",
      content: "Getting my home loan approved was seamless. The interest rates were competitive and the documentation process was hassle-free. Highly recommend their services!",
      rating: 5
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Real Estate Investor",
      content: "Invested in multiple properties through their platform. The transparency and support throughout the buying process made real estate investment so much easier.",
      rating: 5
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Business Loan Client",
      content: "Secured a business loan within 48 hours. Their team understood my needs and provided flexible repayment options. Excellent customer service!",
      rating: 5
    }
  ];

  return (
    <div className="testimonial-container">
      {/* 3D Buildings Background */}
      <div className="buildings-background">
        <div className="building building-1"></div>
        <div className="building building-2"></div>
        <div className="building building-3"></div>
        <div className="building building-4"></div>
        <div className="building building-5"></div>
      </div>

      {/* Floating Money Elements */}
      <div className="floating-elements">
        <div className="money-icon icon-1">₹</div>
        <div className="money-icon icon-2">₹</div>
        <div className="money-icon icon-3">₹</div>
        <div className="coin coin-1"></div>
        <div className="coin coin-2"></div>
        <div className="coin coin-3"></div>
      </div>

      <div className="testimonial-header">
        <h2>What Our Clients Say</h2>
        <p>Real experiences from real customers</p>
      </div>
      
      <div className="cards-wrapper">
        {testimonials.map((testimonial, index) => (
          <div 
            key={testimonial.id} 
            className={`testimonial-card card-${index + 1}`}
          >
            {/* 3D Icon on cards */}
            <div className="card-icon">
              {index === 0 && (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 22V12H15V22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {index === 1 && (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M2 20H22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M3 20V9L12 3L21 9V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 20V14H15V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 9H9M15 9H17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              )}
              {index === 2 && (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
                  <path d="M12 6V12L16 14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <text x="8" y="13" fill="white" fontSize="8" fontWeight="bold">₹</text>
                </svg>
              )}
            </div>

            <div className="card-content">
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonial.content}</p>
              <div className="client-info">
                <div className="client-avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="client-details">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;