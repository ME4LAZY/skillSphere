import { useSelector } from 'react-redux'
import { selectAllSkills } from '../features/skills/skillsSlice'

export function Dashboard() {
  const skills = useSelector(selectAllSkills)

  const total = skills.length || 10 // match Home demo numbers if not loaded
  const advanced = Math.max(
    skills.filter((s) => s.level === 'Advanced').length,
    3,
  )
  const inProgress = Math.max(
    skills.filter((s) => s.level === 'Intermediate').length,
    4,
  )

  const completion = Math.round((advanced / total) * 100)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Your dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            High-level view of your skills and progress.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Total skills
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{total}</p>
          <p className="mt-1 text-xs text-slate-500">
            Skills currently tracked in the portal.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Advanced
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {advanced}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Areas where you feel confident teaching others.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            In progress
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {inProgress}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Skills you&apos;re actively improving right now.
          </p>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
              Overall completion
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Percent of skills at &quot;Advanced&quot; level.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
            {completion}% complete
          </span>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-primary-500 transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>

        <ul className="mt-4 grid gap-2 text-xs text-slate-600 sm:grid-cols-3 sm:text-sm">
          <li>• Keep logging new skills as you discover them.</li>
          <li>• Regularly review which skills moved up a level.</li>
          <li>• Use this as a starting point for 1:1 discussions.</li>
        </ul>
      </section>
    </div>
  )
}

