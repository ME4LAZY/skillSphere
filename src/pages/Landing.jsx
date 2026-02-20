import { useState } from 'react'
import { AuthModal } from '../components/AuthModal'

export function Landing() {
  const [showAuth, setShowAuth] = useState(false)

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-[url('./new69.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-white/40">
        <div className="flex w-full items-center justify-center min-h-screen">
          <div className="text-center max-w-2xl">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary-500 text-3xl font-bold text-white shadow-lg">
                SS
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              SkillSphere
            </h1>
            <p className="mt-4 text-lg text-slate-950 font-bold">
              Showcase your skills. Connect with HRs and managers. Land your dream job.
            </p>
            <p className="mt-2 text-sm text-slate-900 font-bold">
              Technical · Creative · HR connections
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => setShowAuth(true)}
                className="rounded-xl bg-primary-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-primary-700"
              >
                Login / Sign up
              </button>
            </div>
          </div>
        </div>
        {showAuth && (
          <AuthModal onClose={() => setShowAuth(false)} onSuccess={() => setShowAuth(false)} />
        )}
    </div>  
  </div>
  )
}
