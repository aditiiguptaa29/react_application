import React from 'react';

export const Badge = ({ children, className = '' }) => (
  <span className={`inline-block text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-800 ${className}`}>
    {children}
  </span>
);

export default Badge;
