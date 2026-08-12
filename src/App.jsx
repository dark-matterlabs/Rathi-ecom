import React, { useState, useEffect } from 'react';
import Nav from './components/Nav';
import LoginModal from './components/LoginModal';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SuccessPage from './pages/SuccessPage';
import AccountPage from './pages/AccountPage';
import StoryPage from './pages/StoryPage';
import ReviewsPage from './pages/ReviewsPage';
import Loader from './components/Loader';
import SplashCursor from './components/SplashCursor';
import { medusa } from './services/medusa';
import { Sparkles } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [successOrderId, setSuccessOrderId] = useState(null);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [user, setUser] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Load cart and user on startup
  useEffect(() => {
    setCart(medusa.getCart());
    setUser(medusa.getCurrentUser());

    // Generate floating gold particles in background
    const container = document.getElementById('bg-particles');
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.width = Math.random() * 5 + 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        container.appendChild(particle);
      }
    }
  }, []);

  // Scroll reveal intersection observer on page change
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

    // Give Vite / React a tiny tick to paint elements before observing
    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [currentPage]);

  // Global pointer move listener to feed mouse coordinates into CSS for Spotlight Golden Glow
  useEffect(() => {
    const handlePointerMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      document.documentElement.style.setProperty('--x', x.toFixed(2));
      document.documentElement.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
      document.documentElement.style.setProperty('--y', y.toFixed(2));
      document.documentElement.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));

      // Local tracking for spotlight elements to work perfectly with transforms/scales/scrolling
      const card = e.target.closest('.glass-card, .glass-panel, .fan-card');
      if (card) {
        const rect = card.getBoundingClientRect();
        const localX = x - rect.left;
        const localY = y - rect.top;
        card.style.setProperty('--x', localX.toFixed(2));
        card.style.setProperty('--y', localY.toFixed(2));
      }
    };
    document.addEventListener('pointermove', handlePointerMove);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  // Global scroll listener to feed scroll variables into CSS for Parallax and velocity animations
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const diff = currentScrollY - lastScrollY;
          const direction = diff > 0 ? 1 : -1;
          const velocity = Math.min(Math.abs(diff), 100); // Clamped velocity

          document.documentElement.style.setProperty('--scroll-offset', currentScrollY.toFixed(1));
          document.documentElement.style.setProperty('--scroll-dir', direction.toString());
          document.documentElement.style.setProperty('--scroll-velocity', velocity.toFixed(1));

          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = async (product, quantity, size) => {
    const updatedCart = await medusa.addToCart(product, quantity, size);
    setCart(updatedCart);
  };

  const handleUpdateCartQuantity = async (productId, size, quantity) => {
    const updatedCart = await medusa.updateCartQuantity(productId, size, quantity);
    setCart(updatedCart);
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    medusa.logout();
    setUser(null);
    setCurrentPage('home');
  };

  const handleOpenLogin = () => {
    setLoginModalOpen(true);
  };

  const handleSelectProduct = (id) => {
    setSelectedProductId(id);
    setCurrentPage('product-detail');
  };

  const handleOrderSuccess = (orderId) => {
    setSuccessOrderId(orderId);
    setCart({ items: [], total: 0 }); // clear state cart
    setCurrentPage('success');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'story':
        return <StoryPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'products':
        return <ProductsPage onSelectProduct={handleSelectProduct} />;
      case 'product-detail':
        return (
          <ProductDetailPage
            productId={selectedProductId}
            onBack={() => setCurrentPage('products')}
            onAddToCart={handleAddToCart}
          />
        );
      case 'cart':
        return (
          <CartPage
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onCheckout={() => {
              // Ensure user is logged in before checkout
              if (!user) {
                setLoginModalOpen(true);
              } else {
                setCurrentPage('checkout');
              }
            }}
            onContinueShopping={() => setCurrentPage('products')}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            cart={cart}
            onOrderSuccess={handleOrderSuccess}
            onBackToCart={() => setCurrentPage('cart')}
          />
        );
      case 'success':
        return (
          <SuccessPage
            orderId={successOrderId}
            onGoToProducts={() => setCurrentPage('products')}
            onGoToAccount={() => setCurrentPage('account')}
          />
        );
      case 'account':
        return user ? (
          <AccountPage
            user={user}
            onLogout={handleLogout}
            onGoToProducts={() => setCurrentPage('products')}
          />
        ) : (
          <HomePage setCurrentPage={setCurrentPage} />
        );
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Custom WebGL fluid dynamic golden splash cursor */}
      <SplashCursor />

      {/* Loader */}
      {isLoading && <Loader onFinished={() => setIsLoading(false)} />}

      {/* Background Floating Particles Container */}
      <div id="bg-particles" className="particles-container"></div>

      {/* Sticky Header Nav Bar */}
      <Nav
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cart={cart}
        user={user}
        onLogout={handleLogout}
        onOpenLogin={handleOpenLogin}
      />

      {/* Page Content */}
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>

      {/* Login / OTP Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Minimal Aesthetic Footer */}
      <footer style={{
        backgroundColor: 'var(--bg-darker)',
        padding: '5rem 5% 3rem',
        borderTop: '1px solid rgba(212, 175, 55, 0.1)',
        position: 'relative',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        gap: '3rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '3rem',
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto'
        }}>
          {/* Logo brand info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '350px' }}>
            <h2 className="gold-text" style={{ fontSize: '1.25rem', fontWeight: '500', letterSpacing: '0.2em' }}>RATHI</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Hand-woven traditional sarees and kurtas, direct from legacy looms in Varanasi, Lucknow, and Chanderi. Crafted for connoisseurs of timeless elegance.
            </p>
          </div>

          {/* Links columns */}
          <div style={{ display: 'flex', gap: '5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.15em', fontWeight: '600' }}>EXPLORE</span>
              <button onClick={() => setCurrentPage('products')} style={footerLinkStyle}>Collections</button>
              <button onClick={() => { setCurrentPage('home'); setTimeout(() => document.getElementById('our-story-section')?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={footerLinkStyle}>Our Legacy</button>
              <button onClick={() => { if (!user) handleOpenLogin(); else setCurrentPage('account'); }} style={footerLinkStyle}>Client Portal</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.15em', fontWeight: '600' }}>CRAFT REGIONS</span>
              <span style={footerTextOnlyStyle}>Varanasi (Silk Brocade)</span>
              <span style={footerTextOnlyStyle}>Lucknow (Chikankari)</span>
              <span style={footerTextOnlyStyle}>Chanderi (Gossamer Zari)</span>
            </div>
          </div>
        </div>

        {/* copyright and divider */}
        <div style={{
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          borderTop: '1px solid rgba(212, 175, 55, 0.05)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.75rem',
          color: 'var(--text-muted)'
        }}>
          <span>&copy; {new Date().getFullYear()} rathi. All Rights Reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold)' }}>
            <Sparkles size={12} /> Designed for Luxury Ethnic Couture
          </span>
        </div>
      </footer>
    </div>
  );
}

const footerLinkStyle = {
  fontSize: '0.8rem',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'color 0.3s'
};

const footerTextOnlyStyle = {
  fontSize: '0.8rem',
  color: 'var(--text-muted)'
};
// Quick style addition on hover for footer links
window.addEventListener('load', () => {
  const links = document.querySelectorAll('footer button');
  links.forEach(l => {
    l.addEventListener('mouseenter', () => l.style.color = 'var(--gold-light)');
    l.addEventListener('mouseleave', () => l.style.color = 'var(--text-muted)');
  });
});

export default App;
