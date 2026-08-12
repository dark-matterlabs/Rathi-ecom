import React from 'react';
import { GlowCard } from "@/components/ui/spotlight-card";

export function Default() {
  return (
    <div className="w-screen h-screen flex flex-row items-center justify-center gap-10 custom-cursor">
      <GlowCard glowColor="gold" size="md">
        <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '1rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Banarasi Weave</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Luxury Red Silk</p>
        </div>
      </GlowCard>
      
      <GlowCard glowColor="gold" size="md">
        <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '1rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Chikankari Craft</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Ivory Georgette</p>
        </div>
      </GlowCard>
      
      <GlowCard glowColor="gold" size="md">
        <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '1rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Chanderi Silk</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Pastel Pink Silk</p>
        </div>
      </GlowCard>
    </div>
  );
}
