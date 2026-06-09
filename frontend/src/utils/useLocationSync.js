import { useState, useEffect } from 'react';

const ROUTE_CHANGE_EVENT = 'custom_route_change';

export function useLocationSync(defaultVal, pathIndex) {
  const [state, setState] = useState(() => {
    const parts = window.location.pathname.split('/').filter(Boolean);
    return parts[pathIndex] || defaultVal;
  });

  useEffect(() => {
    const parts = window.location.pathname.split('/').filter(Boolean);
    const currentState = parts[pathIndex] || defaultVal;
    
    if (state !== currentState) {
      if (state) {
        parts[pathIndex] = state;
        // Truncate any child paths when parent changes
        parts.length = pathIndex + 1;
      } else {
        parts.length = pathIndex;
      }
      const newPath = '/' + parts.filter(Boolean).join('/');
      
      if (window.location.pathname !== newPath) {
        window.history.pushState(null, '', newPath);
        window.dispatchEvent(new Event(ROUTE_CHANGE_EVENT));
      }
    }
  }, [state, pathIndex, defaultVal]);

  useEffect(() => {
    const handlePopState = () => {
      const parts = window.location.pathname.split('/').filter(Boolean);
      setState(parts[pathIndex] || defaultVal);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener(ROUTE_CHANGE_EVENT, handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener(ROUTE_CHANGE_EVENT, handlePopState);
    };
  }, [pathIndex, defaultVal]);

  return [state, setState];
}
