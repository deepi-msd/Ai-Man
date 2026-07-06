import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import SubmitClaim from './pages/SubmitClaim'
import UserDashboard from './pages/UserDashboard'
import ReviewerDashboard from './pages/ReviewerDashboard'
import ClaimDetail from './pages/ClaimDetail'
import NotFound from './pages/NotFound'
import { ToastProvider } from './hooks/useToast'
import { useDarkMode } from './hooks/useDarkMode'
import { getClaims, saveClaims } from './utils/storage'
import { getSeedClaims } from './data/sampleData'

export default function App() {
  const [isDark, setIsDark] = useDarkMode()

  // Seed Local Storage with sample data on first run only, so dashboards
  // are never empty out of the box.
  useEffect(() => {
    const existing = getClaims()
    if (existing.length === 0) {
      saveClaims(getSeedClaims())
    }
  }, [])

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/submit" element={<SubmitClaim />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/reviewer" element={<ReviewerDashboard />} />
            <Route path="/claim/:id" element={<ClaimDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ToastProvider>
  )
}
