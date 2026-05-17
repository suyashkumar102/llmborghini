import ResumeForm from './components/ResumeForm'

export default function App() {
  return (
    <div className="min-h-screen bg-[#020817] text-white">
      
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full" />
      </div>

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        
        {/* Top Navbar */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-2xl font-bold text-white">
              ResIntel AI
            </h1>

            <p className="text-sm text-gray-400">
              Resume Intelligence Engine
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-sm">
              ATS Optimized
            </span>

            <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-sm">
              Groq Powered
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Build{' '}
            <span className="text-blue-400">
              ATS Optimized
            </span>{' '}
            Resume Intelligence
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-8">
            Transform raw projects and work experience into
            recruiter-friendly career objectives, technical
            skills, and AI-enhanced resume intelligence.
          </p>
        </div>

        {/* Resume Form */}
        <ResumeForm />

      </main>
    </div>
  )
}