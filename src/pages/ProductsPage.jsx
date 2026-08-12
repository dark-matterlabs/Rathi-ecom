import React, { useState, useEffect } from 'react';
import { medusa } from '../services/medusa';
import ImageWithFallback from '../components/ImageWithFallback';
import GoldDivider from '../components/GoldDivider';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const ProductsPage = ({ onSelectProduct }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Filtering & Sorting State
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await medusa.getProducts(activeCategory);
        setProducts(data);
      } catch (err) {
        console.error("Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory]);

  // Observe products for scroll-reveal after loading and filtering completes
  useEffect(() => {
    if (loading || products.length === 0) return;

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
      const elements = document.querySelectorAll('.product-grid .scroll-reveal');
      elements.forEach((el) => observer.observe(el));
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [products, loading, maxPrice, sortBy]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const categories = ['All', 'Sarees', 'Kurtas'];

  // Apply price filtering and sorting
  const filteredProducts = products
    .filter(p => p.price <= maxPrice)
    .sort((a, b) => {
      if (sortBy === 'low-high') return a.price - b.price;
      if (sortBy === 'high-low') return b.price - a.price;
      return 0; // default (no sorting)
    });

  return (
    <div style={{
      padding: '8rem 5% 6rem',
      minHeight: '100vh',
      maxWidth: '1200px',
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
          letterSpacing: '0.3em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          HANDWOVEN COUTURE
        </span>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          The Collections
        </h2>
        <GoldDivider />
      </div>

      {/* Filter Controls Panel Container */}
      <div className="glass-panel scroll-reveal" style={{
        padding: '1.5rem 2rem',
        borderRadius: '2px',
        border: '1px solid var(--glass-border)',
        marginBottom: '3.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '2rem'
      }}>
        {/* Category filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: '0.1em', marginRight: '0.5rem' }}>
            <SlidersHorizontal size={14} className="gold-text" />
            <span>CATEGORIES:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.4rem 1.25rem',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                fontWeight: activeCategory === cat ? '600' : '400',
                textTransform: 'uppercase',
                cursor: 'pointer',
                color: activeCategory === cat ? 'var(--bg-darker)' : 'var(--text-muted)',
                backgroundColor: activeCategory === cat ? 'var(--gold)' : 'transparent',
                border: activeCategory === cat ? '1px solid var(--gold)' : '1px solid rgba(212, 175, 55, 0.15)',
                borderRadius: '2px',
                transition: 'var(--transition)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Price slider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: '280px', maxWidth: '400px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              <span>Max Price</span>
              <strong style={{ color: 'var(--gold-light)' }}>{formatPrice(maxPrice)}</strong>
            </div>
            <input
              type="range"
              min="9000"
              max="30000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'var(--gold)',
                height: '4px',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                cursor: 'pointer'
              }}
            />
          </div>
        </div>

        {/* Sorting dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            <ArrowUpDown size={14} className="gold-text" />
            <span>SORT BY:</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '0.4rem 1rem',
              backgroundColor: 'rgba(2, 4, 4, 0.5)',
              border: '1px solid rgba(212, 175, 55, 0.15)',
              color: 'var(--text-main)',
              fontSize: '0.75rem',
              outline: 'none',
              borderRadius: '2px',
              cursor: 'pointer'
            }}
          >
            <option value="default">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '3rem'
        }}>
          {[1, 2, 3, 4].map(n => (
            <div key={n} style={{ height: '520px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="skeleton" style={{ flex: 1, width: '100%', borderRadius: '2px' }} />
              <div className="skeleton" style={{ height: '20px', width: '70%', borderRadius: '2px' }} />
              <div className="skeleton" style={{ height: '15px', width: '40%', borderRadius: '2px' }} />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '5rem 0',
          color: 'var(--text-muted)',
          fontSize: '1rem',
          letterSpacing: '0.1em'
        }}>
          No exquisite weaves found matching these criteria. Try adjusting the max price slider.
        </div>
      ) : (
        <div className="product-grid animate-fade">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`glass-card scroll-reveal reveal-delay-${(index % 4) + 1}`}
              onClick={() => onSelectProduct(product.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1.25rem',
                borderRadius: '2px',
                cursor: 'pointer',
                height: '540px'
              }}
            >
              {/* Image Container */}
              <div style={{
                width: '100%',
                height: '380px',
                overflow: 'hidden',
                borderRadius: '2px',
                marginBottom: '1.25rem',
                position: 'relative'
              }}>
                <ImageWithFallback
                  src={product.images[0]}
                  alt={product.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
                  }}
                  className="product-img-hover"
                />
                
                {/* Hover overlay border */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  right: '10px',
                  bottom: '10px',
                  border: '1px solid rgba(212, 175, 55, 0)',
                  transition: 'var(--transition)',
                  pointerEvents: 'none'
                }} className="hover-gold-border"></div>
              </div>

              {/* Product Info */}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <span style={{
                    fontSize: '0.65rem',
                    color: 'var(--gold-light)',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.25rem'
                  }}>
                    {product.category}
                  </span>
                  
                  <h3 style={{
                    fontSize: '1.15rem',
                    fontWeight: '400',
                    letterSpacing: '0.05em',
                    color: 'var(--text-main)',
                    lineHeight: '1.3',
                    marginBottom: '0.25rem'
                  }}>
                    {product.title}
                  </h3>
                  
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic'
                  }}>
                    {product.subtitle}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '1rem',
                  borderTop: '1px solid rgba(212, 175, 55, 0.05)',
                  paddingTop: '0.75rem'
                }}>
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    color: 'var(--gold)'
                  }}>
                    {formatPrice(product.price)}
                  </span>
                  <span style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase'
                  }}>
                    View Details
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inject styling for image zoom & border reveal on card hover */}
      <style>{`
        .glass-card:hover .product-img-hover {
          transform: scale(1.06);
        }
        .glass-card:hover .hover-gold-border {
          border-color: rgba(212, 175, 55, 0.5) !important;
          box-shadow: 0 0 10px rgba(212, 175, 55, 0.15);
        }
      `}</style>
    </div>
  );
};

export default ProductsPage;
