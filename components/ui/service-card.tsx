"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  Icon: React.ComponentType<{ className?: string }>;
  name: string;
  onSelect?: (serviceName: string) => void;
}

export function ServiceCard({ Icon, name, onSelect }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    // Select service in dropdown
    if (onSelect) {
      onSelect(name);
    }

    // Scroll to form
    const formElement = document.getElementById('hero-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="flex flex-col items-center h-20">
      {/* Card Button */}
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        className={cn(
          "relative flex items-center justify-center cursor-pointer",
          "w-20 h-20 rounded-3xl",
          "transition-all duration-300 ease-out",
          "focus:outline-none focus:ring-2 focus:ring-[#a3be8c] focus:ring-offset-2",
          isHovered
            ? "bg-[#2d5016] shadow-lg scale-105"
            : "bg-white/90 hover:bg-white"
        )}
      >
        {/* Logo/Icon */}
        <div
          className={cn(
            "transition-colors duration-300",
            isHovered ? "text-white" : "text-[#a3be8c]"
          )}
        >
          <Icon className="w-8 h-8" />
        </div>
      </button>

      {/* Service Name - appears below on hover */}
      <div className="h-8 flex items-start justify-center mt-1">
        <p
          className={cn(
            "text-xs font-medium text-[#2d5016] whitespace-nowrap",
            "transition-all duration-500 ease-out",
            isHovered
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2"
          )}
        >
          {name}
        </p>
      </div>
    </div>
  );
}
