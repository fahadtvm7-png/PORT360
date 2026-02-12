
import React from 'react';

interface PortLogoProps {
  className?: string;
}

const PortLogo: React.FC<PortLogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 512 512" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        {/* Shield Facet Gradients for 3D Effect */}
        <linearGradient id="facet-tr" x1="384" y1="128" x2="384" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00AEEF" />
          <stop offset="100%" stopColor="#0072BC" />
        </linearGradient>
        <linearGradient id="facet-tl" x1="128" y1="128" x2="128" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0072BC" />
          <stop offset="100%" stopColor="#003366" />
        </linearGradient>
        <linearGradient id="facet-br" x1="384" y1="320" x2="384" y2="448" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0072BC" />
          <stop offset="100%" stopColor="#003366" />
        </linearGradient>
        <linearGradient id="facet-bl" x1="128" y1="320" x2="128" y2="448" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#003366" />
          <stop offset="100%" stopColor="#001A33" />
        </linearGradient>
        
        {/* Green Tick Gradient */}
        <linearGradient id="tickGradient" x1="320" y1="200" x2="380" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8DC63F" />
          <stop offset="100%" stopColor="#7AC943" />
        </linearGradient>
      </defs>

      {/* Shield Main Shape - 4 Facets for the 3D "Folded" Look */}
      {/* Top Left Facet */}
      <path d="M256 128C156 128 128 156 128 256V320H256V128Z" fill="url(#facet-tl)" />
      {/* Top Right Facet */}
      <path d="M256 128C356 128 384 156 384 256V320H256V128Z" fill="url(#facet-tr)" />
      {/* Bottom Left Facet */}
      <path d="M128 320V350C128 400 200 448 256 448V320H128Z" fill="url(#facet-bl)" />
      {/* Bottom Right Facet */}
      <path d="M384 320V350C384 400 312 448 256 448V320H384Z" fill="url(#facet-br)" />

      {/* The White Anchor - Centered and Crisp */}
      <g>
        {/* Anchor Ring (Top) */}
        <circle cx="256" cy="184" r="22" stroke="white" strokeWidth="14" fill="none" />
        {/* Anchor Shaft */}
        <rect x="249" y="206" width="14" height="130" fill="white" />
        {/* Anchor Crossbar */}
        <rect x="214" y="224" width="84" height="14" rx="7" fill="white" />
        {/* Anchor Flukes (Curved Base) */}
        <path 
          d="M170 300C170 347.5 208.5 386 256 386C303.5 386 342 347.5 342 300" 
          stroke="white" 
          strokeWidth="16" 
          strokeLinecap="round" 
          fill="none" 
        />
        {/* Arrow Tips for Flukes */}
        <path d="M170 305L158 285L182 285Z" fill="white" />
        <path d="M342 305L330 285L354 285Z" fill="white" />
      </g>

      {/* The Branded Green Tick - Precise Placement */}
      <path 
        d="M256 386C300 386 370 340 370 200C370 310 320 375 256 405V386Z" 
        fill="url(#tickGradient)" 
      />
      <path 
        d="M256 386L310 420L370 200" 
        stroke="#7AC943" 
        strokeWidth="18" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
    </svg>
  );
};

export default PortLogo;
