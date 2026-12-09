import React from 'react';

interface KopoolLogoProps {
  size?: number;
  bgColor?: string;
  className?: string;
}

export const KopoolLogo: React.FC<KopoolLogoProps> = ({
  size = 34,
  bgColor = '#2A495E',
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect width="64" height="64" rx="16" fill={bgColor} />
    <path
      d="M22 36C15.5 36 12 31 12 25.5C12 20 16.5 16 22 16C27.5 16 31 20.5 34 26L26 36H22Z"
      stroke="#FFFFFF"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M42 36C48.5 36 52 31 52 25.5C52 20 47.5 16 42 16C36.5 16 33 20.5 30 26L38 36H42Z"
      stroke="#B9E4E7"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 24C25.5 32 22 36.5 22 41.5C22 47 26.5 51 32 51C37.5 51 42 47 42 41.5C42 36.5 38.5 32 32 24Z"
      stroke="#FFFFFF"
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="41.5" r="5.5" fill="#B9E4E7" />
  </svg>
);
