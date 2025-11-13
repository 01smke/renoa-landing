"use client"

import React from "react"
import Link from "next/link"
import { Wrench, Snowflake, Flame, Hammer } from "lucide-react"
import { Dock, DockIcon } from "./dock"
import { cn } from "@/lib/utils"

export interface RenoaDockProps {
  className?: string
}

const services = [
  {
    name: "Plumbing",
    icon: Wrench,
    href: "/services/plumbing",
    color: "bg-blue-500",
  },
  {
    name: "Snow Removal",
    icon: Snowflake,
    href: "/services/snow-removal",
    color: "bg-cyan-400",
  },
  {
    name: "Furnace Repair",
    icon: Flame,
    href: "/services/furnace-repair",
    color: "bg-orange-500",
  },
  {
    name: "Deck Building",
    icon: Hammer,
    href: "/services/deck-building",
    color: "bg-amber-600",
  },
]

export function RenoaDock({ className }: RenoaDockProps) {
  return (
    <div className={cn("fixed bottom-8 left-0 right-0 z-50", className)}>
      <Dock
        magnification={70}
        distance={150}
        direction="bottom"
        className="bg-white/80 backdrop-blur-md shadow-2xl border-2 border-[#a3be8c]/20"
      >
        {services.map((service) => (
          <DockIcon
            key={service.name}
            className="bg-white hover:bg-gradient-to-br hover:from-[#c8d5b9] hover:to-[#a3be8c] transition-all duration-300 shadow-lg group"
          >
            <Link
              href={service.href}
              className="w-full h-full flex items-center justify-center"
              aria-label={service.name}
            >
              <service.icon className="w-6 h-6 text-[#2d5016] group-hover:text-white transition-colors" />
            </Link>
          </DockIcon>
        ))}
      </Dock>
    </div>
  )
}
