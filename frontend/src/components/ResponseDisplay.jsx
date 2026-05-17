import React from 'react'

function SectionTitle({ children }) {
  return (
    <h2 className="text-lg font-semibold text-white mb-3 border-b border-white/10 pb-2">
      {children}
    </h2>
  )
}

export default function ResponseDisplay({ data }) {
  if (!data) {
    return (
      <div className="h-full flex items-center justify-center text-center p-10 min-h-[650px]">
        <div>
          <h2 className="text-5xl font-bold text-white mb-5 leading-tight">
            AI Generated Resume Intelligence
          </h2>

          <p className="text-gray-400 max-w-md leading-7">
            Your ATS optimized career objective, technical skills,
            and structured resume intelligence will appear here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[650px] p-8 overflow-y-auto">
      <div className="space-y-10">

        {/* Career Objective */}
        <div>
          <SectionTitle>Career Objective</SectionTitle>

          <p className="text-gray-300 leading-8">
            {data.career_objective || 'No career objective generated'}
          </p>
        </div>

        {/* Technical Skills */}
        <div>
          <SectionTitle>Technical Skills</SectionTitle>

          {Array.isArray(data.technical_skills) ? (
            <ul className="list-disc list-inside text-gray-300 space-y-2 leading-7">
              {data.technical_skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">
              No technical skills generated
            </p>
          )}
        </div>

        {/* Projects */}
        <div>
          <SectionTitle>Projects</SectionTitle>

          <div className="space-y-5">
            {Array.isArray(data.projects) ? (
              data.projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5"
                >

                  {typeof project === 'object' ? (
                    <div className="space-y-3 text-gray-300 leading-7">

                      <p>
                        <span className="font-semibold text-white">
                          Project Name:
                        </span>{' '}
                        {project.project_name}
                      </p>

                      <p>
                        <span className="font-semibold text-white">
                          Optimized Summary:
                        </span>{' '}
                        {project.optimized_summary}
                      </p>

                      <p>
                        <span className="font-semibold text-white">
                          Technologies:
                        </span>{' '}
                        {Array.isArray(project.technologies)
                          ? project.technologies.join(', ')
                          : project.technologies}
                      </p>

                      <p>
                        <span className="font-semibold text-white">
                          Key Features:
                        </span>{' '}
                        {Array.isArray(project.key_features)
                          ? project.key_features.join(', ')
                          : project.key_features}
                      </p>

                    </div>
                  ) : (
                    <p className="text-gray-300 leading-7">
                      {project}
                    </p>
                  )}

                </div>
              ))
            ) : (
              <p className="text-gray-400">
                No projects generated
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}