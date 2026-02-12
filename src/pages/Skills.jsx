import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import {
  fetchSkills,
  selectAllSkills,
  selectSkillsError,
  selectSkillsStatus,
} from '../features/skills/skillsSlice'
import { SkillCard } from '../components/SkillCard'

export function Skills() {
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const skills = useSelector(selectAllSkills)
  const status = useSelector(selectSkillsStatus)
  const error = useSelector(selectSkillsError)
  const [query, setQuery] = useState('')

  const focus = (searchParams.get('focus') || '').trim()

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSkills())
    }
  }, [dispatch, status])

  const visibleSkills = useMemo(() => {
    const q = query.trim().toLowerCase()
    return skills.filter((skill) => {
      const matchesFocus =
        !focus ||
        skill.category?.toLowerCase() === focus.toLowerCase() ||
        (skill.tags || []).some((t) => t.toLowerCase() === focus.toLowerCase())

      const matchesQuery =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        (skill.description || '').toLowerCase().includes(q) ||
        (skill.tags || []).some((t) => t.toLowerCase().includes(q))

      return matchesFocus && matchesQuery
    })
  }, [skills, focus, query])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Skills catalog
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse skills fetched from a demo API and displayed via Redux
            Toolkit & Axios.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills (name, tags, description)…"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-primary-400 sm:w-80"
          />
          {focus ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
              Focus: {focus}
              <button
                type="button"
                onClick={() => {
                  searchParams.delete('focus')
                  setSearchParams(searchParams)
                }}
                className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-primary-700 shadow-sm hover:bg-slate-50"
              >
                Clear
              </button>
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              Tip: open the left menu and pick a field to filter.
            </span>
          )}
        </div>
      </div>

      <div className="mt-6">
        {status === 'loading' && (
          <p className="text-sm text-slate-600">Loading skills…</p>
        )}
        {status === 'failed' && (
          <p className="text-sm text-red-600">
            Error loading skills: {error || 'Unknown error'}
          </p>
        )}
        {status === 'succeeded' && visibleSkills.length === 0 && (
          <p className="text-sm text-slate-600">No skills found.</p>
        )}
        {status === 'succeeded' && visibleSkills.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

