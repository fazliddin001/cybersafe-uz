import React from 'react';
import AuthCard from './components/AuthCard';

export default function SignUpLoginScreen() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 50%, #0A1628 100%)' }}
    >
      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-50 pointer-events-none" />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(31, 214, 255, 0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(0, 255, 157, 0.04) 0%, transparent 70%)' }} />

      <div className="relative z-10 w-full">
        <AuthCard />
      </div>
    </div>
  );
}