import React from 'react';
import { getTechIcon } from '../../utils/getTechIcon';
import './TechBadge.scss';

export const TechBadge = ({ 
  name, 
  icon = null, 
  size = 'md', 
  variant = 'default',
  className = '',
  ...props 
}) => {
  return (
    <div 
      className={`tech-badge ${size} ${variant} ${className}`}
      {...props}
    >
      <span className="badge-icon">{icon || getTechIcon(name)}</span>
      <span className="badge-name">{name}</span>
    </div>
  );
};

export default TechBadge;
