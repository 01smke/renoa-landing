"use client";

import { useEffect, useState, useMemo } from "react";

export function AnimatedBackground() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Pre-calculate all dot properties ONCE and memoize them
  const dots = useMemo(() => {
    if (!isMounted) return [];
    return [...Array(20)].map(() => ({
      size: Math.random() * 8 + 4,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.4 + 0.3,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 15,
      glow: Math.random() * 20 + 10,
      gradient: Math.random() * 30 + 20,
    }));
  }, [isMounted]);

  useEffect(() => {
    setIsMounted(true);
    // Delay to prevent spawn tweaking
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              borderRadius: "50%",
              background: `radial-gradient(circle, #ffffff ${dot.gradient}%, transparent 70%)`,
              boxShadow: `0 0 ${dot.glow}px #ffffff`,
              opacity: dot.opacity,
              animationDelay: `${dot.delay}s`,
              animationDuration: `${dot.duration}s`,
              willChange: "transform",
            }}
          />
        ))}
      </div>
    </div>
  );
}
