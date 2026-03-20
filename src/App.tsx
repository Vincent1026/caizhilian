import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import About from './pages/About'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import SearchResults from './pages/SearchResults'
import Login from './pages/Login'
import Register from './pages/Register'
import ThinkTank from './pages/ThinkTank'
import ThinkTankReports from './pages/ThinkTankReports'
import ThinkTankCompanies from './pages/ThinkTankCompanies'
import ThinkTankAchievements from './pages/ThinkTankAchievements'
import ThinkTankExperts from './pages/ThinkTankExperts'
import CompanyDetail from './pages/CompanyDetail'
import ExpertDetail from './pages/ExpertDetail'
import AchievementDetail from './pages/AchievementDetail'
import ReportDetail from './pages/ReportDetail'
import Requirements from './pages/Requirements'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Contact from './pages/Contact'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/news" element={<PageTransition><News /></PageTransition>} />
            <Route path="/news/:id" element={<PageTransition><NewsDetail /></PageTransition>} />
            <Route path="/search" element={<PageTransition><SearchResults /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
            <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
            <Route path="/think-tank" element={<PageTransition><ThinkTank /></PageTransition>} />
            <Route path="/think-tank/reports" element={<PageTransition><ThinkTankReports /></PageTransition>} />
            <Route path="/think-tank/reports/:id" element={<PageTransition><ReportDetail /></PageTransition>} />
            <Route path="/think-tank/companies" element={<PageTransition><ThinkTankCompanies /></PageTransition>} />
            <Route path="/think-tank/companies/:id" element={<PageTransition><CompanyDetail /></PageTransition>} />
            <Route path="/think-tank/achievements" element={<PageTransition><ThinkTankAchievements /></PageTransition>} />
            <Route path="/think-tank/achievements/:id" element={<PageTransition><AchievementDetail /></PageTransition>} />
            <Route path="/think-tank/experts" element={<PageTransition><ThinkTankExperts /></PageTransition>} />
            <Route path="/think-tank/experts/:id" element={<PageTransition><ExpertDetail /></PageTransition>} />
            <Route path="/requirements" element={<PageTransition><Requirements /></PageTransition>} />
            <Route path="/events" element={<PageTransition><Events /></PageTransition>} />
            <Route path="/events/:id" element={<PageTransition><EventDetail /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          </Routes>
        </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
