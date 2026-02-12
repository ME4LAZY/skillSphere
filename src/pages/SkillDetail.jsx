import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  fetchSkills,
  selectAllSkills,
  selectSelectedSkill,
  selectSkill,
  selectSkillsStatus,
} from '../features/skills/skillsSlice'

export function SkillDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const skills = useSelector(selectAllSkills)
  const status = useSelector(selectSkillsStatus)
  const selectedSkill = useSelector(selectSelectedSkill)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSkills())
    }
  }, [dispatch, status])

  useEffect(() => {
    if (!id) return
    dispatch(selectSkill(Number(id)))
  }, [dispatch, id])

  const skill =
    selectedSkill ||
    skills.find((s) => s.id === Number(id)) ||
    (status === 'succeeded' ? null : undefined)

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Loading skill…</p>
      </div>
    )
  }

  if (!skill) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Skill not found.</p>
        <button
          type="button"
          onClick={() => navigate('/skills')}
          className="mt-4 inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Back to skills
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-800"
      >
        ← Back
      </button>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm">
        {skill.imageUrl && (
          <div className="h-56 w-full overflow-hidden bg-slate-100">
            <img
              src={skill.imageUrl}
              alt={skill.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary-600">
              {skill.category}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {skill.name}
            </h1>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800">
              Level: {skill.level}
            </span>
          </div>
        </div>

        {skill.description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {skill.description}
          </p>
        )}

        {skill.tags?.length ? (
          <div className="mt-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Focus areas
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-medium text-primary-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 sm:grid-cols-3 sm:text-sm">
          <div>
            <p className="font-semibold text-slate-900">Next step</p>
            <p className="mt-1">
              Define what &quot;advanced&quot; means for this skill and list 3–5
              measurable outcomes.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Practice</p>
            <p className="mt-1">
              Schedule a weekly session to deliberately practice this skill with
              real-world scenarios.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Share</p>
            <p className="mt-1">
              Teach a teammate something new in this area to reinforce your own
              understanding.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

