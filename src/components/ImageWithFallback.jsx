import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className = "", style = {} }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', ...style }} className={className}>
      {loading && (
        <div 
          className="skeleton" 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            zIndex: 2 
          }} 
        />
      )}

      {error ? (
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #071511 0%, #0d271e 100%)',
          color: 'var(--gold-dark)',
          border: '1px solid rgba(212, 175, 55, 0.1)',
          padding: '1rem',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🥻</span>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', letterSpacing: '0.1em' }}>{alt || "Item Image"}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loading ? 0 : 1,
            transition: 'opacity 0.6s ease-in-out',
            display: 'block'
          }}
        />
      )}
    </div>
  );
};

export default ImageWithFallback;
