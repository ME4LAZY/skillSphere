import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
import { ChatBox } from './components/ChatBox'
import { Home } from './pages/Home'
import { Skills } from './pages/Skills'
import { SkillDetail } from './pages/SkillDetail'
import { CreatePost } from './pages/CreatePost'
import { Register } from './pages/Register'
import { Login } from './pages/Login'
import { NotFound } from './pages/NotFound'
import { selectIsAuthenticated } from './features/auth/authSlice'

function ProtectedLayout({ children }) {
  const isAuth = useSelector(selectIsAuthenticated)
  if (!isAuth) return <Navigate to="/login" replace />
  return children
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const isAuth = useSelector(selectIsAuthenticated)

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {isAuth && (
        <>
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
          <Navbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
        </>
      )}
      <main className="flex-1">
        <Routes>
          <Route
            path="/register"
            element={
              isAuth ? <Navigate to="/" replace /> : <Register />
            }
          />
          <Route
            path="/login"
            element={
              isAuth ? <Navigate to="/" replace /> : <Login />
            }
          />
          <Route
            path="/"
            element={
              <ProtectedLayout>
                <Home />
              </ProtectedLayout>
            }
          />
          <Route
            path="/skills"
            element={
              <ProtectedLayout>
                <Skills />
              </ProtectedLayout>
            }
          />
          <Route
            path="/skills/:id"
            element={
              <ProtectedLayout>
                <SkillDetail />
              </ProtectedLayout>
            }
          />
          <Route
            path="/create-post"
            element={
              <ProtectedLayout>
                <CreatePost />
              </ProtectedLayout>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {isAuth && <ChatBox />}
      {isAuth && (
        <footer className="border-t bg-white/70">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
            <p>SkillSphere · React · React Router · Redux Toolkit</p>
            <p>Tailwind CSS · Vite</p>
          </div>
        </footer>
      )}
    </div>
  )
}

export default App
