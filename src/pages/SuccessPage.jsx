import React, { useEffect, useState } from 'react';
import GoldDivider from '../components/GoldDivider';
import { ShoppingBag, FileText } from 'lucide-react';

const SuccessPage = ({ orderId, onGoToProducts, onGoToAccount }) => {
  const [particles, setParticles] = useState([]);

  // Generate particles data on mount
  useEffect(() => {
    const tempParticles = [];
    for (let i = 0; i < 40; i++) {
      tempParticles.push({
        id: i,
        left: Math.random() * 100, // percentage
        size: Math.random() * 6 + 4, // size in px
        delay: Math.random() * 4, // delay in seconds
        duration: Math.random() * 5 + 4, // duration in seconds
        color: Math.random() > 0.5 ? 'var(--gold-light)' : 'var(--gold)',
        rotate: Math.random() * 360
      });
    }
    setParticles(tempParticles);
  }, []);

  return (
    <div style={{
      padding: '10rem 5% 6rem',
      minHeight: '100vh',
      maxWidth: '650px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5,
      textAlign: 'center',
      overflow: 'hidden'
    }}>
      {/* Gold Confetti Rain */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              top: '-20px',
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              borderRadius: p.id % 3 === 0 ? '50%' : '1px', // mixture of circles and square confetti
              transform: `rotate(${p.rotate}deg)`,
              opacity: 0,
              animation: `confettiFall ${p.duration}s cubic-bezier(0.25, 1, 0.5, 1) infinite`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>

      <div className="bg-mandala-dots"></div>

      <div 
        className="glass-panel"
        style={{
          padding: '4rem 2.5rem',
          border: '1px solid var(--glass-border)',
          borderRadius: '2px',
          boxShadow: 'var(--shadow-gold)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.75rem',
          animation: 'slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* Luxurious Self-Drawing Checkmark Animation */}
        <div style={{
          position: 'relative',
          width: '90px',
          height: '90px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '0.5rem'
        }}>
          {/* Animated golden ripple rings */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '1px solid var(--gold)',
            animation: 'goldRipple 2.5s cubic-bezier(0.1, 0.8, 0.3, 1) infinite'
          }}></div>
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '1px solid var(--gold-light)',
            animation: 'goldRipple 2.5s cubic-bezier(0.1, 0.8, 0.3, 1) infinite',
            animationDelay: '1.25s'
          }}></div>

          {/* Core circle */}
          <div style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(10,36,27,0.9) 0%, rgba(5,15,12,0.95) 100%)',
            border: '1px solid var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(212, 175, 55, 0.4)',
            zIndex: 2,
            animation: 'popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
          }}>
            {/* Self-drawing checkmark SVG */}
            <svg 
              width="36" 
              height="36" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="var(--gold-light)" 
              strokeWidth="2.5"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline 
                points="20 6 9 17 4 12" 
                style={{
                  strokeDasharray: 50,
                  strokeDashoffset: 50,
                  animation: 'drawCheck 0.8s ease-in-out forwards',
                  animationDelay: '0.5s'
                }}
              />
            </svg>
          </div>
        </div>

        <span style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
          fontSize: '0.8rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          animation: 'fadeInText 1s ease-out forwards',
          animationDelay: '0.8s',
          opacity: 0
        }}>
          TRANSACTION COMPLETED
        </span>

        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '2.4rem',
          fontWeight: '400',
          letterSpacing: '0.05em',
          color: 'var(--text-main)',
          animation: 'fadeInText 1s ease-out forwards',
          animationDelay: '1s',
          opacity: 0
        }}>
          Woven with Love
        </h2>

        <div style={{
          width: '100%',
          animation: 'fadeInText 1s ease-out forwards',
          animationDelay: '1.2s',
          opacity: 0
        }}>
          <GoldDivider />
        </div>

        <p style={{
          fontSize: '0.95rem',
          lineHeight: '1.8',
          color: 'var(--text-muted)',
          maxWidth: '450px',
          animation: 'fadeInText 1s ease-out forwards',
          animationDelay: '1.4s',
          opacity: 0
        }}>
          Your order has been recorded successfully. The master artisans of **rathi** have been commissioned for your custom weave.
        </p>

        <div style={{
          backgroundColor: 'rgba(2, 4, 4, 0.55)',
          border: '1px solid rgba(212, 175, 55, 0.12)',
          padding: '1.25rem 2rem',
          borderRadius: '2px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
          animation: 'fadeInText 1.2s ease-out forwards',
          animationDelay: '1.6s',
          opacity: 0,
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.4)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>ORDER ID REFERENCE</span>
          <strong style={{ fontSize: '1.2rem', color: 'var(--gold-light)', letterSpacing: '0.08em' }}>{orderId || 'ord_9f88s2a'}</strong>
        </div>

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          marginTop: '1.5rem',
          width: '100%',
          flexWrap: 'wrap',
          animation: 'fadeInText 1.2s ease-out forwards',
          animationDelay: '1.8s',
          opacity: 0
        }}>
          <button
            onClick={onGoToProducts}
            className="gold-border-btn"
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', minWidth: '180px' }}
          >
            <ShoppingBag size={14} /> NEW SHOPPING
          </button>
          <button
            onClick={onGoToAccount}
            className="gold-solid-btn"
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', minWidth: '180px' }}
          >
            <FileText size={14} /> ORDER HISTORY
          </button>
        </div>
      </div>

      {/* Embedded Animations CSS */}
      <style>{`
        @keyframes drawCheck {
          to {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes popIn {
          0% {
            transform: scale(0.6);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes goldRipple {
          0% {
            transform: scale(0.8);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.4);
            opacity: 0;
          }
        }

        @keyframes fadeInText {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(-20px) rotate(0deg) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(100vh) rotate(720deg) scale(0.6);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default SuccessPage;
