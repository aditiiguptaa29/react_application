import React from 'react';

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow p-4 ${className}`}>{children}</div>
);

export default Card;
