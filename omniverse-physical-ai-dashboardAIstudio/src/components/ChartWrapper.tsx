import React, { useRef, useState, useEffect } from 'react';

export const ChartWrapper = ({ children }: { children: (width: number, height: number) => React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    
    // We use a ResizeObserver to get the true dimensions
    const observer = new ResizeObserver((entries) => {
      // Debounce with rAF
      window.requestAnimationFrame(() => {
        if (!entries || entries.length === 0) return;
        const entry = entries[0];
        let width = entry.contentRect.width;
        let height = entry.contentRect.height;
        // Only update if Dimensions are strictly greater than 0
        if (width > 0 && height > 0) {
          setDimensions({ width, height });
        }
      });
    });
    
    observer.observe(containerRef.current);

    // Grab initial size in case ResizeObserver fires too late
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setDimensions({ width: rect.width, height: rect.height });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full min-w-0 min-h-0 relative overflow-hidden">
      <div className="absolute inset-0">
        {dimensions.width > 0 && dimensions.height > 0 ? children(dimensions.width, dimensions.height) : null}
      </div>
    </div>
  );
};
