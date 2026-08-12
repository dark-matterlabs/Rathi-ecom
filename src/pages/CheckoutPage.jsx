import React, { useState } from 'react';
import GoldDivider from '../components/GoldDivider';
import { Check, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { medusa } from '../services/medusa';

const CheckoutPage = ({ cart, onOrderSuccess, onBackToCart }) => {
  const [step, setStep] = useState(1); // 1 = Shipping, 2 = Payment, 3 = Review
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Shipping Form State
  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: 'Tamil Nadu'
  });

  // Payment Form State
  const [payment, setPayment] = useState({
    method: 'upi', // upi, card, cod
    upiId: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (payment.method === 'upi' && !payment.upiId) {
      setError('Please enter your UPI ID');
      return;
    }
    if (payment.method === 'card' && (!payment.cardNumber || !payment.cardExpiry)) {
      setError('Please fill in card credentials');
      return;
    }
    setError('');
    setStep(3);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const order = await medusa.createOrder(shipping, payment);
      onOrderSuccess(order.id);
    } catch (err) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stepsHeader = [
    { label: 'Shipping', num: 1 },
    { label: 'Payment', num: 2 },
    { label: 'Review', num: 3 },
  ];

  return (
    <div style={{
      padding: '8rem 5% 6rem',
      minHeight: '100vh',
      maxWidth: '900px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5
    }}>
      <div className="bg-mandala-dots"></div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--gold)',
          fontSize: '0.85rem',
          letterSpacing: '0.3em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          SECURE PURCHASE
        </span>
        <h2 style={{
          fontSize: '2.3rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: 'var(--text-main)'
        }}>
          Checkout Flow
        </h2>
        <GoldDivider />
      </div>

      {/* Step Tracker Indicator */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        {stepsHeader.map((s, idx) => (
          <React.Fragment key={s.num}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: '600',
                border: step >= s.num ? '1px solid var(--gold)' : '1px solid var(--text-muted)',
                backgroundColor: step === s.num ? 'var(--gold)' : step > s.num ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                color: step === s.num ? 'var(--bg-darker)' : step > s.num ? 'var(--gold-light)' : 'var(--text-muted)'
              }}>
                {step > s.num ? <Check size={12} /> : s.num}
              </div>
              <span style={{
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                fontWeight: step >= s.num ? '500' : '400',
                color: step >= s.num ? 'var(--text-main)' : 'var(--text-muted)'
              }}>
                {s.label}
              </span>
            </div>
            {idx < stepsHeader.length - 1 && (
              <div style={{
                width: '60px',
                height: '1px',
                backgroundColor: step > s.num ? 'var(--gold)' : 'rgba(212, 175, 55, 0.15)'
              }}></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {error && (
        <div style={{
          background: 'rgba(220, 53, 69, 0.15)',
          border: '1px solid rgba(220, 53, 69, 0.3)',
          color: '#ff6b6b',
          padding: '0.85rem',
          fontSize: '0.9rem',
          marginBottom: '2rem',
          textAlign: 'center',
          borderRadius: '2px'
        }}>
          {error}
        </div>
      )}

      {/* Forms based on step */}
      <div className="glass-panel" style={{
        padding: '2.5rem',
        border: '1px solid var(--glass-border)',
        borderRadius: '2px'
      }}>
        {step === 1 && (
          <form onSubmit={handleShippingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              Shipping Credentials
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>First Name</label>
                <input
                  type="text"
                  required
                  value={shipping.firstName}
                  onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Last Name</label>
                <input
                  type="text"
                  required
                  value={shipping.lastName}
                  onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email Address</label>
                <input
                  type="email"
                  required
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={shipping.phone}
                  onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Delivery Address</label>
              <textarea
                required
                rows={3}
                value={shipping.address}
                onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                style={{ ...inputStyle, resize: 'none' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>City</label>
                <input
                  type="text"
                  required
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pin Code</label>
                <input
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  placeholder="600001"
                  value={shipping.pincode}
                  onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>State</label>
                <select
                  value={shipping.state}
                  onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                  style={{ ...inputStyle, paddingRight: '1.5rem', background: '#020404' }}
                >
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
              <button type="button" className="gold-border-btn" onClick={onBackToCart}>
                Couture Bag
              </button>
              <button type="submit" className="gold-solid-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Payment Method <ArrowRight size={14} />
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              Payment Information
            </h3>

            {/* Payment Method Selectors */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['upi', 'card', 'cod'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayment({ ...payment, method: m })}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    border: payment.method === m ? '1px solid var(--gold)' : '1px solid rgba(212, 175, 55, 0.1)',
                    backgroundColor: payment.method === m ? 'rgba(212, 175, 55, 0.08)' : 'rgba(2, 4, 4, 0.3)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    borderRadius: '2px',
                    minWidth: '100px'
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>
                    {m === 'upi' ? '📱' : m === 'card' ? '💳' : '💵'}
                  </span>
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-main)' }}>
                    {m === 'upi' ? 'UPI Transfer' : m === 'card' ? 'Card Pay' : 'Cash on Delivery'}
                  </span>
                </button>
              ))}
            </div>

            {/* Payment Subforms */}
            <div style={{ minHeight: '120px', display: 'flex', alignItems: 'center' }}>
              {payment.method === 'upi' && (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>UPI ID (VPA)</label>
                  <input
                    type="text"
                    placeholder="e.g., username@upi"
                    required
                    value={payment.upiId}
                    onChange={(e) => setPayment({ ...payment, upiId: e.target.value })}
                    style={inputStyle}
                  />
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Enter your virtual payment address (e.g., GPay, PhonePe ID)</span>
                </div>
              )}

              {payment.method === 'card' && (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cardholder Name</label>
                    <input
                      type="text"
                      required
                      value={payment.cardName}
                      onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Card Number</label>
                      <input
                        type="text"
                        required
                        maxLength={16}
                        placeholder="4111 2222 3333 4444"
                        value={payment.cardNumber}
                        onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Expiry</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={payment.cardExpiry}
                        onChange={(e) => setPayment({ ...payment, cardExpiry: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CVV</label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="***"
                        value={payment.cardCvv}
                        onChange={(e) => setPayment({ ...payment, cardCvv: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                  </div>
                </div>
              )}

              {payment.method === 'cod' && (
                <div style={{ width: '100%', textAlign: 'center', padding: '1rem', border: '1px dashed rgba(212, 175, 55, 0.2)', color: 'var(--text-muted)' }}>
                  <p style={{ fontSize: '0.85rem', lineHeight: '1.6' }}>
                    An additional COD fee of <strong style={{ color: 'var(--gold)' }}>₹100</strong> may apply. Please ensure cash is ready at the time of delivery.
                  </p>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
              <button type="button" className="gold-border-btn" onClick={() => setStep(1)}>
                Shipping Info
              </button>
              <button type="submit" className="gold-solid-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Review Order <ArrowRight size={14} />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              Final Order Review
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
              {/* Shipping Address Summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid rgba(212, 175, 55, 0.1)', padding: '1.25rem', borderRadius: '2px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Delivery Info</span>
                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{shipping.firstName} {shipping.lastName}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {shipping.address},<br />
                  {shipping.city} - {shipping.pincode},<br />
                  {shipping.state}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>📞 {shipping.phone}</span>
              </div>

              {/* Payment Summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid rgba(212, 175, 55, 0.1)', padding: '1.25rem', borderRadius: '2px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Payment Mode</span>
                <span style={{ fontSize: '0.9rem', fontWeight: '500', textTransform: 'uppercase' }}>{payment.method === 'upi' ? 'UPI Transfer' : payment.method === 'card' ? 'Credit / Debit Card' : 'Cash On Delivery'}</span>
                {payment.method === 'upi' && (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>VPA: {payment.upiId}</span>
                )}
                {payment.method === 'card' && (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Card ending: **** **** **** {payment.cardNumber.slice(-4)}</span>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#28a745', fontSize: '0.75rem', marginTop: 'auto' }}>
                  <ShieldCheck size={14} /> <span>100% Encrypted Gateway</span>
                </div>
              </div>
            </div>

            {/* Total summary */}
            <div style={{ borderTop: '1px solid rgba(212, 175, 55, 0.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Items Total</span>
                <span style={{ fontSize: '1.3rem', color: 'var(--gold-light)', fontWeight: '600' }}>{formatPrice(cart.total)}</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="gold-border-btn" onClick={() => setStep(2)} disabled={loading}>
                  Edit Payment
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="gold-solid-btn"
                  disabled={loading}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? 'Processing...' : 'PLACE ORDER'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Styling Object for form inputs
const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  backgroundColor: 'rgba(2, 4, 4, 0.5)',
  border: '1px solid rgba(212, 175, 55, 0.2)',
  color: 'var(--text-main)',
  outline: 'none',
  fontSize: '0.9rem',
  borderRadius: '2px',
  transition: 'border-color 0.3s'
};

export default CheckoutPage;
