import React, { useEffect, useState } from 'react';

const Loader = ({ onFinished }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out animation after 3.2 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 3200);

    // Call finished callback after 4.0 seconds (giving 800ms for smooth cinematic blur fadeout)
    const finishTimer = setTimeout(() => {
      if (onFinished) onFinished();
    }, 4000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinished]);

  const logoText = "RATHI";

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#020404',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        opacity: fadeOut ? 0 : 1,
        visibility: fadeOut ? 'hidden' : 'visible',
        filter: fadeOut ? 'blur(15px)' : 'none',
        transform: fadeOut ? 'scale(1.05)' : 'scale(1)',
        pointerEvents: 'none'
      }}
    >
      {/* Background radial gold glow ring */}
      <div 
        style={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 70%)',
          animation: 'loaderGlow 4s ease-in-out infinite',
          zIndex: 1
        }}
      />

      {/* Loom mandala outline */}
      <div 
        style={{
          position: 'relative',
          width: '120px',
          height: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2.5rem',
          zIndex: 2
        }}
      >
        {/* Concentric rotating gold rings */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '1px dashed rgba(212, 175, 55, 0.25)',
          animation: 'loaderRotateClockwise 12s linear infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '85%',
          height: '85%',
          borderRadius: '50%',
          border: '1px dotted rgba(212, 175, 55, 0.2)',
          animation: 'loaderRotateCounter 8s linear infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '20px',
          height: '20px',
          border: '1px solid var(--gold)',
          transform: 'rotate(45deg)',
          animation: 'loaderPulse 2s ease-in-out infinite'
        }}></div>
      </div>

      {/* Brand Name Letter-by-Letter Cinematic Reveal */}
      <div 
        style={{
          display: 'flex',
          gap: '0.35rem',
          zIndex: 2,
          marginBottom: '0.75rem'
        }}
      >
        {logoText.split("").map((char, index) => (
          <span
            key={index}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'calc(1.8rem + 1vw)',
              fontWeight: '400',
              color: 'var(--gold)',
              letterSpacing: '0.15em',
              textShadow: '0 0 15px rgba(212, 175, 55, 0.25)',
              opacity: 0,
              display: 'inline-block',
              animation: 'letterReveal 1s cubic-bezier(0.25, 1, 0.5, 1) forwards',
              animationDelay: `${0.2 + index * 0.08}s`
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <span 
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '0.8rem',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          opacity: 0,
          zIndex: 2,
          animation: 'subtitleReveal 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards',
          animationDelay: '1.4s'
        }}
      >
        Loomed in Heritage
      </span>

      {/* Progress Bar */}
      <div 
        style={{
          width: '180px',
          height: '1px',
          backgroundColor: 'rgba(212, 175, 55, 0.12)',
          position: 'relative',
          marginTop: '2.5rem',
          zIndex: 2,
          overflow: 'hidden'
        }}
      >
        <div 
          style={{
            height: '100%',
            backgroundColor: 'var(--gold)',
            width: '0%',
            animation: 'fillProgress 3s cubic-bezier(0.1, 0.8, 0.2, 1) forwards'
          }}
        />
      </div>

      {/* Injected Loader Keyframes */}
      <style>{`
        @keyframes letterReveal {
          from {
            opacity: 0;
            filter: blur(8px);
            transform: translateY(12px) scale(1.15);
          }
          to {
            opacity: 1;
            filter: blur(0);
            transform: translateY(0) scale(1);
          }
        }

        @keyframes subtitleReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 0.8;
            transform: translateY(0);
          }
        }

        @keyframes fillProgress {
          to {
            width: 100%;
          }
        }

        @keyframes loaderGlow {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        @keyframes loaderRotateClockwise {
          to { transform: rotate(360deg); }
        }

        @keyframes loaderRotateCounter {
          to { transform: rotate(-360deg); }
        }

        @keyframes loaderPulse {
          0%, 100% { transform: rotate(45deg) scale(0.95); opacity: 0.7; }
          50% { transform: rotate(45deg) scale(1.15); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Loader;
