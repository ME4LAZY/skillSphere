import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Navbar } from './components/Navbar.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { ChatBox } from './components/ChatBox.jsx'
import { Landing } from './pages/Landing.jsx'
import { Home } from './pages/Home.jsx'
import { Skills } from './pages/Skills.jsx'
import { SkillDetail } from './pages/SkillDetail.jsx'
import { CreatePost } from './pages/CreatePost.jsx'
import { Profile } from './pages/Profile.jsx'
import { Notifications } from './pages/Notifications.jsx'
import { PostDetail } from './pages/PostDetails.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { selectIsAuthenticated, selectUser, fetchMe } from './features/auth/authSlice.js'

function ProtectedLayout({ children }) {
  const isAuth = useSelector(selectIsAuthenticated)
  const user = useSelector(selectUser)
  const dispatch = useDispatch()

  useEffect(() => {
    if (isAuth && localStorage.getItem('skillsphere_token') && !user?.name) {
      dispatch(fetchMe())
    }
  }, [isAuth, dispatch, user?.name])

  if (!isAuth) return <Navigate to="/" replace />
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
            path="/"
            element={
              isAuth ? (
                <ProtectedLayout>
                  <Home />
                </ProtectedLayout>
              ) : (
                <Landing />
              )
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
          <Route
            path="/profile"
            element={
              <ProtectedLayout>
                <Profile />
              </ProtectedLayout>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedLayout>
                <Notifications />
              </ProtectedLayout>
            }
          />
          <Route
            path="/posts/:id"
            element={
              <ProtectedLayout>
                <PostDetail />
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
            <p>SkillSphere · React · MongoDB · Full Stack</p>
            <p>Tailwind CSS · Vite</p>
          </div>
        </footer>
      )}
    </div>
  )
}

export default App
