"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"

// Imagens para cada estagio
// Ovo = inicial (0 cliques), pequeno = 1-3 cliques, medio = 4-6 cliques, final = 7+ cliques
const STAGES = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%286%29-T0G6cGoSZG1e5OY1hKR1E8plVVFEVQ.png", name: "Ovo Misterioso", size: 100 },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%283%29-0rwvwPaM78ZQmRedUXdRLAbz5mtFpB.png", name: "Morcego Bebe", size: 120 },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%284%29-AB4oJ03vPIKD62edvYkfLDa94lEPks.png", name: "Morcego das Trevas", size: 150 },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%285%29-yiDmRoSrTjiwWWcmo7ZCxmJS3cPSeG.png", name: "EDY SELVAGEM", size: 200 },
]

// Imagem do dedo do meio
const MIDDLE_FINGER_IMG = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%287%29-Ets0m8PRYWLnP18RCuYXFKsExTsEa3.png"

// Audios que tocam ao clicar no Edy Selvagem
const REACTION_AUDIOS: string[] = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/edimilson-olhos-vermelhos-pinga-98hJ7M9QoQZr4mEygxJ76AmXaAgtDh.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/setembro-vai-entrar-o-grosso-lula_020913-KQVtHj0j4h5VjlsIfeipfXzpGS0dcZ.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lula-vai-todo-mindo-se-fdr_020740-dQiDS46Hd4Rukwra3QTiHhi5HpbHau.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vai-tomar-sua-cu-bFwbW99rU2whM5KkiZzHjOY3yOEoRR.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ssstik.io_1771850854126_095544-o2FMDVEq9Pv6HEUdk5Tg5gkVHwW1XD.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e-q-eu-to-meio-gripadinha-aOOTbo3LOfN13q81s6UCvyqIt7ik7N.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/viktor-blitzcrank-YtRRIjElf7wzmVvINoMR0U6JkuzWp7.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabalha-nego_NZpQoJ9-fpyvt8Nixm3MUth4ZkWG0rSyBcWCQg.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/brutal-acabou-pro-beta-globo-feN3AJI4d4wE1bBO5gRutdf5lBlsWB.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nao-chorax_a5hD48K-yjdy0D9RMixgQfwR7HsIuozmEosYHL.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ai-que-delicia-mickey-v4tUpO4n21H5dglutaceGnVOiFysov.mp3",
]

export default function Tamagotchi() {
  const [stats, setStats] = useState({
    lol: 0,
    manhwa: 0,
    humorNegro: 0
  })
  const [stage, setStage] = useState(0)
  const [frame, setFrame] = useState(0)
  const [showPopup, setShowPopup] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  
  // Estados para a reacao do Edy Selvagem
  const [showMiddleFinger, setShowMiddleFinger] = useState(false)
  const [middleFingerScale, setMiddleFingerScale] = useState(0.1)
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null)
  const [nextAction, setNextAction] = useState<"finger" | "audio">("finger") // Alterna entre dedo e audio
  const [availableAudios, setAvailableAudios] = useState<string[]>([...REACTION_AUDIOS]) // Audios disponiveis para tocar

  // Animacao de bater asas / tremer
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % 2)
    }, 400)
    return () => clearInterval(interval)
  }, [])

  // Calcula o estagio baseado no total de cliques
  useEffect(() => {
    const total = stats.lol + stats.manhwa + stats.humorNegro
    
    if (total >= 9) {
      // Todos completos - mostra popup com morcego final
      setStage(2) // mantem o medio na tela atras
      setShowPopup(true)
    } else if (total >= 6) {
      // Estagio 3 - morcego medio (6-8 cliques)
      setStage(2)
    } else if (total >= 3) {
      // Estagio 2 - morcego pequeno (3-5 cliques)
      setStage(1)
    } else {
      // Inicial - ovo (0-2 cliques)
      setStage(0)
    }
  }, [stats])

  // Animacao do dedo do meio crescendo
  useEffect(() => {
    if (showMiddleFinger) {
      const startTime = Date.now()
      const duration = 800 // 800ms para a animacao completa
      
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing: começa devagar, acelera no final
        const easeInQuad = progress * progress
        const newScale = 0.1 + (3 * easeInQuad) // Cresce de 0.1 a 3.1
        
        setMiddleFingerScale(newScale)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          // Fim da animacao - esconde apos um breve momento
          setTimeout(() => {
            setShowMiddleFinger(false)
            setMiddleFingerScale(0.1)
          }, 300)
        }
      }
      
      requestAnimationFrame(animate)
    }
  }, [showMiddleFinger])

  const handleClick = (stat: 'lol' | 'manhwa' | 'humorNegro') => {
    if (showPopup) return
    
    setStats(prev => {
      if (prev[stat] >= 3) return prev
      
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 300)
      
      return {
        ...prev,
        [stat]: prev[stat] + 1
      }
    })
  }

  // Funcao para obter o proximo audio sem repeticao
  const getNextAudio = useCallback(() => {
    if (availableAudios.length === 0) {
      // Todos os audios foram tocados, reseta a lista
      const shuffled = [...REACTION_AUDIOS].sort(() => Math.random() - 0.5)
      setAvailableAudios(shuffled.slice(1)) // Remove o primeiro que sera tocado agora
      return shuffled[0]
    }
    
    // Pega um audio aleatorio dos disponiveis
    const randomIndex = Math.floor(Math.random() * availableAudios.length)
    const selectedAudio = availableAudios[randomIndex]
    
    // Remove o audio selecionado da lista de disponiveis
    setAvailableAudios(prev => prev.filter((_, i) => i !== randomIndex))
    
    return selectedAudio
  }, [availableAudios])

  // Reacao ao clicar no Edy Selvagem
  const handleEdyClick = useCallback(() => {
    if (showMiddleFinger) return // Evita multiplos cliques durante animacao
    
    // Alterna entre dedo e audio
    if (nextAction === "finger") {
      // Mostra o dedo do meio
      setShowMiddleFinger(true)
      setNextAction("audio")
    } else {
      // Para o audio anterior se estiver tocando
      if (currentAudio) {
        currentAudio.pause()
        currentAudio.currentTime = 0
      }
      
      // Toca o proximo audio sem repeticao
      const nextAudioUrl = getNextAudio()
      const audio = new Audio(nextAudioUrl)
      setCurrentAudio(audio)
      audio.play().catch(() => {
        // Se falhar ao tocar audio, mostra o dedo como fallback
        setShowMiddleFinger(true)
      })
      setNextAction("finger")
    }
  }, [showMiddleFinger, currentAudio, nextAction, getNextAudio])

  const closePopup = () => {
    setShowPopup(false)
    setIsComplete(true)
  }

  // Se ja completou, mostra o morcego final permanentemente
  const currentStage = isComplete ? STAGES[3] : STAGES[stage]
  const wingAnimation = frame === 0 ? "rotate-0" : "rotate-1"
  const isEdySelvagem = isComplete || stage === 3

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Console do Tamagotchi */}
      <div className="relative">
        {/* Corpo do console */}
        <div className="bg-gradient-to-b from-zinc-900 to-black border-4 border-zinc-800 rounded-3xl p-6 shadow-[0_0_40px_rgba(139,0,0,0.3),inset_0_2px_20px_rgba(0,0,0,0.8)]">
          
          {/* Tela do Tamagotchi */}
          <div className="bg-gradient-to-b from-zinc-950 to-black border-4 border-[#8b0000]/50 rounded-2xl p-6 mb-6 min-h-[280px] flex flex-col items-center justify-center relative overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]">
            
            {/* Efeito de scanlines */}
            <div className="absolute inset-0 pointer-events-none opacity-10" 
                 style={{
                   backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)"
                 }} 
            />
            
            {/* Nome do estagio */}
            <div className="text-[#8b0000] font-[var(--font-pixel)] text-base md:text-lg mb-4 tracking-wide drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              {currentStage.name}
            </div>
            
            {/* Personagem */}
            <div 
              className={`transition-all duration-300 ${isAnimating ? 'scale-110' : 'scale-100'} ${wingAnimation} ${isEdySelvagem ? 'cursor-pointer hover:scale-105' : ''}`}
              onClick={isEdySelvagem ? handleEdyClick : undefined}
            >
              <Image
                src={currentStage.src}
                alt={currentStage.name}
                width={currentStage.size}
                height={currentStage.size}
                className="drop-shadow-[0_0_20px_rgba(139,0,0,0.6)]"
                style={{ imageRendering: "pixelated" }}
                priority
              />
            </div>

            {/* Animacao do dedo do meio */}
            {showMiddleFinger && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <Image
                  src={MIDDLE_FINGER_IMG}
                  alt="Reacao"
                  width={150}
                  height={150}
                  className="drop-shadow-[0_0_30px_rgba(139,0,0,1)]"
                  style={{ 
                    imageRendering: "pixelated",
                    transform: `scale(${middleFingerScale})`,
                    transition: 'none'
                  }}
                />
              </div>
            )}

            {/* Indicadores de progresso */}
            <div className="flex gap-4 mt-6">
              {[stats.lol, stats.manhwa, stats.humorNegro].map((val, i) => (
                <div key={i} className="flex gap-1">
                  {[0, 1, 2].map(j => (
                    <div 
                      key={j} 
                      className={`w-3 h-3 rounded-sm border border-[#8b0000]/50 transition-all duration-300 ${
                        j < val 
                          ? 'bg-[#8b0000] shadow-[0_0_8px_rgba(139,0,0,0.8)]' 
                          : 'bg-zinc-900'
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Botoes de acao */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => handleClick('lol')}
              disabled={stats.lol >= 3 || showPopup}
              className="bg-[#8b0000] hover:bg-[#a00000] disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-black text-sm md:text-base px-4 py-3 rounded-xl transition-all duration-200 shadow-[0_4px_0_#5c0000,0_0_15px_rgba(139,0,0,0.4)] hover:shadow-[0_2px_0_#5c0000,0_0_20px_rgba(139,0,0,0.6)] active:shadow-none active:translate-y-1 disabled:shadow-none font-[var(--font-pixel)] tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]"
            >
              LOL
              <span className="block text-xs mt-1 opacity-80">{stats.lol}/3</span>
            </button>
            <button
              onClick={() => handleClick('manhwa')}
              disabled={stats.manhwa >= 3 || showPopup}
              className="bg-[#8b0000] hover:bg-[#a00000] disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-black text-sm md:text-base px-4 py-3 rounded-xl transition-all duration-200 shadow-[0_4px_0_#5c0000,0_0_15px_rgba(139,0,0,0.4)] hover:shadow-[0_2px_0_#5c0000,0_0_20px_rgba(139,0,0,0.6)] active:shadow-none active:translate-y-1 disabled:shadow-none font-[var(--font-pixel)] tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]"
            >
              MANHWA
              <span className="block text-xs mt-1 opacity-80">{stats.manhwa}/3</span>
            </button>
            <button
              onClick={() => handleClick('humorNegro')}
              disabled={stats.humorNegro >= 3 || showPopup}
              className="bg-[#8b0000] hover:bg-[#a00000] disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-black text-sm md:text-base px-4 py-3 rounded-xl transition-all duration-200 shadow-[0_4px_0_#5c0000,0_0_15px_rgba(139,0,0,0.4)] hover:shadow-[0_2px_0_#5c0000,0_0_20px_rgba(139,0,0,0.6)] active:shadow-none active:translate-y-1 disabled:shadow-none font-[var(--font-pixel)] tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]"
            >
              HUMOR NEGRO
              <span className="block text-xs mt-1 opacity-80">{stats.humorNegro}/3</span>
            </button>
          </div>
        </div>
      </div>

      {/* Popup final */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-zinc-900 to-black border-4 border-[#8b0000] rounded-2xl p-8 max-w-md text-center shadow-[0_0_60px_rgba(139,0,0,0.6)] animate-in fade-in zoom-in duration-300">
            {/* Morcego final */}
            <div className="mb-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sem%20nome%20%285%29-yiDmRoSrTjiwWWcmo7ZCxmJS3cPSeG.png"
                alt="EDY SELVAGEM"
                width={200}
                height={200}
                className="mx-auto drop-shadow-[0_0_30px_rgba(139,0,0,0.8)]"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
            
            {/* Texto */}
            <p className="text-[#8b0000] font-[var(--font-pixel)] text-sm md:text-base leading-relaxed mb-6 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              oh, voce acaba de criar um edy selvagem! ele esta sedento por sangue...mas por que um vampiro precisaria de uma faca...?
            </p>
            
            {/* Botao para fechar */}
            <button
              onClick={closePopup}
              className="bg-[#8b0000] hover:bg-[#a00000] text-white font-black text-sm md:text-base px-6 py-4 rounded-xl transition-all duration-200 shadow-[0_4px_0_#5c0000,0_0_20px_rgba(139,0,0,0.5)] hover:shadow-[0_2px_0_#5c0000,0_0_30px_rgba(139,0,0,0.7)] active:shadow-none active:translate-y-1 font-[var(--font-pixel)] tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]"
            >
              QUE NOSSA SENHORA DAS FACAS ME PROTEJA
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
