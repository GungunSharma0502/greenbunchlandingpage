import React from 'react';

const HeroSection = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#1a1a1a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    backgroundArc: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      height: '45%',
      backgroundColor: '#f5f5f5',
      borderRadius: '50% 50% 0 0 / 18% 18% 0 0',
      zIndex: 0,
    },
    floatingShape: {
      position: 'absolute',
      borderRadius: '20px',
      opacity: 0.08,
      animation: 'float 8s ease-in-out infinite',
    },
    shape1: {
      width: '150px',
      height: '150px',
      background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
      bottom: '15%',
      left: '10%',
      animationDelay: '0s',
      transform: 'rotate(45deg)',
    },
    shape2: {
      width: '120px',
      height: '120px',
      background: 'linear-gradient(135deg, #2E7D32, #43A047)',
      bottom: '25%',
      right: '15%',
      animationDelay: '2s',
      borderRadius: '50%',
    },
    shape3: {
      width: '100px',
      height: '100px',
      background: 'linear-gradient(135deg, #66BB6A, #81C784)',
      bottom: '35%',
      left: '25%',
      animationDelay: '4s',
      clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
    },
    shape4: {
      width: '180px',
      height: '180px',
      background: 'linear-gradient(135deg, #388E3C, #4CAF50)',
      bottom: '20%',
      right: '30%',
      animationDelay: '1s',
      borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
    },
    shape5: {
      width: '90px',
      height: '90px',
      background: 'linear-gradient(135deg, #81C784, #A5D6A7)',
      bottom: '40%',
      right: '8%',
      animationDelay: '3s',
      borderRadius: '20px',
      transform: 'rotate(25deg)',
    },
    leftLineContainer: {
      position: 'absolute',
      top: '15%',
      left: '8%',
      transform: 'rotate(-35deg)',
      zIndex: 1,
    },
    leftLine1: {
      width: '70px',
      height: '4px',
      background: 'linear-gradient(90deg, #d4a574, #e8c9a8)',
      borderRadius: '2px',
      marginBottom: '8px',
    },
    leftLine2: {
      width: '50px',
      height: '4px',
      background: 'linear-gradient(90deg, #d4a574, #e8c9a8)',
      borderRadius: '2px',
      marginLeft: '10px',
    },
    rightLineContainer: {
      position: 'absolute',
      top: '20%',
      right: '10%',
      transform: 'rotate(35deg)',
      zIndex: 1,
    },
    rightLine1: {
      width: '70px',
      height: '4px',
      background: 'linear-gradient(90deg, #d4a574, #e8c9a8)',
      borderRadius: '2px',
      marginBottom: '8px',
    },
    rightLine2: {
      width: '50px',
      height: '4px',
      background: 'linear-gradient(90deg, #d4a574, #e8c9a8)',
      borderRadius: '2px',
      marginLeft: '10px',
    },
    content: {
      textAlign: 'center',
      position: 'relative',
      zIndex: 2,
      padding: '20px',
    },
    subtitle: {
      color: '#999',
      fontSize: '14px',
      marginBottom: '10px',
      letterSpacing: '1px',
    },
    title: {
      color: '#ffffff',
      fontSize: '56px',
      fontWeight: '600',
      marginBottom: '30px',
      lineHeight: '1.2',
    },
    italic: {
      fontStyle: 'italic',
      fontWeight: '400',
    },
    trialButton: {
      backgroundColor: '#6b7aea',
      color: '#ffffff',
      border: 'none',
      padding: '12px 40px',
      fontSize: '16px',
      borderRadius: '6px',
      cursor: 'pointer',
      marginBottom: '60px',
      fontWeight: '500',
      transition: 'all 0.3s ease',
    },
    cardsContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      gap: '0px',
      position: 'relative',
      marginTop: '60px',
      height: '520px',
      marginBottom: '-40px',
    },
    card: {
      width: '340px',
      height: '480px',
      borderRadius: '20px',
      padding: '35px 30px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
      transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    cardGreen: {
      background: 'linear-gradient(135deg, #4CAF50, #66BB6A, #81C784)',
      transform: 'rotate(-8deg) translateX(40px) translateY(-10px)',
      zIndex: 1,
    },
    cardBlue: {
      background: 'linear-gradient(135deg, #2E7D32, #43A047, #66BB6A)',
      transform: 'rotate(8deg) translateX(-40px) translateY(-35px)',
      zIndex: 2,
    },
    cardHover: {
      transform: 'rotate(0deg) translateY(-30px) scale(1.08)',
      zIndex: 10,
      boxShadow: '0 35px 70px rgba(0,0,0,0.5)',
    },
    cardLogo: {
      color: 'rgba(255,255,255,0.95)',
      fontSize: '22px',
      fontWeight: 'bold',
      letterSpacing: '2px',
      marginBottom: '20px',
      fontStyle: 'italic',
    },
    cardIcon: {
      position: 'absolute',
      top: '35px',
      right: '30px',
      fontSize: '40px',
    },
    wavePattern: {
      position: 'absolute',
      top: '20%',
      left: '0%',
      width: '100%',
      height: '120px',
      opacity: 0.3,
      pointerEvents: 'none',
    },
    cardContent: {
      position: 'relative',
      zIndex: 2,
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
    cardTitle: {
      fontSize: '28px',
      marginBottom: '15px',
      fontWeight: '700',
      color: '#ffffff',
      textAlign: 'left',
    },
    cardDescription: {
      fontSize: '15px',
      lineHeight: '1.6',
      color: 'rgba(255,255,255,0.9)',
      marginBottom: '25px',
      textAlign: 'left',
    },
    featuresList: {
      listStyle: 'none',
      padding: 0,
      margin: '0 0 30px 0',
      textAlign: 'left',
    },
    featureItem: {
      fontSize: '14px',
      color: 'rgba(255,255,255,0.85)',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    checkIcon: {
      width: '18px',
      height: '18px',
      backgroundColor: 'rgba(255,255,255,0.3)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '11px',
      fontWeight: 'bold',
      flexShrink: 0,
    },
    cardButton: {
      width: '100%',
      padding: '14px 28px',
      backgroundColor: 'rgba(255,255,255,0.25)',
      border: '2px solid rgba(255,255,255,0.4)',
      borderRadius: '10px',
      color: '#ffffff',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: 'auto',
      position: 'relative',
      zIndex: 3,
    },
    cardButtonHover: {
      backgroundColor: 'rgba(255,255,255,0.35)',
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    },
    loopDecoration: {
      position: 'absolute',
      bottom: '140px',
      left: '20%',
      width: '50px',
      height: '70px',
      border: '3px solid rgba(255,255,255,0.25)',
      borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
      transform: 'rotate(15deg)',
      zIndex: 1,
    },
  };

  const [hoveredCard, setHoveredCard] = React.useState(null);
  const [buttonHover, setButtonHover] = React.useState({loans: false, group: false});

  // CSS animations
  const styleSheet = `
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      25% { transform: translateY(-20px) rotate(5deg); }
      50% { transform: translateY(-40px) rotate(0deg); }
      75% { transform: translateY(-20px) rotate(-5deg); }
    }
  `;

  return (
    <>
      <style>{styleSheet}</style>
      <div style={styles.container}>
        {/* Background Arc */}
        <div style={styles.backgroundArc}></div>

        {/* Floating 3D Shapes */}
        <div style={{...styles.floatingShape, ...styles.shape1}}></div>
        <div style={{...styles.floatingShape, ...styles.shape2}}></div>
        <div style={{...styles.floatingShape, ...styles.shape3}}></div>
        <div style={{...styles.floatingShape, ...styles.shape4}}></div>
        <div style={{...styles.floatingShape, ...styles.shape5}}></div>

        {/* Decorative Lines - Left */}
        <div style={styles.leftLineContainer}>
          <div style={styles.leftLine1}></div>
          <div style={styles.leftLine2}></div>
        </div>

        {/* Decorative Lines - Right */}
        <div style={styles.rightLineContainer}>
          <div style={styles.rightLine1}></div>
          <div style={styles.rightLine2}></div>
        </div>

        <div style={styles.content}>
          <div style={styles.subtitle}>Welcome to the Future.</div>
          <h1 style={styles.title}>
            Choose Your <span style={styles.italic}>Platform</span>
          </h1>
          <button
            style={styles.trialButton}
            onMouseOver={(e) => e.target.style.backgroundColor = '#5a6bd8'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#6b7aea'}
          >
            Get Started
          </button>

          <div style={styles.cardsContainer}>
            {/* Green Card - Loans */}
            <div
              style={{
                ...styles.card,
                ...styles.cardGreen,
                ...(hoveredCard === 'loans' ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCard('loans')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardLogo}>LOANS</div>
              <div style={styles.cardIcon}>💰</div>

              <svg style={styles.wavePattern} viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.1)"/>
              </svg>

              <div style={styles.cardContent}>
                <h2 style={styles.cardTitle}>Green Bunch Loans</h2>
                <p style={styles.cardDescription}>
                  Smart, fast, and reliable loan solutions designed to support individuals and businesses.
                </p>
                <ul style={styles.featuresList}>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Quick Approvals
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Paperless Process
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Transparent Policies
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Secure & Trusted
                  </li>
                </ul>
              </div>

              <button
                style={{
                  ...styles.cardButton,
                  ...(buttonHover.loans ? styles.cardButtonHover : {}),
                }}
                onMouseEnter={() => setButtonHover({...buttonHover, loans: true})}
                onMouseLeave={() => setButtonHover({...buttonHover, loans: false})}
                onClick={() => window.open('https://greennbunchhloanss.vercel.app/', '_blank')}
              >
                Launch Platform →
              </button>

              <div style={styles.loopDecoration}></div>
            </div>

            {/* Blue Card - Group */}
            <div
              style={{
                ...styles.card,
                ...styles.cardBlue,
                ...(hoveredCard === 'group' ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCard('group')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.cardLogo}>GROUP</div>
              <div style={styles.cardIcon}>🏢</div>

              <svg style={styles.wavePattern} viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.1)"/>
              </svg>

              <div style={styles.cardContent}>
                <h2 style={styles.cardTitle}>Green Bunch Group</h2>
                <p style={styles.cardDescription}>
                  A rapidly growing business group offering real estate, financial services, and modern business solutions.
                </p>
                <ul style={styles.featuresList}>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Strategic Innovation
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Market Leadership
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Customer-Centric
                  </li>
                  <li style={styles.featureItem}>
                    <span style={styles.checkIcon}>✓</span>
                    Long-Term Value
                  </li>
                </ul>
              </div>

              <button
                style={{
                  ...styles.cardButton,
                  ...(buttonHover.group ? styles.cardButtonHover : {}),
                }}
                onMouseEnter={() => setButtonHover({...buttonHover, group: true})}
                onMouseLeave={() => setButtonHover({...buttonHover, group: false})}
                onClick={() => window.open('https://greennbunchhgroup.vercel.app/', '_blank')}
              >
                Launch Platform →
              </button>

              <div style={styles.loopDecoration}></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;