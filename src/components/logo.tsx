import React from 'react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 text-2xl font-bold font-headline text-primary ${className}`}>
      <span role="img" aria-label="plant sapling">🌱</span>
      <span>FarmGuide</span>
    </div>
  );
};

export default Logo;
