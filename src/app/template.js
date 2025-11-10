/**
 * Global Template Component
 * Simple wrapper for page content with fade-in animation
 * No global loading state - each page handles its own loading
 */

"use client";

export default function Template({ children }) {
  // No loading state - just render content with fade-in
  return (
    <div 
      className="content-loaded"
      style={{
        animation: 'fadeIn 300ms ease-in-out'
      }}
    >
      {children}
    </div>
  );
}
