import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, LogOut, Menu, X } from 'lucide-react';

const Nav = ({ currentPage, setCurrentPage, cart, user, onLogout, onOpenLogin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { label: 'HOME', page: 'home' },
    { label: 'COLLECTIONS', page: 'products' },
    { label: 'OUR STORY', page: 'story' },
    { label: 'REVIEWS', page: 'reviews' },
  ];

  return (
    <header className={scrolled ? 'scrolled' : ''} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 99,
      transition: 'var(--transition)',
      padding: scrolled ? '1rem 5%' : '1.75rem 5%',
      backgroundColor: (scrolled || mobileMenuOpen) ? 'rgba(2, 7, 6, 0.97)' : 'rgba(2, 7, 6, 0.78)',
      borderBottom: '1px solid rgba(212, 175, 55, 0.22)',
      backdropFilter: 'blur(18px) saturate(135%)',
      WebkitBackdropFilter: 'blur(18px) saturate(135%)',
      boxShadow: (scrolled || mobileMenuOpen) ? '0 12px 34px rgba(0, 0, 0, 0.42)' : '0 8px 24px rgba(0, 0, 0, 0.24)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => setCurrentPage('home')}
        style={{ 
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}
      >
        <h1 className="gold-text" style={{ 
          fontSize: '1.4rem', 
          fontWeight: '700',
          letterSpacing: '0.25em',
          lineHeight: '1.2'
        }}>
          RATHI
        </h1>
      </div>

      {/* Desktop Menu */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '3rem'
      }} className="desktop-only-flex">
        {navItems.map((item) => (
          <button
            key={item.page}
            onClick={() => setCurrentPage(item.page)}
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.25em',
              fontWeight: currentPage === item.page ? '700' : '650',
              cursor: 'pointer',
              color: currentPage === item.page ? 'var(--gold)' : 'var(--text-main)',
              transition: 'var(--transition)',
              position: 'relative',
              padding: '0.55rem 0.1rem',
              textShadow: currentPage === item.page ? '0 0 10px rgba(212, 175, 55, 0.25)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (currentPage !== item.page) e.target.style.color = 'var(--gold-light)';
            }}
            onMouseLeave={(e) => {
              if (currentPage !== item.page) e.target.style.color = 'var(--text-main)';
            }}
          >
            {item.label}
            {currentPage === item.page && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: '25%',
                width: '50%',
                height: '1px',
                backgroundColor: 'var(--gold)'
              }}></span>
            )}
          </button>
        ))}
      </nav>

      {/* Right Actions */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem'
      }}>
        {/* User Account / Login */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => setCurrentPage('account')}
                style={{
                  color: currentPage === 'account' ? 'var(--gold)' : 'var(--text-main)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em'
                }}
              >
                <User size={18} />
                <span className="desktop-only-inline">{user.firstName}</span>
              </button>
              <button 
                onClick={onLogout}
                style={{ color: 'var(--text-muted)', cursor: 'pointer' }}
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              style={{
                color: 'var(--text-main)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <User size={18} />
            </button>
          )}
        </div>

        {/* Cart */}
        <button
          onClick={() => setCurrentPage('cart')}
          style={{
            position: 'relative',
            color: currentPage === 'cart' ? 'var(--gold)' : 'var(--text-main)',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <ShoppingBag size={18} />
          {totalItems > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-6px',
              backgroundColor: 'var(--gold)',
              color: 'var(--bg-darker)',
              fontSize: '0.65rem',
              fontWeight: '700',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--bg-color)',
              boxShadow: '0 0 5px rgba(212, 175, 55, 0.5)'
            }}>
              {totalItems}
            </span>
          )}
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            color: 'var(--text-main)',
            cursor: 'pointer',
          }}
          className="mobile-only-block"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          padding: '2rem 2.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          background: 'linear-gradient(180deg, rgba(2, 7, 6, 0.98), rgba(6, 18, 14, 0.96))',
          backdropFilter: 'blur(24px) saturate(145%)',
          WebkitBackdropFilter: 'blur(24px) saturate(145%)',
          borderTop: '1px solid rgba(212, 175, 55, 0.08)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.24)',
          animation: 'slideUp 0.3s ease-out',
          boxShadow: '0 22px 44px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(235, 208, 123, 0.08)'
        }}>
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => {
                setMobileMenuOpen(false);
                setCurrentPage(item.page);
              }}
              style={{
                fontSize: '0.85rem',
                letterSpacing: '0.25em',
                fontWeight: currentPage === item.page ? '800' : '700',
                textAlign: 'left',
                padding: '0.85rem 1rem',
                color: currentPage === item.page ? 'var(--gold)' : 'var(--text-main)',
                background: currentPage === item.page ? 'rgba(212, 175, 55, 0.1)' : 'rgba(255, 255, 255, 0.015)',
                border: currentPage === item.page ? '1px solid rgba(212, 175, 55, 0.32)' : '1px solid rgba(212, 175, 55, 0.08)',
                boxShadow: currentPage === item.page ? '0 10px 24px rgba(0, 0, 0, 0.26), inset 0 0 18px rgba(212, 175, 55, 0.06)' : 'none',
                textShadow: currentPage === item.page ? '0 0 12px rgba(212, 175, 55, 0.22)' : 'none'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Add inline media queries directly to header styling via a style tag injected in React */}
      <style>{`
        @media (min-width: 769px) {
          .mobile-only-block { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-only-flex { display: none !important; }
          .desktop-only-inline { display: none !important; }
        }
      `}</style>
    </header>
  );
};

export default Nav;
