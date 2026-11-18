import React from 'react';

// Render children directly without magnetic translation for clean, stable button interaction
export const MagneticButton = ({ children, className = '', ...props }) => {
  return (
    <div className={`button-wrap ${className}`} {...props}>
      {children}
    </div>
  );
};

export default MagneticButton;
