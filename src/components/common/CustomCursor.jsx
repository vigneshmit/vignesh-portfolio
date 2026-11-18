import { useEffect } from 'react';

/**
 * Standard Native Browser Cursor
 * Custom cursors are completely disabled per user preference.
 */
export const CustomCursor = () => {
  useEffect(() => {
    document.documentElement.classList.remove('has-3d-cursor', 'has-normal-cursor', 'has-figma-cursor');
  }, []);

  return null;
};

export default CustomCursor;
