import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
// import Preloader from './components/Preloader'
import Preloader2 from './components/Preloader2'
import PageLoader from './components/PageLoader'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'

const PRELOADER_SEEN_KEY = 'kd_preloader_seen'

function hasSeenPreloader() {
  try {
    return Boolean(window.localStorage.getItem(PRELOADER_SEEN_KEY))
  } catch {
    return false
  }
}

function markPreloaderSeen() {
  try {
    window.localStorage.setItem(PRELOADER_SEEN_KEY, '1')
  } catch {
    // Ignore storage limits in private mode
  }
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const id = hash.slice(1)
    let rafId = 0
    let attempts = 0
    const tryScroll = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
      if (attempts < 90) {
        attempts += 1
        rafId = window.requestAnimationFrame(tryScroll)
      }
    }
    tryScroll()

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [hash, pathname])

  return null
}

function AppContent() {
  const { pathname } = useLocation()
  // First visit runs Preloader2 once; refreshes and subsequent route transitions run PageLoader
  const [firstVisitPending, setFirstVisitPending] = useState(() => !hasSeenPreloader())
  const [pageLoaderKey, setPageLoaderKey] = useState(() => (hasSeenPreloader() ? 1 : 0))
  const [showPageLoader, setShowPageLoader] = useState(() => hasSeenPreloader())
  const prevPathRef = useRef(pathname)

  const handleFirstPreloaderFinish = useCallback(() => {
    markPreloaderSeen()
    setFirstVisitPending(false)
  }, [])

  // Trigger heavy maple-breeze PageLoader on every route switch (/) <-> (/about)
  useEffect(() => {
    if (prevPathRef.current === pathname) return
    prevPathRef.current = pathname

    const rafId = window.requestAnimationFrame(() => {
      setShowPageLoader(true)
      setPageLoaderKey((prev) => prev + 1)
    })

    return () => window.cancelAnimationFrame(rafId)
  }, [pathname])

  const handlePageLoaderDone = useCallback(() => {
    setShowPageLoader(false)
  }, [])

  return (
    <>
      <ScrollManager />
      {/* First-ever visit: full samurai meditation Preloader2 */}
      {firstVisitPending && <Preloader2 onFinish={handleFirstPreloaderFinish} />}
      {/* Refreshes & route transitions: heavy right-to-left-bottom maple breeze PageLoader */}
      {!firstVisitPending && showPageLoader && (
        <PageLoader triggerKey={pageLoaderKey} onDone={handlePageLoaderDone} />
      )}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
