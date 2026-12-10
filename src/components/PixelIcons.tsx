import React from 'react';

interface IconProps {
  className?: string;
}

export const NotepadPixelIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect x="7" y="6" width="26" height="30" rx="2" fill="#FFFFFF" stroke="#3B2314" strokeWidth="2.5" />
    <rect x="7" y="6" width="26" height="7" fill="#FFD15C" stroke="#3B2314" strokeWidth="2.5" />
    <rect x="11" y="3" width="3" height="5" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.5" />
    <rect x="18.5" y="3" width="3" height="5" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.5" />
    <rect x="26" y="3" width="3" height="5" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.5" />
    <line x1="12" y1="18" x2="28" y2="18" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="square" />
    <line x1="12" y1="23" x2="25" y2="23" stroke="#FF8A3D" strokeWidth="2.2" strokeLinecap="square" />
    <line x1="12" y1="28" x2="22" y2="28" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="square" />
  </svg>
);

export const FolderPixelIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 11C4 9.89543 4.89543 9 6 9H15L18 13H34C35.1046 13 36 13.8954 36 15V31C36 32.1046 35.1046 33 34 33H6C4.89543 33 4 32.1046 4 31V11Z"
      fill="#FF8A3D"
      stroke="#3B2314"
      strokeWidth="2.5"
    />
    <rect x="6" y="16" width="28" height="15" rx="1" fill="#FFD15C" stroke="#3B2314" strokeWidth="2" />
    <rect x="10" y="19" width="10" height="3" fill="#FFFFFF" stroke="#3B2314" strokeWidth="1.2" />
  </svg>
);

export const BrowserPixelIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="14" fill="#FFD15C" stroke="#3B2314" strokeWidth="2.5" />
    <ellipse cx="20" cy="20" rx="7" ry="14" fill="#FFFDF5" stroke="#3B2314" strokeWidth="2" />
    <line x1="6" y1="20" x2="34" y2="20" stroke="#3B2314" strokeWidth="2" />
    <line x1="9" y1="13" x2="31" y2="13" stroke="#FF8A3D" strokeWidth="2" />
    <line x1="9" y1="27" x2="31" y2="27" stroke="#FF8A3D" strokeWidth="2" />
    <circle cx="31" cy="11" r="4.5" fill="#FF7EB6" stroke="#3B2314" strokeWidth="2" />
  </svg>
);

export const CameraPixelIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect x="5" y="11" width="30" height="22" rx="2" fill="#FFE5D4" stroke="#3B2314" strokeWidth="2.5" />
    <path d="M13 11L15.5 7H24.5L27 11H13Z" fill="#FF8A3D" stroke="#3B2314" strokeWidth="2.2" />
    <circle cx="20" cy="22" r="6.5" fill="#FFD15C" stroke="#3B2314" strokeWidth="2.5" />
    <circle cx="20" cy="22" r="2.8" fill="#3B2314" />
    <rect x="28" y="15" width="4" height="3" fill="#FF7EB6" stroke="#3B2314" strokeWidth="1.5" />
  </svg>
);

export const SecretHeartPixelIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="7" width="28" height="26" rx="2" fill="#FF7EB6" stroke="#3B2314" strokeWidth="2.5" />
    <rect x="6" y="7" width="28" height="6" fill="#FFD15C" stroke="#3B2314" strokeWidth="2.2" />
    <path
      d="M20 28.5C20 28.5 12 23.8 12 18.8C12 16.6 13.7 15 15.8 15C17.4 15 19 16 20 17.5C21 16 22.6 15 24.2 15C26.3 15 28 16.6 28 18.8C28 23.8 20 28.5 20 28.5Z"
      fill="#FFFDF5"
      stroke="#3B2314"
      strokeWidth="2"
    />
  </svg>
);

export const SunStartLogo: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="5.5" fill="#FFD15C" stroke="#3B2314" strokeWidth="2" />
    <line x1="12" y1="2" x2="12" y2="5" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="12" y1="19" x2="12" y2="22" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="2" y1="12" x2="5" y2="12" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="19" y1="12" x2="22" y2="12" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="4.9" y1="4.9" x2="7" y2="7" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="17" y1="17" x2="19.1" y2="19.1" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="19.1" y1="4.9" x2="17" y2="7" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
    <line x1="7" y1="17" x2="4.9" y2="19.1" stroke="#3B2314" strokeWidth="2" strokeLinecap="square" />
  </svg>
);
