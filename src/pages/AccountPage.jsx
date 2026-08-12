import React, { useState, useEffect } from 'react';
import { medusa } from '../services/medusa';
import GoldDivider from '../components/GoldDivider';
import ImageWithFallback from '../components/ImageWithFallback';
import { ShoppingBag, LogOut, Package, Calendar, Tag } from 'lucide-react';

const AccountPage = ({ user, onLogout, onGoToProducts }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const history = await medusa.getOrders();
        setOrders(history);
      } catch (err) {
        console.error("Error loading order history:", err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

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
          YOUR SANCTUARY
        </span>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          Dashboard
        </h2>
        <GoldDivider />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '3.5rem',
        alignItems: 'start'
      }}>
        {/* Left column: Profile Details */}
        <div className="glass-panel" style={{
          padding: '2rem',
          borderRadius: '2px',
          border: '1px solid var(--glass-border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            color: 'var(--gold-light)'
          }}>
            🥻
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '500', color: 'var(--text-main)' }}>
              {user?.firstName} {user?.lastName}
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user?.email}</span>
          </div>

          <div style={{
            width: '100%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
            margin: '0.5rem 0'
          }}></div>

          <button
            onClick={onLogout}
            className="gold-border-btn"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '0.75rem'
            }}
          >
            LOG OUT <LogOut size={14} />
          </button>
        </div>

        {/* Right column: Order History */}
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            letterSpacing: '0.15em',
            color: 'var(--gold)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
            paddingBottom: '0.75rem'
          }}>
            YOUR ORDER HISTORY
          </h3>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="skeleton" style={{ height: '120px', borderRadius: '2px' }} />
              <div className="skeleton" style={{ height: '120px', borderRadius: '2px' }} />
            </div>
          ) : orders.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              border: '1px dashed rgba(212, 175, 55, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              borderRadius: '2px'
            }}>
              <Package size={36} style={{ color: 'var(--gold)', opacity: 0.5 }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>You have not placed any couture orders yet.</p>
              <button onClick={onGoToProducts} className="gold-solid-btn" style={{ padding: '0.6rem 1.5rem', fontSize: '0.75rem' }}>
                BROWSE ATTIRE
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    borderRadius: '2px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    border: '1px solid rgba(212, 175, 55, 0.12)'
                  }}
                >
                  {/* Order Meta Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    borderBottom: '1px solid rgba(212, 175, 55, 0.06)',
                    paddingBottom: '0.75rem',
                    fontSize: '0.8rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>
                        ID: <strong style={{ color: 'var(--gold-light)' }}>{order.id}</strong>
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)' }}>
                        <Calendar size={12} /> {formatDate(order.createdAt)}
                      </span>
                    </div>
                    <div>
                      <span style={{
                        padding: '0.2rem 0.6rem',
                        fontSize: '0.65rem',
                        letterSpacing: '0.1em',
                        border: '1px solid #28a745',
                        color: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.08)',
                        textTransform: 'uppercase',
                        borderRadius: '2px'
                      }}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {order.items.map((item, index) => (
                      <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ width: '45px', height: '60px', overflow: 'hidden', borderRadius: '2px', flexShrink: 0 }}>
                          <ImageWithFallback src={item.product.images[0]} alt={item.product.title} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h4 style={{ fontSize: '0.9rem', fontWeight: '400', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.product.title}
                          </h4>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Size: {item.size} | Qty: {item.quantity}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: '500' }}>
                          {formatPrice(item.product.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer Total */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid rgba(212, 175, 55, 0.06)',
                    paddingTop: '0.75rem',
                    marginTop: '0.5rem'
                  }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Tag size={12} /> Payment: <strong style={{ color: 'var(--text-main)', textTransform: 'uppercase' }}>{order.payment.method}</strong>
                    </span>
                    <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--gold)' }}>
                      Total Paid: {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
