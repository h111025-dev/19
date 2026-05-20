import React from 'react';

// Hand-drawn Binder Rings for the notepad left edge
export function BinderRings() {
  return (
    <div className="absolute left-[-24px] top-[40px] bottom-[40px] w-6 flex flex-col justify-between pointer-events-none z-20">
      {[...Array(6)].map((_, i) => (
        <svg key={i} className="w-12 h-8 drop-shadow" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Metal Ring */}
          <path 
            d="M3 15C3 6.7 10 3 20 3C30 3 37 8 37 15C37 22 30 27 20 27" 
            stroke="#1a1a1a" 
            strokeWidth="3.5" 
            strokeLinecap="round"
          />
          {/* Ring Highlights */}
          <path 
            d="M6 10C8 6 12 5 18 5" 
            stroke="#ffffff" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            opacity="0.8"
          />
          {/* Paper Hole Backing */}
          <circle cx="36" cy="15" r="4" fill="#e5e7eb" stroke="#1a1a1a" strokeWidth="2" />
        </svg>
      ))}
    </div>
  );
}

// Hand-drawn Wire Paper Clip
export function PaperClip({ className = "" }) {
  return (
    <svg 
      className={`w-8 h-12 stroke-current text-slate-700 select-none ${className}`} 
      viewBox="0 0 24 36" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M8 26V8C8 5.79 9.79 4 12 4C14.21 4 16 5.79 16 8V30C16 33.31 13.31 36 10 36C6.69 36 4 33.31 4 30V12C4 9.79 5.79 8 8 8C10.21 8 12 9.79 12 12V26" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

// Hand-drawn Paper Tape for sticking notes
export function StickyTape({ className = "", rotation = "-3deg" }) {
  return (
    <div 
      className={`h-6 w-20 bg-amber-100/40 backdrop-blur-[0.5px] border-l-2 border-r-2 border-dashed border-amber-800/20 shadow-sm pointer-events-none select-none ${className}`}
      style={{ 
        transform: `rotate(${rotation})`,
        borderRadius: '2px 4px 3px 1px'
      }}
    />
  );
}

// Hand-drawn Arrow Sketch for indicators
export function ArrowSketch({ className = "" }) {
  return (
    <svg 
      className={`w-10 h-10 stroke-current text-slate-800 ${className}`} 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M8 20C15 18 28 20 32 20M32 20C27 16 25 10 24 8M32 20C28 23 25 29 23 32" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

// Custom hand-drawn icon wrappers for standard checklist icon
export function PencilIcon({ className = "" }) {
  return (
    <svg className={`stroke-current fill-none ${className}`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Hand-drawn Star for highlighting priority
export function HandDrawnStar({ className = "", active = false }) {
  return (
    <svg 
      className={`${className} stroke-current ${active ? 'fill-yellow-300 text-yellow-500' : 'fill-none text-slate-400'}`} 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

// Paper Rip effect element
export function PaperRip() {
  return (
    <div className="w-full h-2 overflow-hidden flex select-none pointer-events-none absolute bottom-0 left-0" style={{ transform: 'translateY(100%)' }}>
      {[...Array(20)].map((_, i) => (
        <svg key={i} className="w-8 h-4 fill-amber-50/90 text-slate-200" viewBox="0 0 20 10" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0 L10 6 L20 0 Z" stroke="#1a1a1a" strokeWidth="1" />
        </svg>
      ))}
    </div>
  );
}
