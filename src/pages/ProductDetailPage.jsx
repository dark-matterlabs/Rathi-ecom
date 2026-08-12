import React, { useState, useEffect } from 'react';
import { medusa } from '../services/medusa';
import ImageWithFallback from '../components/ImageWithFallback';
import GoldDivider from '../components/GoldDivider';
import { ArrowLeft, ShoppingBag, Check } from 'lucide-react';

const ProductDetailPage = ({ productId, onBack, onAddToCart }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await medusa.getProduct(productId);
        setProduct(data);
        // Default size to Free Size for Sarees
        if (data.category.toLowerCase() === 'sarees') {
          setSize('Free Size');
        } else {
          setSize('M');
        }
      } catch (err) {
        console.error("Error loading product details:", err);
      } finally {
        setLoading(false);
      }
    };
    if (productId) fetchProduct();
  }, [productId]);

  // Observe elements for scroll-reveal after loading is complete
  useEffect(() => {
    if (loading || !product) return;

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
      const elements = document.querySelectorAll('.scroll-reveal');
      elements.forEach((el) => observer.observe(el));
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [product, loading]);

  if (loading) {
    return (
      <div style={{ padding: '8rem 5%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="skeleton" style={{ width: '80px', height: '20px', marginBottom: '2rem' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', width: '100%', maxWidth: '1000px' }}>
          <div className="skeleton" style={{ height: '500px', borderRadius: '2px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="skeleton" style={{ height: '40px', width: '90%' }} />
            <div className="skeleton" style={{ height: '20px', width: '50%' }} />
            <div className="skeleton" style={{ height: '100px', width: '100%' }} />
            <div className="skeleton" style={{ height: '50px', width: '60%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const isSaree = product.category.toLowerCase() === 'sarees';
  const kurtaSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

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

      {/* Back Button */}
      <button
        onClick={onBack}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          fontSize: '0.8rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '2.5rem',
          cursor: 'pointer',
          transition: 'color 0.3s'
        }}
        onMouseEnter={(e) => e.target.style.color = 'var(--gold)'}
        onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
      >
        <ArrowLeft size={16} /> Back to collections
      </button>

      {/* Main Details Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '4rem',
        alignItems: 'start'
      }}>
        {/* Left Side: Product Image Showcase */}
        <div style={{
          position: 'relative',
          borderRadius: '2px',
          border: '1px solid rgba(212, 175, 55, 0.15)',
          padding: '1rem',
          background: 'rgba(10, 30, 23, 0.25)',
          boxShadow: 'var(--shadow-gold)'
        }}>
          <div style={{ height: '550px', width: '100%', overflow: 'hidden', borderRadius: '2px' }}>
            <ImageWithFallback src={product.images[0]} alt={product.title} />
          </div>
        </div>

        {/* Right Side: Product Details & Purchase Form */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--gold)',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            {product.category}
          </span>

          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '400',
            letterSpacing: '0.05em',
            color: 'var(--text-main)',
            lineHeight: '1.2',
            marginBottom: '0.5rem'
          }}>
            {product.title}
          </h2>

          <p style={{
            fontSize: '1.1rem',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            color: 'var(--text-muted)',
            marginBottom: '1.5rem'
          }}>
            {product.subtitle}
          </p>

          <span style={{
            fontSize: '1.6rem',
            fontWeight: '500',
            color: 'var(--gold-light)',
            marginBottom: '2rem'
          }}>
            {formatPrice(product.price)}
          </span>

          <div style={{
            height: '1px',
            background: 'rgba(212, 175, 55, 0.15)',
            marginBottom: '2rem'
          }}></div>

          <p style={{
            fontSize: '0.95rem',
            lineHeight: '1.8',
            color: 'var(--text-muted)',
            marginBottom: '2rem',
            textAlign: 'justify'
          }}>
            {product.description}
          </p>

          {/* Size Selector */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: '0.75rem'
            }}>
              Select Size
            </label>
            {isSaree ? (
              <div style={{
                display: 'inline-block',
                padding: '0.65rem 1.25rem',
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                color: 'var(--gold)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                background: 'rgba(212, 175, 55, 0.05)',
                borderRadius: '2px'
              }}>
                Free Size (Includes unstitched blouse piece)
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {kurtaSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      width: '42px',
                      height: '42px',
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      border: size === s ? '1px solid var(--gold)' : '1px solid rgba(212, 175, 55, 0.15)',
                      backgroundColor: size === s ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                      color: size === s ? 'var(--gold-light)' : 'var(--text-main)',
                      borderRadius: '2px',
                      transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => {
                      if (size !== s) e.target.style.borderColor = 'var(--gold)';
                    }}
                    onMouseLeave={(e) => {
                      if (size !== s) e.target.style.borderColor = 'rgba(212, 175, 55, 0.15)';
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Quantity</label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '2px',
                height: '46px',
                overflow: 'hidden'
              }}>
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ width: '40px', height: '100%', cursor: 'pointer', fontSize: '1rem', color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                >
                  -
                </button>
                <span style={{ width: '40px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-main)' }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  style={{ width: '40px', height: '100%', cursor: 'pointer', fontSize: '1rem', color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', flex: 1 }}>
              <button
                onClick={handleAdd}
                className={added ? '' : 'gold-solid-btn'}
                style={{
                  width: '100%',
                  height: '46px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.2em',
                  cursor: 'pointer',
                  backgroundColor: added ? 'rgba(40, 167, 69, 0.15)' : '',
                  border: added ? '1px solid #28a745' : '',
                  color: added ? '#28a745' : '',
                  transition: 'var(--transition)'
                }}
              >
                {added ? (
                  <>
                    ADDED TO CART <Check size={16} />
                  </>
                ) : (
                  <>
                    ADD TO COUTURE BAG <ShoppingBag size={16} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Product Specifications details */}
          <div className="glass-panel" style={{
            padding: '1.5rem',
            border: '1px solid var(--glass-border)',
            borderRadius: '2px'
          }}>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--gold)', marginBottom: '1rem' }}>
              SPECIFICATIONS
            </h4>
            <table style={{ width: '100%', fontSize: '0.8rem', color: 'var(--text-muted)', borderCollapse: 'collapse' }}>
              <tbody>
                {Object.entries(product.details).map(([key, val]) => (
                  <tr key={key} style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.05)' }}>
                    <td style={{ padding: '0.5rem 0', textTransform: 'uppercase', fontWeight: '500', width: '35%', color: 'var(--text-main)' }}>{key}</td>
                    <td style={{ padding: '0.5rem 0' }}>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Story Behind the Weave */}
      <div style={{ marginTop: '6rem', borderTop: '1px solid rgba(212, 175, 55, 0.1)', paddingTop: '4rem' }}>
        <div className="scroll-reveal" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--gold)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            display: 'block',
            marginBottom: '0.75rem'
          }}>
            HERITAGE & CRAFT
          </span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: '400', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
            The Story Behind the Loom
          </h3>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.1rem',
            fontStyle: 'italic',
            lineHeight: '1.8',
            color: 'var(--text-muted)',
            position: 'relative',
            padding: '0 2rem'
          }}>
            <span style={{ fontSize: '3rem', position: 'absolute', top: '-1.5rem', left: '-0.5rem', color: 'rgba(212, 175, 55, 0.2)', fontFamily: 'Georgia, serif' }}>“</span>
            {product.story}
            <span style={{ fontSize: '3rem', position: 'absolute', bottom: '-2.5rem', right: '-0.5rem', color: 'rgba(212, 175, 55, 0.2)', fontFamily: 'Georgia, serif' }}>”</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
