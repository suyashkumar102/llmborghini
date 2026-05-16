import { useState } from 'react'
import ResponseDisplay from './ResponseDisplay'

/* ─── constants ─────────────────────────────────────────────── */
const EMPTY_PROJECT = { project_name: '', project_description: '', tech_stack: '' }
const MIN_PROJECTS = 1
const MAX_PROJECTS = 6

/* ─── helpers ────────────────────────────────────────────────── */
function makeProject() {
  return { ...EMPTY_PROJECT, _id: Math.random().toString(36).slice(2) }
}

function isProjectFilled(p) {
  return p.project_name.trim() && p.project_description.trim() && p.tech_stack.trim()
}

function countFilled(p) {
  return [p.project_name, p.project_description, p.tech_stack].filter((v) => v.trim()).length
}

/* ─── LoadingDots ─────────────────────────────────────────────── */
function LoadingDots() {
  return (
    <span className="flex gap-1 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1 h-1 rounded-full bg-current animate-pulse"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </span>
  )
}

/* ─── ProjectCard ─────────────────────────────────────────────── */
function ProjectCard({ project, index, total, focused, onFocus, onBlur, onChange, onRemove }) {
  const fid = (name) => `proj_${project._id}_${name}`
  const filled = countFilled(project)
  const complete = filled === 3

  return (
    <div className="project-card">
      {/* Card header */}
      <div className="project-card-header">
        <div className="flex items-center gap-3">
          <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-mono text-xs tracking-[0.2em] text-chalk-400 uppercase">
            Project
          </span>
          {complete && (
            <span className="font-mono text-[9px] text-emerald-400 border border-emerald-400/30 px-1.5 py-0.5 tracking-widest">
              READY
            </span>
          )}
          {index === 0 && !complete && (
            <span className="font-mono text-[9px] text-amber-400/50 border border-amber-400/20 px-1.5 py-0.5 tracking-widest">
              PRIMARY
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Progress dots */}
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  dot < filled ? 'bg-amber-400' : 'bg-obsidian-500'
                }`}
              />
            ))}
          </div>

          {total > MIN_PROJECTS && (
            <button
              type="button"
              onClick={() => onRemove(project._id)}
              className="remove-btn"
              title={`Remove project ${index + 1}`}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="project-card-body">
        {/* Project Name */}
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor={fid('name')} className="field-label">
              Project Name
            </label>
          </div>
          <input
            id={fid('name')}
            type="text"
            value={project.project_name}
            onChange={(e) => onChange(project._id, 'project_name', e.target.value)}
            onFocus={() => onFocus(fid('name'))}
            onBlur={onBlur}
            placeholder="e.g. Distributed Cache System"
            className="field-input h-11"
            autoComplete="off"
          />
          <p className={`field-hint ${focused === fid('name') ? 'active' : ''}`}>
            ↳ The name as it would appear on your resume
          </p>
        </div>

        {/* Description */}
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor={fid('desc')} className="field-label">
              Description
            </label>
            {project.project_description.length > 0 && (
              <span className="font-mono text-[10px] text-chalk-600/50">
                {project.project_description.length} chars
              </span>
            )}
          </div>
          <textarea
            id={fid('desc')}
            rows={3}
            value={project.project_description}
            onChange={(e) => onChange(project._id, 'project_description', e.target.value)}
            onFocus={() => onFocus(fid('desc'))}
            onBlur={onBlur}
            placeholder="Describe what the project does, its goals, and your role..."
            className="field-input resize-none"
          />
          <p className={`field-hint ${focused === fid('desc') ? 'active' : ''}`}>
            ↳ Mention outcomes, scale, or impact if possible
          </p>
        </div>

        {/* Tech Stack */}
        <div>
          <label htmlFor={fid('stack')} className="field-label">
            Tech Stack
          </label>
          <input
            id={fid('stack')}
            type="text"
            value={project.tech_stack}
            onChange={(e) => onChange(project._id, 'tech_stack', e.target.value)}
            onFocus={() => onFocus(fid('stack'))}
            onBlur={onBlur}
            placeholder="e.g. React, Node.js, PostgreSQL, Redis, Docker..."
            className="field-input h-11"
            autoComplete="off"
          />
          <p className={`field-hint ${focused === fid('stack') ? 'active' : ''}`}>
            ↳ Comma-separated technologies, frameworks, and tools
          </p>
        </div>
      </div>
    </div>
  )
}

/* ─── ResumeForm ─────────────────────────────────────────────── */
export default function ResumeForm() {
  const [projects, setProjects] = useState([makeProject(), makeProject(), makeProject()])
  const [workExp, setWorkExp] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [focused, setFocused] = useState(null)

  const handleProjectChange = (id, field, value) =>
    setProjects((prev) => prev.map((p) => (p._id === id ? { ...p, [field]: value } : p)))

  const addProject = () => {
    if (projects.length < MAX_PROJECTS) setProjects((prev) => [...prev, makeProject()])
  }

  const removeProject = (id) => {
    if (projects.length > MIN_PROJECTS) setProjects((prev) => prev.filter((p) => p._id !== id))
  }

  const handleReset = () => {
    setProjects([makeProject(), makeProject(), makeProject()])
    setWorkExp('')
    setResponse(null)
    setError(null)
    setFocused(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResponse(null)

    // Strip internal _id before sending
    const payload = {
      projects: projects.map(({ _id, ...rest }) => rest),
      work_experience: workExp,
    }

    try {
      const res = await fetch('http://localhost:8000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`Server responded with ${res.status}: ${res.statusText}`)
      setResponse(await res.json())
    } catch (err) {
      setError(err.message || 'Failed to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  const incompleteCount = projects.filter((p) => !isProjectFilled(p)).length
  const allProjectsDone = incompleteCount === 0
  const canSubmit = allProjectsDone && workExp.trim().length > 0

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-16 animate-fade-in">

      {/* ── Page Header ────────────────────────────────────────── */}
      <div className="mb-12 opacity-0 animate-slide-up" style={{ animationFillMode: 'forwards' }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/40" />
          <span className="font-mono text-xs tracking-[0.3em] text-amber-400/70 uppercase">
            Intelligence System v1.0
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/40" />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-chalk-100 leading-[1.1] mb-4">
          Resume{' '}
          <span className="text-gradient italic">Intelligence</span>
          <br />
          Extraction
        </h1>
        <p className="font-body text-chalk-400 text-sm leading-relaxed max-w-md">
          Submit your projects and experience details. The AI engine will parse, structure, and
          generate optimized resume content aligned with industry standards.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ── Projects header row ─────────────────────────────── */}
        <div
          className="opacity-0 animate-slide-up"
          style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 bg-amber-400 shrink-0" />
              <span className="font-mono text-xs tracking-[0.22em] text-amber-400 uppercase">
                Projects
              </span>
              <span className="font-mono text-[10px] text-chalk-600 border border-obsidian-500 px-2 py-0.5 leading-none">
                {projects.length}&thinsp;/&thinsp;{MAX_PROJECTS}
              </span>
            </div>

            {projects.length < MAX_PROJECTS && (
              <button type="button" onClick={addProject} className="add-project-btn">
                <span className="text-sm leading-none">＋</span>
                <span>Add Project</span>
              </button>
            )}
          </div>
          <div className="h-px bg-obsidian-700" />
        </div>

        {/* ── Project Cards ───────────────────────────────────── */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={project._id}
              project={project}
              index={i}
              total={projects.length}
              focused={focused}
              onFocus={setFocused}
              onBlur={() => setFocused(null)}
              onChange={handleProjectChange}
              onRemove={removeProject}
            />
          ))}
        </div>

        {/* ── Add project dashed button ───────────────────────── */}
        {projects.length < MAX_PROJECTS && (
          <button type="button" onClick={addProject} className="add-project-dashed">
            <span className="text-amber-400/60 text-base leading-none">＋</span>
            <span>Add another project</span>
            <span className="font-mono text-[10px] text-chalk-600/50 ml-auto">
              {MAX_PROJECTS - projects.length} slot{MAX_PROJECTS - projects.length !== 1 ? 's' : ''} left
            </span>
          </button>
        )}

        {/* ── Experience section divider ──────────────────────── */}
        <div className="flex items-center gap-4 pt-3">
          <div className="h-px flex-1 bg-obsidian-700" />
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-chalk-600/40 shrink-0" />
            <span className="font-mono text-[10px] text-chalk-600 tracking-[0.22em] uppercase">
              Experience
            </span>
          </div>
          <div className="h-px flex-1 bg-obsidian-700" />
        </div>

        {/* ── Work Experience field ───────────────────────────── */}
        <div
          className="opacity-0 animate-slide-up"
          style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}
        >
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="work_experience" className="field-label">
              Internship / Work Experience
            </label>
            <span className="font-mono text-[10px] text-obsidian-500/60">required</span>
          </div>
          <textarea
            id="work_experience"
            rows={4}
            value={workExp}
            onChange={(e) => setWorkExp(e.target.value)}
            onFocus={() => setFocused('work_exp')}
            onBlur={() => setFocused(null)}
            placeholder="Company name, role, duration, and key responsibilities..."
            className="field-input resize-none"
          />
          <p className={`field-hint ${focused === 'work_exp' ? 'active' : ''}`}>
            ↳ Include company, title, and 2–3 key contributions or achievements
          </p>
        </div>

        {/* ── Final divider ───────────────────────────────────── */}
        <div className="flex items-center gap-4 pt-2">
          <div className="h-px flex-1 bg-obsidian-500" />
          <span className="font-mono text-[10px] text-chalk-600 tracking-widest uppercase">
            ready to extract
          </span>
          <div className="h-px flex-1 bg-obsidian-500" />
        </div>

        {/* ── Submit row ──────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleReset}
            className="font-mono text-xs text-chalk-600 hover:text-chalk-400 tracking-widest uppercase transition-colors duration-200 underline underline-offset-4"
          >
            Clear All
          </button>

          <button type="submit" disabled={loading || !canSubmit} className="submit-btn">
            {loading ? (
              <span className="flex items-center gap-3">
                <LoadingDots />
                <span>Extracting...</span>
              </span>
            ) : (
              <span>Run Extraction →</span>
            )}
          </button>
        </div>

        {/* ── Inline validation nudge ─────────────────────────── */}
        {!canSubmit && (
          <p className="font-mono text-[10px] text-chalk-600/70 text-right tracking-wide">
            {incompleteCount > 0
              ? `${incompleteCount} project${incompleteCount > 1 ? 's' : ''} still incomplete`
              : 'Add work experience to continue'}
          </p>
        )}
      </form>

      {/* ── Error state ─────────────────────────────────────────── */}
      {error && (
        <div className="mt-10 border border-red-900/60 bg-red-950/20 p-4 animate-slide-up">
          <div className="flex items-start gap-3">
            <span className="font-mono text-xs text-red-400 mt-0.5 shrink-0">ERR</span>
            <div>
              <p className="font-mono text-xs text-red-400 tracking-wide uppercase mb-1">
                Connection Failed
              </p>
              <p className="font-mono text-xs text-red-300/70 leading-relaxed">{error}</p>
              <p className="font-mono text-xs text-red-400/50 mt-2">
                Make sure your backend is running at{' '}
                <code className="text-red-300/60">localhost:8000</code>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Response ────────────────────────────────────────────── */}
      {response && <ResponseDisplay data={response} />}
    </div>
  )
}
