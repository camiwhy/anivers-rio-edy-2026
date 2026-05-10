import Tamagotchi from "@/components/tamagotchi"
import AudioPlayer from "@/components/audio-player"
import FallingDecorations from "@/components/falling-decorations"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Enfeites caindo nas laterais */}
      <FallingDecorations />

      {/* Padrao de fundo decorativo gotico */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(139,0,0,0.15)_0%,transparent_40%),radial-gradient(circle_at_80%_20%,rgba(139,0,0,0.1)_0%,transparent_40%)]" />
      
      {/* Elementos decorativos flutuantes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 h-20 w-20 rounded-full bg-[#8b0000]/10 blur-2xl animate-pulse" />
        <div className="absolute top-40 right-20 h-32 w-32 rounded-full bg-[#8b0000]/10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-40 left-1/4 h-24 w-24 rounded-full bg-neutral-800/20 blur-2xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="pt-10 pb-6 text-center">
          <h1 className="font-[var(--font-pixel)] text-3xl md:text-5xl text-[#8b0000] drop-shadow-[0_0_20px_rgba(139,0,0,0.5)] tracking-wider font-bold">
            QUEM É ESSE POKEMON?
          </h1>
          <p className="mt-4 font-[var(--font-pixel)] text-sm md:text-base text-neutral-400">
            Clique nos botoes para evoluir o morcego
          </p>
        </header>

        {/* Secao do Tamagotchi */}
        <section className="px-4 py-8">
          <Tamagotchi />
        </section>

        {/* Instrucoes */}
        <section className="mx-auto max-w-md px-4 py-6">
          <div className="rounded-2xl border border-[#8b0000]/30 bg-neutral-950/80 p-6 backdrop-blur-sm">
            <h2 className="mb-4 font-[var(--font-pixel)] text-base md:text-lg text-[#8b0000] text-center">
              COMO EVOLUIR
            </h2>
            <ul className="space-y-3 text-center font-[var(--font-pixel)] text-xs md:text-sm text-neutral-400">
              <li>Clique 3x em cada botao para evoluir</li>
              <li>LOL + MANHWA + HUMOR NEGRO = ???</li>
              <li>Complete tudo para desbloquear o final</li>
            </ul>
          </div>
        </section>

        {/* Secao do Player de Audio */}
        <section className="mt-8 pb-6">
          <AudioPlayer />
        </section>

        {/* Secao do GIF - Decorada com coracoes */}
        <section className="pb-12 px-4">
          <div className="mx-auto max-w-md">
            {/* Container decorado */}
            <div className="relative rounded-3xl border-4 border-red-700/70 bg-gradient-to-b from-red-950/40 via-neutral-950/80 to-red-950/40 p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(139,0,0,0.3)]">
              
              {/* Coracoes decorativos nos cantos */}
              <div className="absolute -top-3 -left-3 text-2xl animate-pulse">
                <span className="text-red-600 drop-shadow-[0_0_8px_rgba(139,0,0,0.8)]">&#10084;</span>
              </div>
              <div className="absolute -top-3 -right-3 text-2xl animate-pulse" style={{ animationDelay: "0.5s" }}>
                <span className="text-red-600 drop-shadow-[0_0_8px_rgba(139,0,0,0.8)]">&#10084;</span>
              </div>
              <div className="absolute -bottom-3 -left-3 text-2xl animate-pulse" style={{ animationDelay: "1s" }}>
                <span className="text-red-600 drop-shadow-[0_0_8px_rgba(139,0,0,0.8)]">&#10084;</span>
              </div>
              <div className="absolute -bottom-3 -right-3 text-2xl animate-pulse" style={{ animationDelay: "1.5s" }}>
                <span className="text-red-600 drop-shadow-[0_0_8px_rgba(139,0,0,0.8)]">&#10084;</span>
              </div>

              {/* Coracoes extras flutuantes */}
              <div className="absolute top-1/2 -left-6 text-lg animate-bounce" style={{ animationDuration: "2s" }}>
                <span className="text-red-500/70">&#10084;</span>
              </div>
              <div className="absolute top-1/2 -right-6 text-lg animate-bounce" style={{ animationDuration: "2s", animationDelay: "1s" }}>
                <span className="text-red-500/70">&#10084;</span>
              </div>

              {/* Imagem do GIF */}
              <div className="flex items-center justify-center rounded-2xl bg-black/50 p-4">
                <img 
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-05-06%20at%2022.48.54-BD1QojM0x70dHvxv52f5q1PZXsgFaT.gif"
                  alt="Morcego e gatinha se beijando"
                  className="max-w-full h-auto rounded-xl"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>

              {/* Frase romantica */}
              <div className="mt-5 text-center">
                <p className="font-[var(--font-pixel)] text-sm md:text-base text-red-400 leading-relaxed drop-shadow-[0_0_10px_rgba(139,0,0,0.5)]">
                  Eu e voce para todo o sempre,
                </p>
                <p className="font-[var(--font-pixel)] text-base md:text-lg text-red-500 mt-1 drop-shadow-[0_0_15px_rgba(139,0,0,0.6)]">
                  meu vampirinho
                </p>
                <div className="mt-3 flex justify-center gap-2">
                  <span className="text-red-600 animate-pulse">&#10084;</span>
                  <span className="text-red-500 animate-pulse" style={{ animationDelay: "0.3s" }}>&#10084;</span>
                  <span className="text-red-600 animate-pulse" style={{ animationDelay: "0.6s" }}>&#10084;</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Assinatura final */}
        <section className="pb-16 px-4">
          <div className="text-center">
            <p className="font-[var(--font-pixel)] text-sm md:text-base text-red-400 leading-relaxed drop-shadow-[0_0_10px_rgba(139,0,0,0.5)]">
              Com todo o amor e carinho que tenho por voce
            </p>
            <p className="font-[var(--font-pixel)] text-base md:text-lg text-red-500 mt-2 drop-shadow-[0_0_10px_rgba(139,0,0,0.4)]">
              -Camille
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
