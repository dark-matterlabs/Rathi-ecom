import React, { useEffect, useState } from 'react';
import GoldDivider from '../components/GoldDivider';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { medusa } from '../services/medusa';

const HomePage = ({ setCurrentPage }) => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load new arrivals (first 2 products for highlight)
  useEffect(() => {
    const fetchArrivals = async () => {
      setLoading(true);
      try {
        const data = await medusa.getProducts();
        // Take the first two as new arrivals
        setNewArrivals(data.slice(0, 2));
      } catch (err) {
        console.error("Error loading arrivals:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArrivals();
  }, []);

  // Local scroll observer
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
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [newArrivals, loading]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Hero Section with Cinematic Video Background */}
      <section style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Background Video */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none'
        }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.35) contrast(1.1)'
            }}
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video Overlay Glow */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          background: 'radial-gradient(circle at center, transparent 30%, rgba(5, 10, 9, 0.8) 100%)'
        }}></div>

        {/* Hero Content Overlay */}
        <div 
          className="animate-slide-up"
          style={{
            position: 'relative',
            zIndex: 3,
            textAlign: 'center',
            padding: '0 1.5rem',
            maxWidth: '900px'
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--gold)',
            fontSize: '0.9rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '1.5rem'
          }}>
            Handcrafted Traditional Couture
          </span>

          <h2 className="gold-text" style={{
            fontSize: 'calc(2rem + 2.5vw)',
            fontWeight: '400',
            letterSpacing: '0.2em',
            lineHeight: '1.2',
            marginBottom: '1.5rem',
            textShadow: '0 0 30px rgba(212, 175, 55, 0.25)'
          }}>
            RATHI
          </h2>

          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(0.9rem + 0.3vw)',
            fontStyle: 'italic',
            color: 'var(--text-main)',
            maxWidth: '650px',
            margin: '0 auto 2.5rem',
            lineHeight: '1.8',
            opacity: 0.9,
            letterSpacing: '0.05em'
          }}>
            "Where thread meets heritage, and garments write poetry."
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setCurrentPage('products')}
              className="gold-solid-btn"
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              EXPLORE COUTURE <ArrowRight size={16} />
            </button>
            <button
              onClick={() => setCurrentPage('story')}
              className="gold-border-btn"
            >
              OUR LEGACY
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: 0.6,
          fontSize: '0.65rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          animation: 'pulseGold 2s infinite'
        }}>
          <span>Scroll</span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, var(--gold), transparent)'
          }}></div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section style={{
        padding: '8rem 5% 5rem',
        backgroundColor: 'var(--bg-color)',
        position: 'relative',
        zIndex: 4
      }}>
        <div className="bg-mandala-dots"></div>

        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--gold)',
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              JUST OF THE LOOM
            </span>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '400',
              letterSpacing: '0.12em',
              color: 'var(--text-main)'
            }}>
              New Arrivals
            </h2>
            <GoldDivider />
          </div>

          {loading ? (
            <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
              <div className="skeleton" style={{ flex: 1, height: '400px' }}></div>
              <div className="skeleton" style={{ flex: 1, height: '400px' }}></div>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3.5rem'
            }}>
              {newArrivals.map((prod, idx) => (
                <div
                  key={prod.id}
                  className={`glass-card ${idx === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right'}`}
                  style={{
                    padding: '1.5rem',
                    cursor: 'pointer',
                    borderRadius: '2px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                  onClick={() => {
                    setCurrentPage('products');
                  }}
                >
                  <div style={{ height: '360px', overflow: 'hidden', position: 'relative', borderRadius: '2px' }}>
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.06)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'var(--gold)',
                      color: 'var(--bg-darker)',
                      fontSize: '0.6rem',
                      fontWeight: '700',
                      letterSpacing: '0.15em',
                      padding: '0.3rem 0.8rem',
                      textTransform: 'uppercase',
                      borderRadius: '1px'
                    }}>
                      New Arrival
                    </div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{prod.category}</span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '400', letterSpacing: '0.05em', margin: '0.2rem 0' }}>{prod.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>{prod.subtitle}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(212, 175, 55, 0.05)', paddingTop: '0.75rem', marginTop: 'auto' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: '500', color: 'var(--gold-light)' }}>{formatPrice(prod.price)}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Shop Now</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Story Teaser Banner */}
      <section style={{
        padding: '6rem 5%',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        zIndex: 4,
        borderTop: '1px solid rgba(212, 175, 55, 0.08)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.08)'
      }}>
        <div 
          className="glass-panel scroll-reveal"
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            padding: '4rem 3rem',
            textAlign: 'center',
            borderRadius: '2px',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-gold)',
            backgroundImage: 'radial-gradient(circle at center, rgba(10, 36, 27, 0.25) 0%, transparent 80%)'
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--gold)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            display: 'block',
            marginBottom: '1rem'
          }}>
            THE ART OF HANDLOOM
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.2rem',
            fontWeight: '400',
            letterSpacing: '0.05em',
            color: 'var(--text-main)',
            marginBottom: '1.5rem',
            lineHeight: '1.3'
          }}>
            Weaving Legacies, Drape by Drape
          </h2>
          <p style={{
            fontSize: '0.95rem',
            lineHeight: '1.8',
            color: 'var(--text-muted)',
            maxWidth: '700px',
            margin: '0 auto 2.5rem',
            textAlign: 'center'
          }}>
            Our sarees and kurtas are born in legacy craft hubs of India. We support rural master weavers preserving ancestral techniques of gold zari knotting and shadow Chikankari embroidery. Read how slow fashion is keeping legacy alive.
          </p>
          <button
            onClick={() => setCurrentPage('story')}
            className="gold-solid-btn"
          >
            DISCOVER OUR LEGACY
          </button>
        </div>
      </section>

      {/* Featured Collections Teaser (Saree & Kurta Blocks) */}
      <section style={{
        padding: '6rem 5% 5rem',
        backgroundColor: 'var(--bg-color)',
        position: 'relative',
        zIndex: 4
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="scroll-reveal" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '4rem',
            borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
            paddingBottom: '2rem'
          }}>
            <div>
              <span style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--gold)',
                fontSize: '0.8rem',
                letterSpacing: '0.3em',
                display: 'block',
                marginBottom: '0.5rem'
              }}>
                OUR CATALOG
              </span>
              <h2 style={{
                fontSize: '2.2rem',
                fontWeight: '400',
                letterSpacing: '0.1em'
              }}>
                Curated Masterpieces
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage('products')}
              className="gold-border-btn"
              style={{ padding: '0.5rem 1.5rem', fontSize: '0.75rem' }}
            >
              VIEW ALL COUTURE
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem'
          }}>
            {/* Saree Card */}
            <div 
              className="glass-card scroll-reveal-left"
              style={{
                padding: '1.25rem',
                cursor: 'pointer',
                borderRadius: '2px'
              }}
              onClick={() => setCurrentPage('products')}
            >
              <div style={{ height: '380px', overflow: 'hidden', position: 'relative', marginBottom: '1.5rem' }}>
                <img 
                  src="/images/banarasi_saree.png" 
                  alt="Saree Collection" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }} 
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: 'rgba(5, 10, 9, 0.7)',
                  border: '1px solid var(--gold)',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: 'var(--gold-light)'
                }}>
                  HERITAGE
                </div>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '400', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>The Saree Collection</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Hand-knotted gold zari, royal Banarasi, and light Chanderi weaves.</p>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.15em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                BROWSE SAREES <ArrowRight size={12} />
              </span>
            </div>

            {/* Kurta Card */}
            <div 
              className="glass-card scroll-reveal-right"
              style={{
                padding: '1.25rem',
                cursor: 'pointer',
                borderRadius: '2px'
              }}
              onClick={() => setCurrentPage('products')}
            >
              <div style={{ height: '380px', overflow: 'hidden', position: 'relative', marginBottom: '1.5rem' }}>
                <img 
                  src="/images/chikankari_anarkali.png" 
                  alt="Kurta Collection" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: 'rgba(5, 10, 9, 0.7)',
                  border: '1px solid var(--gold)',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: 'var(--gold-light)'
                }}>
                  EMBROIDERED
                </div>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '400', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>The Kurta Collection</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Exquisite shadow Chikankari, raw silk, and Jamawar designs.</p>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.15em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                BROWSE KURTAS <ArrowRight size={12} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews/Testimonials Teaser Banner */}
      <section style={{
        padding: '2rem 5% 8rem',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        zIndex: 4
      }}>
        <div 
          className="glass-panel scroll-reveal"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '3.5rem',
            textAlign: 'center',
            borderRadius: '2px',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-gold)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
          }}
        >
          <Quote size={36} style={{ color: 'var(--gold)', opacity: 0.5 }} />
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.6rem',
            fontStyle: 'italic',
            color: 'var(--text-main)'
          }}>
            "The Varanasi Saree is an absolute masterpiece. The pure Katan silk is thick yet drapes so gracefully. Heritage in every thread."
          </h3>
          <div>
            <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--gold)', justifyContent: 'center', marginBottom: '0.25rem' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} fill="var(--gold)" />
              ))}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>Priyanka S., Verified Buyer</span>
          </div>

          <button
            onClick={() => setCurrentPage('reviews')}
            className="gold-border-btn"
            style={{ marginTop: '1rem', fontSize: '0.75rem', padding: '0.6rem 2rem' }}
          >
            READ ALL CLIENT TESTIMONIALS
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
