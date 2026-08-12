import React, { useState, useEffect } from 'react';
import { medusa } from '../services/medusa';
import GoldDivider from '../components/GoldDivider';
import { Star, CheckCircle2, Plus, Check } from 'lucide-react';

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState(null);
  
  // Form State
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Load reviews on mount
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const data = await medusa.getReviews();
        setReviews(data);
      } catch (err) {
        console.error("Error loading reviews:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!author || !title || !body) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const newReview = await medusa.addReview({ author, rating, title, body });
      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);

      setSuccess(true);
      setAuthor('');
      setRating(5);
      setTitle('');
      setBody('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Failed to post review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Stats
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : "0.0";

  const distribution = [5, 4, 3, 2, 1].map(stars => {
    const count = reviews.filter(r => r.rating === stars).length;
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    return { stars, count, percentage };
  });

  return (
    <div style={{
      padding: '8rem 5% 6rem',
      minHeight: '100vh',
      maxWidth: '1100px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5
    }}>
      <div className="bg-mandala-dots"></div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.35em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          CLIENT VOICES
        </span>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          Customer Reviews
        </h2>
        <GoldDivider />
      </div>

      {/* Scorecard and Review Submission Container */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '3.5rem',
        alignItems: 'start',
        marginBottom: '5rem'
      }}>
        {/* Left Side: Stats Scorecard */}
        <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--glass-border)', borderRadius: '2px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: 'var(--gold)', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>
            RATING OVERVIEW
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--text-main)', fontFamily: 'var(--font-serif)' }}>
              {avgRating}
            </div>
            <div>
              <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--gold)', marginBottom: '0.3rem' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={s <= Math.round(Number(avgRating)) ? "var(--gold)" : "none"} />
                ))}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Based on {totalReviews} reviews</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {distribution.map((d) => (
              <div key={d.stars} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem' }}>
                <span style={{ width: '45px', color: 'var(--text-muted)' }}>{d.stars} Star</span>
                <div style={{ flex: 1, height: '6px', backgroundColor: 'rgba(212, 175, 55, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${d.percentage}%`,
                    height: '100%',
                    backgroundColor: 'var(--gold)',
                    borderRadius: '3px',
                    transition: 'width 1s cubic-bezier(0.25, 1, 0.5, 1)'
                  }}></div>
                </div>
                <span style={{ width: '25px', textAlign: 'right', color: 'var(--text-muted)' }}>{d.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Submission Form */}
        <div className="glass-panel" style={{ padding: '2rem', border: '1px solid var(--glass-border)', borderRadius: '2px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: 'var(--gold)', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>
            LEAVE A TESTIMONIAL
          </h3>

          {error && (
            <div style={{ background: 'rgba(220, 53, 69, 0.15)', border: '1px solid rgba(220, 53, 69, 0.3)', color: '#ff6b6b', padding: '0.5rem', fontSize: '0.8rem', marginBottom: '1rem', textAlign: 'center' }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{ background: 'rgba(40, 167, 69, 0.15)', border: '1px solid rgba(40, 167, 69, 0.3)', color: '#28a745', padding: '0.5rem', fontSize: '0.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Check size={14} /> Review posted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Your Name</label>
              <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required style={formInputStyle} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rating</label>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    style={{ cursor: 'pointer', color: 'var(--gold)', padding: '2px' }}
                  >
                    <Star size={20} fill={s <= rating ? "var(--gold)" : "none"} />
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Review Headline</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Pure Katan perfection" required style={formInputStyle} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Review Details</label>
              <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={2} placeholder="Share your experience..." required style={{ ...formInputStyle, resize: 'none' }} />
            </div>

            <button type="submit" disabled={submitting} className="gold-solid-btn" style={{ width: '100%', padding: '0.65rem 0', fontSize: '0.75rem', letterSpacing: '0.15em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Plus size={14} /> {submitting ? 'SUBMITTING...' : 'POST TESTIMONIAL'}
            </button>
          </form>
        </div>
      </div>

      {/* Dynamic Fanning Reviews Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.2rem',
          letterSpacing: '0.15em',
          color: 'var(--gold)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
          paddingBottom: '0.75rem',
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          WHAT CLIENTS SAY ({totalReviews})
        </h3>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5rem 0' }}>
            <div className="skeleton" style={{ width: '290px', height: '390px', borderRadius: '4px' }} />
          </div>
        ) : reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '0.1em' }}>
            No reviews posted yet. Be the first to share your loom story!
          </div>
        ) : (
          <div className="testimonial-marquee">
            {[reviews, [...reviews].reverse()].map((rowReviews, rowIndex) => {
              const loopedReviews = [...rowReviews, ...rowReviews, ...rowReviews];
              return (
                <div
                  key={rowIndex}
                  className={`testimonial-row ${rowIndex === 1 ? 'testimonial-row-reverse' : ''}`}
                >
                  <div className="testimonial-track">
                    {loopedReviews.map((rev, index) => (
                      <button
                        key={`${rowIndex}-${rev.id}-${index}`}
                        type="button"
                        className="fan-card testimonial-card"
                        onClick={() => setSelectedReview(rev)}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
                            <div style={{ display: 'flex', gap: '0.1rem', color: 'var(--gold)' }}>
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} size={14} fill={s <= rev.rating ? "var(--gold)" : "none"} />
                              ))}
                            </div>
                          </div>

                          <h4 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.2rem',
                            fontStyle: 'italic',
                            fontWeight: '500',
                            color: 'var(--text-main)',
                            marginBottom: '0.75rem',
                            lineHeight: '1.3'
                          }}>
                            "{rev.title}"
                          </h4>

                          <p style={{
                            fontSize: '0.85rem',
                            lineHeight: '1.6',
                            color: 'var(--text-muted)',
                            display: '-webkit-box',
                            WebkitLineClamp: 5,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            textAlign: 'justify'
                          }}>
                            {rev.body}
                          </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid rgba(212, 175, 55, 0.08)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', gap: '1rem' }}>
                            <strong style={{ color: 'var(--gold-light)' }}>{rev.author}</strong>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', whiteSpace: 'nowrap' }}>{formatDate(rev.date)}</span>
                          </div>

                          {rev.verified && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--gold)', fontSize: '0.65rem', fontWeight: '500', letterSpacing: '0.05em' }}>
                              <CheckCircle2 size={11} /> <span>VERIFIED BUYER</span>
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Screen Review Detail Modal */}
      {selectedReview && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(2, 4, 4, 0.85)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1001,
          animation: 'fadeIn 0.3s ease-out'
        }}
        onClick={() => setSelectedReview(null)}
        >
          <div 
            className="glass-panel"
            style={{
              width: '90%',
              maxWidth: '600px',
              padding: '3rem 2.5rem',
              borderRadius: '4px',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), var(--shadow-gold)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              position: 'relative',
              animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedReview(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--gold)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Stars */}
            <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--gold)' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} fill={s <= selectedReview.rating ? "var(--gold)" : "none"} />
              ))}
            </div>

            {/* Headline title */}
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.8rem',
              fontStyle: 'italic',
              fontWeight: '500',
              color: 'var(--text-main)',
              lineHeight: '1.3'
            }}>
              "{selectedReview.title}"
            </h3>

            {/* Quote details */}
            <p style={{
              fontSize: '1rem',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              textAlign: 'justify',
              overflowY: 'auto',
              maxHeight: '300px',
              paddingRight: '10px'
            }}>
              {selectedReview.body}
            </p>

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(212, 175, 55, 0.12)' }}></div>

            {/* Modal Bottom details */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              {selectedReview.verified ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold)', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.05em' }}>
                  <CheckCircle2 size={13} /> <span>VERIFIED BUYER</span>
                </div>
              ) : <div></div>}
              <div style={{ textAlign: 'right', fontSize: '0.8rem' }}>
                <strong style={{ color: 'var(--gold-light)', display: 'block' }}>{selectedReview.author}</strong>
                <span style={{ color: 'var(--text-muted)' }}>{formatDate(selectedReview.date)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const formInputStyle = {
  width: '100%',
  padding: '0.65rem 0.85rem',
  backgroundColor: 'rgba(2, 4, 4, 0.5)',
  border: '1px solid rgba(212, 175, 55, 0.18)',
  color: 'var(--text-main)',
  outline: 'none',
  fontSize: '0.85rem',
  borderRadius: '2px',
  transition: 'border-color 0.3s'
};

export default ReviewsPage;
