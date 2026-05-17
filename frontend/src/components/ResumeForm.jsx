import { useState } from 'react'
import ResponseDisplay from './ResponseDisplay'

const EMPTY_PROJECT = {
  project_name: '',
  project_description: '',
  tech_stack: '',
}

const MIN_PROJECTS = 1
const MAX_PROJECTS = 6

function makeProject() {
  return {
    ...EMPTY_PROJECT,
    _id: Math.random().toString(36).slice(2),
  }
}

function isProjectFilled(p) {
  return (
    p.project_name.trim() &&
    p.project_description.trim() &&
    p.tech_stack.trim()
  )
}

function countFilled(p) {
  return [
    p.project_name,
    p.project_description,
    p.tech_stack,
  ].filter((v) => v.trim()).length
}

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

function ProjectCard({
  project,
  index,
  total,
  focused,
  onFocus,
  onBlur,
  onChange,
  onRemove,
}) {
  const fid = (name) => `proj_${project._id}_${name}`

  const filled = countFilled(project)
  const complete = filled === 3

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-white">
            Project {index + 1}
          </h2>

          {index === 0 && (
            <span className="text-[10px] px-2 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 uppercase">
              Primary
            </span>
          )}

          {complete && (
            <span className="text-[10px] px-2 py-1 rounded-full bg-green-500/10 border border-green-400/20 text-green-300 uppercase">
              Ready
            </span>
          )}
        </div>

        {total > MIN_PROJECTS && (
          <button
            type="button"
            onClick={() => onRemove(project._id)}
            className="text-red-400 hover:text-red-300 transition"
          >
            ✕
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm text-gray-300 mb-2">
            Project Name
          </label>

          <input
            type="text"
            value={project.project_name}
            onChange={(e) =>
              onChange(project._id, 'project_name', e.target.value)
            }
            onFocus={() => onFocus(fid('name'))}
            onBlur={onBlur}
            placeholder="AI Resume Analyzer"
            className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-400"
          />

          <p className="text-xs text-gray-500 mt-2">
            The name as it would appear on your resume
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm text-gray-300 mb-2">
            Description
          </label>

          <textarea
            rows={4}
            value={project.project_description}
            onChange={(e) =>
              onChange(project._id, 'project_description', e.target.value)
            }
            onFocus={() => onFocus(fid('desc'))}
            onBlur={onBlur}
            placeholder="Describe your project..."
            className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-400 resize-none"
          />

          <p className="text-xs text-gray-500 mt-2">
            Mention outcomes, scale, and impact if possible
          </p>
        </div>

        {/* Tech Stack */}
        <div>
          <label className="block text-sm text-gray-300 mb-2">
            Tech Stack
          </label>

          <input
            type="text"
            value={project.tech_stack}
            onChange={(e) =>
              onChange(project._id, 'tech_stack', e.target.value)
            }
            onFocus={() => onFocus(fid('stack'))}
            onBlur={onBlur}
            placeholder="React, FastAPI, Groq API..."
            className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-400"
          />

          <p className="text-xs text-gray-500 mt-2">
            Comma-separated technologies and tools
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ResumeForm() {
  const [projects, setProjects] = useState([
    makeProject(),
  ])

  const [workExp, setWorkExp] = useState('')
  const [response, setResponse] = useState(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [focused, setFocused] = useState(null)

  const handleProjectChange = (id, field, value) =>
    setProjects((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, [field]: value } : p
      )
    )

  const addProject = () => {
    if (projects.length < MAX_PROJECTS) {
      setProjects((prev) => [...prev, makeProject()])
    }
  }

  const removeProject = (id) => {
    if (projects.length > MIN_PROJECTS) {
      setProjects((prev) =>
        prev.filter((p) => p._id !== id)
      )
    }
  }

  const handleReset = () => {
    setProjects([makeProject()])
    setWorkExp('')
    setResponse(null)
    setError(null)
  }

  const handleSubmit = async (e) => {
  e.preventDefault()

  setLoading(true)
  setError(null)

  const payload = {
    projects: projects.map(({ _id, ...rest }) => rest),
    work_experience: workExp,
  }

  try {
    const res = await fetch('http://localhost:8000/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      throw new Error(`Server responded with ${res.status}`)
    }

    const data = await res.json()

    console.log("BACKEND RESPONSE:", data)

    // Handles both:
    // { data: {...} }
    // and direct {...}
    setResponse(data.data || data)

  } catch (err) {
    console.error(err)
    setError(err.message)
  } finally {
    setLoading(false)
  }
}

  const incompleteCount = projects.filter(
    (p) => !isProjectFilled(p)
  ).length

  const allProjectsDone = incompleteCount === 0

  const canSubmit =
    allProjectsDone &&
    workExp.trim().length > 0

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* LEFT PANEL */}
      <div className="bg-[#081120]/80 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">
            Resume Intelligence Workspace
          </h1>

          <p className="text-gray-400 leading-7">
            Enter your projects and work experience.
            The AI engine will generate ATS-optimized
            resume intelligence.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Projects */}
          <div className="space-y-6">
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

          {/* Add Button */}
          {projects.length < MAX_PROJECTS && (
            <button
              type="button"
              onClick={addProject}
              className="px-5 py-2 rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 transition"
            >
              + Add Project
            </button>
          )}

          {/* Work Experience */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Work Experience
            </h2>

            <label className="block text-sm text-gray-300 mb-2">
              Internship / Work Experience
            </label>

            <textarea
              rows={5}
              value={workExp}
              onChange={(e) => setWorkExp(e.target.value)}
              placeholder="Describe your work experience..."
              className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-400 resize-none"
            />

            <p className="text-xs text-gray-500 mt-2">
              Include company, role, achievements,
              and responsibilities
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition"
            >
              Clear All
            </button>

            <button
              type="submit"
              disabled={loading || !canSubmit}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <LoadingDots />
                  Extracting...
                </span>
              ) : (
                'Run Extraction'
              )}
            </button>
          </div>

          {!canSubmit && (
            <p className="text-xs text-gray-500 text-center">
              Complete all project fields and work
              experience to continue
            </p>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-400/20 rounded-2xl p-4 text-red-300">
              {error}
            </div>
          )}
        </form>
      </div>

      {/* RIGHT PANEL */}
      <div className="sticky top-24">
        <div className="bg-[#081120]/80 border border-white/10 rounded-3xl p-8 min-h-[750px] backdrop-blur-sm">
          <ResponseDisplay data={response} />
        </div>
      </div>
    </div>
  )
}