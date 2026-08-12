import React, { useState } from 'react';
import { medusa } from '../services/medusa';
import { X, Send, Check } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1 = enter phone/email, 2 = enter OTP
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!identifier) {
      setError('Please enter your email or phone number.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await medusa.sendOTP(identifier);
      setStep(2);
      setMessage('OTP sent! Use 123456 to login.');
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Please enter a 6-digit OTP.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await medusa.verifyOTP(identifier, otp);
      if (res.success) {
        onLoginSuccess(res.user);
        onClose();
        reset();
      } else {
        setError(res.error || 'Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('Verification failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setIdentifier('');
    setOtp('');
    setStep(1);
    setMessage('');
    setError('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(2, 4, 4, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div 
        className="glass-panel" 
        style={{
          width: '90%',
          maxWidth: '450px',
          padding: '2.5rem',
          position: 'relative',
          borderRadius: '2px',
          border: '1px solid var(--glass-border)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), var(--shadow-gold)'
        }}
      >
        <button 
          onClick={() => { onClose(); reset(); }}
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
          <X size={20} />
        </button>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          letterSpacing: '0.15em',
          textAlign: 'center',
          marginBottom: '1rem',
          color: 'var(--gold)'
        }}>
          SIGN IN / REGISTER
        </h3>

        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
          marginBottom: '2rem'
        }}></div>

        {error && (
          <div style={{
            background: 'rgba(220, 53, 69, 0.15)',
            border: '1px solid rgba(220, 53, 69, 0.3)',
            color: '#ff6b6b',
            padding: '0.75rem',
            fontSize: '0.85rem',
            marginBottom: '1.5rem',
            textAlign: 'center',
            borderRadius: '2px'
          }}>
            {error}
          </div>
        )}

        {message && (
          <div style={{
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            color: 'var(--gold-light)',
            padding: '0.75rem',
            fontSize: '0.85rem',
            marginBottom: '1.5rem',
            textAlign: 'center',
            borderRadius: '2px'
          }}>
            {message}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleSendOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              lineHeight: '1.6'
            }}>
              Enter your mobile number or email to receive a secure access code (OTP).
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Email or Mobile Number
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g., name@example.com"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(2, 4, 4, 0.5)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  color: 'var(--text-main)',
                  outline: 'none',
                  fontSize: '0.95rem',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)'}
              />
            </div>

            <button
              type="submit"
              className="gold-solid-btn"
              disabled={loading}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Sending...' : (
                <>
                  Get Access Code <Send size={14} />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              lineHeight: '1.6'
            }}>
              Enter the 6-digit access code sent to <br />
              <strong style={{ color: 'var(--text-main)' }}>{identifier}</strong>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Access Code (OTP)
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                required
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'rgba(2, 4, 4, 0.5)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  color: 'var(--text-main)',
                  outline: 'none',
                  fontSize: '1.2rem',
                  textAlign: 'center',
                  letterSpacing: '0.5em',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)'}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="button"
                className="gold-border-btn"
                onClick={() => setStep(1)}
                style={{ flex: 1, padding: '0.75rem 0' }}
                disabled={loading}
              >
                Back
              </button>
              <button
                type="submit"
                className="gold-solid-btn"
                disabled={loading}
                style={{
                  flex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Verifying...' : (
                  <>
                    Verify & Login <Check size={14} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
