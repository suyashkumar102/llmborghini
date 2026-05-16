import ResumeForm from './components/ResumeForm'

function GridBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Vertical lines */}
      {[15, 35, 65, 85].map((left, i) => (
        <div
          key={`v-${i}`}
          className="grid-line absolute top-0 bottom-0 w-px"
          style={{ left: `${left}%`, opacity: 0.4 + i * 0.05 }}
        />
      ))}
      {/* Horizontal lines */}
      {[20, 50, 80].map((top, i) => (
        <div
          key={`h-${i}`}
          className="grid-line absolute left-0 right-0 h-px"
          style={{ top: `${top}%` }}
        />
      ))}

      {/* Radial glow — top center */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 70%)',
        }}
      />
      {/* Radial glow — bottom right */}
      <div
        className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251,191,36,0.03) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-obsidian-700 bg-obsidian-950/80 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
          <span className="font-mono text-xs tracking-[0.2em] text-chalk-400 uppercase">
            ResIntel
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-mono text-[10px] text-chalk-600 tracking-widest uppercase hidden sm:block">
            AI-Powered Extraction
          </span>
          <span className="font-mono text-[10px] text-amber-400/60 border border-amber-400/20 px-2 py-0.5">
            BETA
          </span>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-obsidian-800 mt-24 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[10px] text-chalk-600 tracking-widest uppercase">
          Resume Intelligence System
        </span>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] text-obsidian-500">
            POST → localhost:8000/generate
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian-950 text-chalk-100 noise-bg">
      <GridBackground />
      <Header />

      <main className="relative z-10 pt-20">
        <div className="max-w-5xl mx-auto">
          <ResumeForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
