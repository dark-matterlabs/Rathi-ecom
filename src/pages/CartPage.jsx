import React from 'react';
import GoldDivider from '../components/GoldDivider';
import ImageWithFallback from '../components/ImageWithFallback';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

const CartPage = ({ cart, onUpdateQuantity, onCheckout, onContinueShopping }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const isEmpty = cart.items.length === 0;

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
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.3em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          YOUR SELECTIONS
        </span>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          Couture Bag
        </h2>
        <GoldDivider />
      </div>

      {isEmpty ? (
        <div style={{
          textAlign: 'center',
          padding: '5rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }} className="glass-panel">
          <ShoppingBag size={48} style={{ color: 'var(--gold)', opacity: 0.6 }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: '400', letterSpacing: '0.05em' }}>Your couture bag is empty</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '450px', lineHeight: '1.6' }}>
            Explore our curated handwoven collections and find the perfect saree or kurta to add to your collection.
          </p>
          <button
            onClick={onContinueShopping}
            className="gold-solid-btn"
            style={{ marginTop: '1rem' }}
          >
            EXPLORE COLLECTIONS
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3.5rem',
          alignItems: 'start'
        }}>
          {/* Left Side: Items List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cart.items.map((item, index) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="glass-card"
                style={{
                  display: 'flex',
                  gap: '1.5rem',
                  padding: '1.25rem',
                  borderRadius: '2px',
                  alignItems: 'center',
                  animation: 'fadeIn 0.5s ease-out'
                }}
              >
                {/* Thumbnail */}
                <div style={{ width: '80px', height: '110px', overflow: 'hidden', borderRadius: '2px', flexShrink: 0 }}>
                  <ImageWithFallback src={item.product.images[0]} alt={item.product.title} />
                </div>

                {/* Details */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    {item.product.category}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '400', color: 'var(--text-main)' }}>{item.product.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Size: <strong style={{ color: 'var(--gold-light)' }}>{item.size}</strong></span>
                  
                  {/* Quantity Actions */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    borderRadius: '2px',
                    width: '100px',
                    height: '32px',
                    marginTop: '0.5rem',
                    overflow: 'hidden'
                  }}>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.size, item.quantity - 1)}
                      style={{ width: '32px', height: '100%', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem' }}
                    >
                      -
                    </button>
                    <span style={{ flex: 1, textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-main)' }}>{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.size, item.quantity + 1)}
                      style={{ width: '32px', height: '100%', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem' }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total Item Price and Remove */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', width: '100px' }}>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.size, 0)}
                    style={{ color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => e.target.style.color = '#ff6b6b'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    <Trash2 size={16} />
                  </button>
                  <span style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--gold)' }}>
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}

            <button
              onClick={onContinueShopping}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                alignSelf: 'flex-start',
                marginTop: '1rem',
                cursor: 'pointer'
              }}
            >
              <ArrowLeft size={14} /> Continue Shopping
            </button>
          </div>

          {/* Right Side: Order Summary */}
          <div className="glass-panel" style={{
            padding: '2rem',
            borderRadius: '2px',
            border: '1px solid var(--glass-border)',
            position: 'sticky',
            top: '120px'
          }}>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              letterSpacing: '0.15em',
              color: 'var(--gold)',
              marginBottom: '1.5rem',
              borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
              paddingBottom: '0.75rem'
            }}>
              ORDER SUMMARY
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>{formatPrice(cart.total)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Artisan Shipping</span>
                <span style={{ color: 'var(--gold)' }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Estimated Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
              margin: '1.5rem 0'
            }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--text-main)' }}>Total Order Value</span>
              <span style={{ fontSize: '1.35rem', fontWeight: '600', color: 'var(--gold-light)' }}>{formatPrice(cart.total)}</span>
            </div>

            <button
              onClick={onCheckout}
              className="gold-solid-btn"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                fontSize: '0.8rem',
                letterSpacing: '0.2em'
              }}
            >
              PROCEED TO CHECKOUT <ArrowRight size={16} />
            </button>

            <div style={{
              marginTop: '1.5rem',
              textAlign: 'center',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              lineHeight: '1.4'
            }}>
              By placing this order you support slow fashion and rural weavers. High-standard packaging included.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
