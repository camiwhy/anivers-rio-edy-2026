"use client"

import { useEffect, useState } from "react"

// Gota de sangue elegante
const BloodDropSVG = () => (
  <svg viewBox="0 0 20 32" fill="none" className="w-full h-full">
    {/* Forma da gota */}
    <path 
      d="M10 2 C10 2 2 14 2 20 C2 26 5.5 30 10 30 C14.5 30 18 26 18 20 C18 14 10 2 10 2 Z" 
      stroke="#8b0000" 
      strokeWidth="1.2" 
      strokeLinejoin="round"
      fill="none"
    />
    {/* Reflexo/brilho */}
    <path 
      d="M6 18 C5 20 5 23 6 25" 
      stroke="#8b0000" 
      strokeWidth="0.8" 
      strokeLinecap="round"
      opacity="0.5"
    />
    <circle cx="6" cy="16" r="1" stroke="#8b0000" strokeWidth="0.6" fill="none" />
  </svg>
)

interface Decoration {
  id: number
  x: number
  delay: number
  duration: number
  side: "left" | "right"
  size: number
  rotation: number
}

export default function FallingDecorations() {
  const [decorations, setDecorations] = useState<Decoration[]>([])
  const [isClient, setIsClient] = useState(false)
  const [isReady, setIsReady] = useState(false)

  // Espera o componente montar no cliente para evitar acumulo de gotas
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return
    
    const initialDecorations: Decoration[] = []

    // Cria gotas sincronizadas para ambos os lados
    for (let i = 0; i < 15; i++) {
      // Valores compartilhados para sincronizar ambos os lados
      const sharedDelay = (i / 15) * 12 // Distribui uniformemente ao longo de 12 segundos
      const sharedDuration = 10 + (i % 3) * 2 // 10, 12 ou 14 segundos
      const sharedSize = 18 + (i % 4) * 4 // Tamanhos variados mas consistentes
      
      // Lado esquerdo
      initialDecorations.push({
        id: i,
        x: 20 + (i % 5) * 12, // Posicoes distribuidas
        delay: sharedDelay,
        duration: sharedDuration,
        side: "left",
        size: sharedSize,
        rotation: -10 + (i % 3) * 5,
      })

      // Lado direito - mesmos parametros para sincronizar
      initialDecorations.push({
        id: i + 15,
        x: 20 + (i % 5) * 12, // Mesmas posicoes espelhadas
        delay: sharedDelay,
        duration: sharedDuration,
        side: "right",
        size: sharedSize,
        rotation: 10 - (i % 3) * 5,
      })
    }

    setDecorations(initialDecorations)
    
    // Pequeno delay para garantir que o CSS foi aplicado antes de mostrar
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [isClient])

  // Nao renderiza nada ate o cliente estar pronto
  if (!isClient || !isReady) return null

  return (
    <>
      {/* Lado esquerdo */}
      <div className="fixed left-0 top-0 h-full w-20 md:w-28 lg:w-36 overflow-hidden pointer-events-none z-10">
        {decorations
          .filter((d) => d.side === "left")
          .map((decoration) => (
            <div
              key={decoration.id}
              className="absolute opacity-0"
              style={{
                left: `${decoration.x}%`,
                top: "-80px",
                width: `${decoration.size}px`,
                height: `${decoration.size * 1.6}px`,
                transform: `rotate(${decoration.rotation}deg)`,
                animation: `fallLeft ${decoration.duration}s linear infinite`,
                animationDelay: `${decoration.delay}s`,
              }}
            >
              <BloodDropSVG />
            </div>
          ))}
      </div>

      {/* Lado direito */}
      <div className="fixed right-0 top-0 h-full w-20 md:w-28 lg:w-36 overflow-hidden pointer-events-none z-10">
        {decorations
          .filter((d) => d.side === "right")
          .map((decoration) => (
            <div
              key={decoration.id}
              className="absolute opacity-0"
              style={{
                left: `${decoration.x}%`,
                top: "-80px",
                width: `${decoration.size}px`,
                height: `${decoration.size * 1.6}px`,
                transform: `rotate(${decoration.rotation}deg)`,
                animation: `fallRight ${decoration.duration}s linear infinite`,
                animationDelay: `${decoration.delay}s`,
              }}
            >
              <BloodDropSVG />
            </div>
          ))}
      </div>

      <style jsx global>{`
        @keyframes fallLeft {
          0% {
            top: -80px;
            opacity: 0;
            transform: rotate(-10deg) translateX(0);
          }
          5% {
            opacity: 0.4;
          }
          50% {
            transform: rotate(5deg) translateX(8px);
            opacity: 0.4;
          }
          95% {
            opacity: 0.4;
          }
          100% {
            top: 105vh;
            opacity: 0;
            transform: rotate(10deg) translateX(-4px);
          }
        }
        @keyframes fallRight {
          0% {
            top: -80px;
            opacity: 0;
            transform: rotate(10deg) translateX(0);
          }
          5% {
            opacity: 0.4;
          }
          50% {
            transform: rotate(-5deg) translateX(-8px);
            opacity: 0.4;
          }
          95% {
            opacity: 0.4;
          }
          100% {
            top: 105vh;
            opacity: 0;
            transform: rotate(-10deg) translateX(4px);
          }
        }
      `}</style>
    </>
  )
}
