import React from 'react';

const GoldDivider = ({ className = "" }) => {
  return (
    <div className={`flex items-center justify-center my-8 ${className}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: '1.5rem' }}>
      <div style={{ height: '1px', flex: 1, background: 'linear-gradient(90deg, transparent, var(--gold-dark), var(--gold-light))', opacity: 0.6 }}></div>
      <div style={{
        width: '12px',
        height: '12px',
        border: '1px solid var(--gold)',
        transform: 'rotate(45deg)',
        display: 'flex',
        alignItems: 'center',
        justify: 'center',
        position: 'relative'
      }}>
        <div style={{
          width: '4px',
          height: '4px',
          backgroundColor: 'var(--gold-light)',
          position: 'absolute',
          top: '3px',
          left: '3px'
        }}></div>
      </div>
      <div style={{ height: '1px', flex: 1, background: 'linear-gradient(90deg, var(--gold-light), var(--gold-dark), transparent)', opacity: 0.6 }}></div>
    </div>
  );
};

export default GoldDivider;
