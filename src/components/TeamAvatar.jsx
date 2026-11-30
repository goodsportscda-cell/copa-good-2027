import React from 'react';

export default function TeamAvatar({ team, size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs rounded-lg',
    md: 'w-12 h-12 text-sm rounded-xl',
    lg: 'w-16 h-16 text-lg rounded-2xl',
    xl: 'w-20 h-20 text-xl rounded-2xl',
  };

  const initials = (team?.name || 'EQ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  if (team?.logoUrl) {
    return (
      <img
        src={team.logoUrl}
        alt={team.name}
        className={`${sizeClasses[size] || sizeClasses.md} object-cover border border-[#262626] bg-[#0A0A0A] shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses[size] || sizeClasses.md} bg-gradient-to-br from-[#1A1A1A] to-[#121212] border border-[#EF4444]/45 text-[#FACC15] font-black flex items-center justify-center shrink-0 shadow-inner ${className}`}
    >
      {initials || 'GS'}
    </div>
  );
}
