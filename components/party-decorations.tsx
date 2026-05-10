"use client"

import { useState, useEffect } from "react"

// Chapeu de aniversario SVG
const PartyHatSVG = () => (
  <svg viewBox="0 0 40 50" fill="none" className="w-full h-full">
    {/* Triangulo do chapeu */}
    <path 
      d="M20 2 L38 48 L2 48 Z" 
      fill="#8b0000"
      stroke="#5c0000"
      strokeWidth="2"
    />
    {/* Faixas decorativas */}
    <path d="M12 30 L28 30" stroke="#a00000" strokeWidth="3" />
    <path d="M8 40 L32 40" stroke="#a00000" strokeWidth="3" />
    {/* Pompom no topo */}
    <circle cx="20" cy="4" r="4" fill="#dc2626" />
    <circle cx="18" cy="2" r="2" fill="#ef4444" />
    <circle cx="22" cy="3" r="2" fill="#b91c1c" />
  </svg>
)

// Confete SVG
const ConfettiSVG = () => (
  <svg viewBox="0 0 50 50" fill="none" className="w-full h-full">
    {/* Varios confetes espalhados */}
    <rect x="5" y="10" width="6" height="3" fill="#8b0000" transform="rotate(30 5 10)" />
    <rect x="20" y="5" width="5" height="2" fill="#dc2626" transform="rotate(-20 20 5)" />
    <rect x="35" y="15" width="6" height="3" fill="#b91c1c" transform="rotate(45 35 15)" />
    <rect x="10" y="30" width="5" height="2" fill="#ef4444" transform="rotate(-10 10 30)" />
    <rect x="30" y="35" width="6" height="3" fill="#8b0000" transform="rotate(60 30 35)" />
    <rect x="15" y="45" width="5" height="2" fill="#dc2626" transform="rotate(-45 15 45)" />
    <rect x="40" y="40" width="4" height="2" fill="#b91c1c" transform="rotate(15 40 40)" />
    <circle cx="25" cy="25" r="3" fill="#8b0000" />
    <circle cx="8" cy="20" r="2" fill="#dc2626" />
    <circle cx="42" cy="28" r="2" fill="#ef4444" />
  </svg>
)

// Caixa de presente SVG
const GiftBoxSVG = () => (
  <svg viewBox="0 0 50 55" fill="none" className="w-full h-full">
    {/* Caixa principal */}
    <rect x="5" y="20" width="40" height="30" fill="#8b0000" stroke="#5c0000" strokeWidth="2" />
    {/* Tampa da caixa */}
    <rect x="2" y="12" width="46" height="10" fill="#a00000" stroke="#5c0000" strokeWidth="2" />
    {/* Fita vertical */}
    <rect x="21" y="12" width="8" height="38" fill="#dc2626" />
    {/* Fita horizontal */}
    <rect x="5" y="30" width="40" height="6" fill="#dc2626" />
    {/* Laco */}
    <ellipse cx="25" cy="10" rx="8" ry="5" fill="#ef4444" stroke="#dc2626" strokeWidth="1" />
    <ellipse cx="20" cy="8" rx="5" ry="4" fill="#dc2626" />
    <ellipse cx="30" cy="8" rx="5" ry="4" fill="#dc2626" />
    <circle cx="25" cy="10" r="3" fill="#b91c1c" />
  </svg>
)

type DecoType = "hat" | "confetti" | "gift"

interface PartyDecorationsProps {
  side: "left" | "right"
}

export default function PartyDecorations({ side }: PartyDecorationsProps) {
  const [currentDeco, setCurrentDeco] = useState<DecoType>("hat")
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Alterna entre as decoracoes a cada 3 segundos
  useEffect(() => {
    if (!isClient) return

    const interval = setInterval(() => {
      setCurrentDeco(prev => {
        if (prev === "hat") return "confetti"
        if (prev === "confetti") return "gift"
        return "hat"
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isClient])

  if (!isClient) return null

  const renderDecoration = () => {
    switch (currentDeco) {
      case "hat":
        return <PartyHatSVG />
      case "confetti":
        return <ConfettiSVG />
      case "gift":
        return <GiftBoxSVG />
    }
  }

  return (
    <div 
      className="w-16 h-20 md:w-20 md:h-24 lg:w-24 lg:h-28 transition-all duration-500 animate-bounce pointer-events-none"
      style={{ 
        animationDuration: "2s", 
        animationDelay: side === "right" ? "0.5s" : "0s" 
      }}
    >
      {renderDecoration()}
    </div>
  )
}
