"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, ChevronLeft, ChevronRight, Heart } from "lucide-react"
import PartyDecorations from "./party-decorations"
import Image from "next/image"

interface AudioPlayerProps {
  className?: string
}

const AUDIO_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Ptt%202026-05-09%20at%2021.38.38%20%281%29-xQZgfpMht67fphKkAq5sLY0atvONW4.mp3"

const MESSAGE_IMAGE_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20tela%202026-05-09%20214310-uXjzjRHa2Gl1pvVCZKSx9rBzvdGmjt.png"

export default function AudioPlayer({ className }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [currentView, setCurrentView] = useState<"player" | "message">("player")

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleDurationChange = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("durationchange", handleDurationChange)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("durationchange", handleDurationChange)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlay = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return
    const time = parseFloat(e.target.value)
    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return
    const vol = parseFloat(e.target.value)
    audioRef.current.volume = vol
    setVolume(vol)
    setIsMuted(vol === 0)
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    if (isMuted) {
      audioRef.current.volume = volume || 0.7
      setIsMuted(false)
    } else {
      audioRef.current.volume = 0
      setIsMuted(true)
    }
  }

  const skip = (seconds: number) => {
    if (!audioRef.current) return
    const newTime = Math.max(0, Math.min(duration, currentTime + seconds))
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className={`relative overflow-hidden rounded-t-[40px] ${className}`}>
      {/* Fundo decorativo gotico */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-red-950" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(127,29,29,0.2)_0%,transparent_50%)]" />
      
      {/* Padrao de grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(127,29,29,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(127,29,29,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      {/* Elementos decorativos flutuantes */}
      <div className="absolute left-4 top-4 animate-pulse">
        <div className="h-8 w-8 rounded-full bg-red-900/20 blur-sm" />
      </div>
      <div className="absolute right-8 top-8 animate-pulse" style={{ animationDelay: "0.5s" }}>
        <div className="h-6 w-6 rounded-full bg-red-800/20 blur-sm" />
      </div>
      <div className="absolute bottom-4 left-1/4 animate-pulse" style={{ animationDelay: "1s" }}>
        <div className="h-10 w-10 rounded-full bg-neutral-800/20 blur-md" />
      </div>

      {/* Audio element - sempre presente para continuar tocando */}
      <audio ref={audioRef} src={AUDIO_URL} />

      {/* Container com transicao suave */}
      <div className="relative z-10 p-6 md:p-8">
        {/* Titulo da secao */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Music className="h-5 w-5 text-red-500" />
            <h2 className="font-[var(--font-pixel)] text-xs text-red-400 md:text-sm">
              {currentView === "player" ? "REPI BARDEI TU IU" : "MENSAGEM ESPECIAL"}
            </h2>
            <Music className="h-5 w-5 text-red-500" />
          </div>
        </div>

        {/* Conteudo com transicao */}
        <div className="relative">
          {/* View do Player */}
          <div 
            className={`transition-all duration-500 ease-in-out ${
              currentView === "player" 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 -translate-x-full absolute inset-0 pointer-events-none"
            }`}
          >
            {/* Card do player com decoracoes nas laterais */}
            <div className="mx-auto max-w-md flex items-center gap-4">
              {/* Decoracao esquerda */}
              <div className="flex-shrink-0">
                <PartyDecorations side="left" />
              </div>

              {/* Player central */}
              <div className="flex-1 rounded-2xl border border-neutral-800 bg-black/60 p-6 backdrop-blur-md">
                {/* Barra de progresso */}
                <div className="mb-4">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-neutral-800 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                  />
                  <div className="mt-2 flex justify-between font-[var(--font-pixel)] text-[8px] text-neutral-600">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Controles de reproducao */}
                <div className="mb-6 flex items-center justify-center gap-4">
                  <button
                    onClick={() => skip(-10)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-all hover:bg-neutral-700 hover:text-neutral-200"
                    aria-label="Voltar 10 segundos"
                  >
                    <SkipBack className="h-5 w-5" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-700 to-red-900 text-white shadow-lg shadow-red-900/30 transition-all hover:scale-105 hover:shadow-red-900/50"
                    aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="ml-1 h-6 w-6" />
                    )}
                  </button>

                  <button
                    onClick={() => skip(10)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition-all hover:bg-neutral-700 hover:text-neutral-200"
                    aria-label="Avancar 10 segundos"
                  >
                    <SkipForward className="h-5 w-5" />
                  </button>
                </div>

                {/* Controle de volume */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={toggleMute}
                    className="text-neutral-600 transition-colors hover:text-neutral-400"
                    aria-label={isMuted ? "Ativar som" : "Silenciar"}
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-neutral-800 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600"
                  />
                </div>
              </div>

              {/* Decoracao direita */}
              <div className="flex-shrink-0">
                <PartyDecorations side="right" />
              </div>
            </div>
          </div>

          {/* View da Mensagem */}
          <div 
            className={`transition-all duration-500 ease-in-out ${
              currentView === "message" 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-full absolute inset-0 pointer-events-none"
            }`}
          >
            <div className="mx-auto max-w-md">
              {/* Card da mensagem */}
              <div className="rounded-2xl border border-neutral-800 bg-black/60 p-6 backdrop-blur-md">
                {/* Cabecalho */}
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                  <span className="font-[var(--font-pixel)] text-[10px] text-red-400">
                    DA SOGRINHA COM AMOR
                  </span>
                  <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                </div>
                
                {/* Imagem da mensagem */}
                <div className="relative rounded-xl overflow-hidden border border-neutral-700 shadow-lg shadow-red-900/20">
                  <Image
                    src={MESSAGE_IMAGE_URL}
                    alt="Mensagem de aniversario da sogrinha"
                    width={400}
                    height={100}
                    className="w-full h-auto"
                  />
                </div>

                {/* Decoracao abaixo da imagem */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="font-[var(--font-pixel)] text-[8px] text-neutral-500">
                    FELIZ ANIVERSARIO EDY!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Botoes de navegacao */}
        <div className="mt-6 flex justify-center items-center gap-4">
          <button
            onClick={() => setCurrentView("player")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              currentView === "player"
                ? "bg-red-800/30 text-red-400 border border-red-700"
                : "bg-neutral-800/50 text-neutral-400 border border-neutral-700 hover:bg-neutral-700/50 hover:text-neutral-300"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="font-[var(--font-pixel)] text-[8px]">AUDIO</span>
          </button>

          {/* Indicadores */}
          <div className="flex gap-2">
            <div className={`w-2 h-2 rounded-full transition-all ${currentView === "player" ? "bg-red-500" : "bg-neutral-600"}`} />
            <div className={`w-2 h-2 rounded-full transition-all ${currentView === "message" ? "bg-red-500" : "bg-neutral-600"}`} />
          </div>

          <button
            onClick={() => setCurrentView("message")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              currentView === "message"
                ? "bg-red-800/30 text-red-400 border border-red-700"
                : "bg-neutral-800/50 text-neutral-400 border border-neutral-700 hover:bg-neutral-700/50 hover:text-neutral-300"
            }`}
          >
            <span className="font-[var(--font-pixel)] text-[8px]">MENSAGEM</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Decoracao inferior com morcegos */}
        <div className="mt-6 flex justify-center gap-6">
          <span className="animate-pulse font-[var(--font-pixel)] text-sm text-red-800" style={{ animationDelay: "0s" }}>^v^</span>
          <span className="animate-pulse font-[var(--font-pixel)] text-lg text-red-700" style={{ animationDelay: "0.3s" }}>~v~</span>
          <span className="animate-pulse font-[var(--font-pixel)] text-sm text-red-800" style={{ animationDelay: "0.6s" }}>^v^</span>
        </div>
      </div>
    </div>
  )
}
