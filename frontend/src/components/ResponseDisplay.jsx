import { useState } from 'react'

function getValueType(value) {
  if (Array.isArray(value)) return 'array'
  if (value === null) return 'null'
  return typeof value
}

function ArrayValue({ items }) {
  return (
    <ul className="space-y-2 mt-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 group">
          <span className="font-mono text-xs text-amber-400/50 mt-0.5 shrink-0 group-hover:text-amber-400 transition-colors">
            {String(i + 1).padStart(2, '0')}.
          </span>
          <span className="font-mono text-xs text-chalk-200 leading-relaxed">
            {typeof item === 'object' ? JSON.stringify(item, null, 2) : String(item)}
          </span>
        </li>
      ))}
    </ul>
  )
}

function NestedObject({ obj, depth = 0 }) {
  return (
    <div className={`space-y-4 ${depth > 0 ? 'pl-4 border-l border-obsidian-500 mt-2' : ''}`}>
      {Object.entries(obj).map(([key, value]) => {
        const type = getValueType(value)
        return (
          <div key={key}>
            <span className="response-key block mb-1 capitalize">
              {key.replace(/_/g, ' ')}
            </span>
            {type === 'array' ? (
              <ArrayValue items={value} />
            ) : type === 'object' ? (
              <NestedObject obj={value} depth={depth + 1} />
            ) : (
              <p className="response-value">{String(value)}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function ResponseDisplay({ data }) {
  const [view, setView] = useState('parsed') // 'parsed' | 'raw'
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isObject = typeof data === 'object' && data !== null && !Array.isArray(data)
  const sections = isObject ? Object.entries(data) : null

  return (
    <div className="mt-12 animate-slide-up">
      {/* Response Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-xs tracking-[0.2em] text-amber-400 uppercase">
            Extraction Complete
          </span>
        </div>
        <div className="flex items-center gap-1">
          {['parsed', 'raw'].map((mode) => (
            <button
              key={mode}
              onClick={() => setView(mode)}
              className={`font-mono text-xs px-3 py-1.5 uppercase tracking-wider transition-all duration-200 ${
                view === mode
                  ? 'bg-amber-400 text-obsidian-950'
                  : 'text-chalk-600 hover:text-chalk-400 border border-obsidian-500'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-amber-400/30 mb-0" />

      {/* Content Area */}
      <div className="border border-obsidian-500 border-t-0 bg-obsidian-900 relative overflow-hidden">
        {/* Scan line effect */}
        <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-amber-400/3 to-transparent pointer-events-none animate-scan" />

        {view === 'parsed' ? (
          <div className="p-6 space-y-6">
            {isObject && sections ? (
              sections.map(([key, value]) => {
                const type = getValueType(value)
                return (
                  <div key={key} className="group">
                    {/* Section label */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-1 h-4 bg-amber-400" />
                      <span className="font-mono text-xs tracking-[0.2em] text-amber-400 uppercase">
                        {key.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="pl-3">
                      {type === 'array' ? (
                        <ArrayValue items={value} />
                      ) : type === 'object' ? (
                        <NestedObject obj={value} />
                      ) : (
                        <p className="response-value leading-relaxed">{String(value)}</p>
                      )}
                    </div>

                    {/* Separator */}
                    <div className="mt-6 h-px bg-obsidian-700" />
                  </div>
                )
              })
            ) : (
              <p className="response-value">{JSON.stringify(data, null, 2)}</p>
            )}
          </div>
        ) : (
          <div className="relative">
            <pre className="p-6 font-mono text-xs text-chalk-400 leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}

        {/* Footer bar */}
        <div className="border-t border-obsidian-700 px-6 py-3 flex items-center justify-between">
          <span className="font-mono text-xs text-chalk-600">
            {Array.isArray(data)
              ? `${data.length} items`
              : isObject
              ? `${Object.keys(data).length} fields extracted`
              : '—'}
          </span>
          <button
            onClick={handleCopy}
            className="font-mono text-xs text-chalk-600 hover:text-amber-400 transition-colors duration-200 tracking-widest uppercase flex items-center gap-2"
          >
            {copied ? (
              <>
                <span className="text-amber-400">✓</span>
                <span className="text-amber-400">Copied</span>
              </>
            ) : (
              <>
                <span>⎘</span>
                <span>Copy JSON</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom timestamp */}
      <div className="mt-3 flex items-center gap-2 justify-end">
        <span className="font-mono text-[10px] text-chalk-600/50 tracking-wider">
          Extracted at {new Date().toLocaleTimeString()}
        </span>
      </div>
    </div>
  )
}
