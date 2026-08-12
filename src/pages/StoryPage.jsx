import React, { useEffect } from 'react';
import GoldDivider from '../components/GoldDivider';

const StoryPage = () => {
  // Local IntersectionObserver to reveal scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
      elements.forEach((el) => observer.observe(el));
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{
      padding: '8rem 5% 6rem',
      minHeight: '100vh',
      maxWidth: '1000px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5
    }}>
      <div className="bg-mandala-dots"></div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="scroll-reveal">
        <span style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.35em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          ESTABLISHED IN HERITAGE
        </span>
        <h2 style={{
          fontSize: '2.8rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          Our Story
        </h2>
        <GoldDivider />
      </div>

      {/* Main Story Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '4.5rem',
        alignItems: 'center',
        marginBottom: '6rem'
      }}>
        {/* Left Side: Video container */}
        <div 
          className="scroll-reveal-left"
          style={{
            position: 'relative',
            borderRadius: '2px',
            border: '1px solid rgba(212, 175, 55, 0.15)',
            padding: '1rem',
            background: 'rgba(10, 30, 23, 0.2)',
            boxShadow: 'var(--shadow-gold)'
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: '420px',
              objectFit: 'cover',
              borderRadius: '2px',
              filter: 'contrast(1.05) brightness(0.85)'
            }}
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            left: '-2rem',
            padding: '1.5rem',
            borderRadius: '2px',
            width: '180px',
            textAlign: 'center'
          }} className="glass-panel">
            <span className="gold-text" style={{ fontSize: '1.8rem', fontWeight: '500', display: 'block' }}>100%</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              Handcrafted Loom Craft
            </span>
          </div>
        </div>

        {/* Right Side: Philosophy Text */}
        <div className="scroll-reveal-right" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.7rem',
            fontStyle: 'italic',
            color: 'var(--gold-light)',
            lineHeight: '1.4'
          }}>
            "Every stitch tells a history, every drape sings a saga."
          </h3>
          
          <p style={{
            fontSize: '0.95rem',
            lineHeight: '1.85',
            color: 'var(--text-muted)',
            textAlign: 'justify'
          }}>
            At <strong>rathi</strong>, we believe clothing is more than just thread—it is a sacred language passed down across generations. Our collection features exclusively handcrafted Sarees and Kurtas, sourced directly from master artisans who keep traditional loom and embroidery styles alive.
          </p>

          <p style={{
            fontSize: '0.95rem',
            lineHeight: '1.85',
            color: 'var(--text-muted)',
            textAlign: 'justify'
          }}>
            From Varanasi's divine gold zari brocades on pure silk to the delicate shadows of Lucknow's hand-embroidered Chikankari georgettes, each piece is a labor of love. We dedicate weeks, sometimes months, to creating a single garment—ensuring every garment meets the absolute pinnacle of luxury ethnic couture.
          </p>
        </div>
      </div>

      {/* Additional Story Content: The Loom Pillars */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '2.5rem',
        borderTop: '1px solid rgba(212, 175, 55, 0.1)',
        paddingTop: '4rem'
      }}>
        {/* Pillar 1 */}
        <div className="glass-panel scroll-reveal reveal-delay-1" style={{ padding: '2rem', borderRadius: '2px', border: '1px solid var(--glass-border)' }}>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>🕸️</span>
          <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)', fontSize: '0.9rem', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>
            ARTISANAL LOOMS
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            We collaborate with over 150 legacy weaver families, offering fair direct wages and ensuring ancestral techniques are sustained for generations.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className="glass-panel scroll-reveal reveal-delay-2" style={{ padding: '2rem', borderRadius: '2px', border: '1px solid var(--glass-border)' }}>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>⏳</span>
          <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)', fontSize: '0.9rem', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>
            SLOW FASHION
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            By rejecting mass manufacturing, we promote slow fashion. Every weave is unique and designed to endure as a timeless heirloom of your wardrobe.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className="glass-panel scroll-reveal reveal-delay-3" style={{ padding: '2rem', borderRadius: '2px', border: '1px solid var(--glass-border)' }}>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>🌱</span>
          <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)', fontSize: '0.9rem', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>
            ETHICAL SOURCING
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Our silks and georgettes are sourced responsibly, relying on organic dyes and hand-spun materials where possible to reduce ecological footprint.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
