"use client"

import React from "react"
import { Sprout, Wrench, Zap, Home as HomeIcon, House, Paintbrush, Sparkles, Wind, Square, Blocks, Trees, Fence, Hammer, Leaf, Mountain, Layers } from "lucide-react"
import { Dock, DockIcon } from "./dock"
import { cn } from "@/lib/utils"

export interface ServicesDockProps {
  className?: string
  onServiceClick?: (serviceName: string) => void
}

const services = [
  { name: 'Landscaping', icon: Sprout },
  { name: 'Plumbing', icon: Wrench },
  { name: 'Electrical', icon: Zap },
  { name: 'Remodeling', icon: HomeIcon },
  { name: 'Roofing', icon: House },
  { name: 'Painting', icon: Paintbrush },
  { name: 'Cleaning', icon: Sparkles },
  { name: 'HVAC', icon: Wind },
  { name: 'Windows', icon: Square },
  { name: 'Concrete', icon: Blocks },
  { name: 'Tree Service', icon: Trees },
  { name: 'Fencing', icon: Fence },
  { name: 'Handyperson', icon: Hammer },
  { name: 'Lawn Care', icon: Leaf },
  { name: 'Hardscaping', icon: Mountain },
  { name: 'Flooring', icon: Layers },
]

export function ServicesDock({ className, onServiceClick }: ServicesDockProps) {
  return (
    <div className={cn("w-full flex justify-center py-8", className)}>
      <Dock
        magnification={80}
        distance={160}
        direction="bottom"
        className="bg-white/70 backdrop-blur-md shadow-xl border-2 border-[#a3be8c]/30 px-4"
      >
        {services.map((service) => (
          <DockIcon
            key={service.name}
            className="bg-white hover:bg-gradient-to-br hover:from-[#c8d5b9] hover:to-[#a3be8c] transition-all duration-200 shadow-lg group border border-[#a3be8c]/20"
          >
            <button
              onClick={() => onServiceClick?.(service.name)}
              className="w-full h-full flex flex-col items-center justify-center gap-1 p-2"
              aria-label={service.name}
            >
              <service.icon className="w-5 h-5 text-[#2d5016] group-hover:text-white transition-colors duration-200" />
              <span className="text-[9px] font-medium text-[#2d5016] group-hover:text-white text-center leading-tight transition-colors duration-200">
                {service.name}
              </span>
            </button>
          </DockIcon>
        ))}
      </Dock>
    </div>
  )
}
