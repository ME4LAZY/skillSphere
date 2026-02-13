import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import {
  fetchSkills,
  selectAllSkills,
  selectSkillsError,
  selectSkillsStatus,
} from '../features/skills/skillsSlice'
import { setActiveConversation } from '../features/chat/chatSlice'
import { SkillCard } from '../components/SkillCard'
import { getHRProfiles } from '../api/client'

export function Skills() {
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const skills = useSelector(selectAllSkills)
  const status = useSelector(selectSkillsStatus)
  const error = useSelector(selectSkillsError)
  const [query, setQuery] = useState('')
  const [hrProfiles, setHrProfiles] = useState([])

  const focus = (searchParams.get('focus') || '').trim()
  const showHrProfiles = focus.toLowerCase() === 'hrs'

  useEffect(() => {
    if (!showHrProfiles && status === 'idle') {
      dispatch(fetchSkills())
    }
  }, [dispatch, status, showHrProfiles])

  useEffect(() => {
    if (showHrProfiles) {
      getHRProfiles()
        .then((res) => setHrProfiles(res.data || []))
        .catch(() => setHrProfiles([]))
    }
  }, [showHrProfiles])

  const visibleSkills = useMemo(() => {
    if (showHrProfiles) return []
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
  }, [skills, focus, query, showHrProfiles])

  const visibleHrProfiles = useMemo(() => {
    if (!showHrProfiles) return []
    const q = query.trim().toLowerCase()
    return hrProfiles.filter((hr) => {
      const hay = [
        hr.name,
        hr.company,
        hr.role,
        hr.bio,
        ...(hr.skills || []),
      ]
        .join(' ')
        .toLowerCase()
      return !q || hay.includes(q)
    })
  }, [showHrProfiles, query, hrProfiles])

  const openChat = (hr) => {
    dispatch(
      setActiveConversation({
        userId: hr.id || hr._id,
        userName: hr.name,
        userPhoto: hr.photoUrl,
      })
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {showHrProfiles ? 'HR Profiles' : 'Skills catalog'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {showHrProfiles
              ? 'Connect with HR professionals for technical roles'
              : 'Browse skills fetched from a demo API'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              showHrProfiles
                ? 'Search HR by name, company, skills…'
                : 'Search skills (name, tags, description)…'
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400 sm:w-80"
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
        {showHrProfiles ? (
          visibleHrProfiles.length === 0 ? (
            <p className="text-sm text-slate-600">No HR profiles found.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleHrProfiles.map((hr) => (
                <article
                  key={hr.id}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      {hr.photoUrl ? (
                        <img
                          src={hr.photoUrl}
                          alt={hr.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-2xl text-slate-400">
                          👤
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-semibold text-slate-900">
                        {hr.name}
                      </h3>
                      <p className="text-xs font-medium text-primary-600">
                        {hr.role} · {hr.company}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                        {hr.bio}
                      </p>
                    </div>
                  </div>
                  {hr.skills?.length ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {hr.skills.map((s) => (
                        <span
                          key={s}
                          className="inline-flex rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-medium text-primary-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => openChat(hr)}
                    className="mt-3 w-full rounded-lg bg-primary-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
                  >
                    Chat with {hr.name.split(' ')[0]}
                  </button>
                </article>
              ))}
            </div>
          )
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  )
}
