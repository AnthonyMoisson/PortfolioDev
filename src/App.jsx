import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Timeline from './components/Timeline'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : true
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <div className="fixed inset-0 grid-background -z-10" />
      <ScrollProgress />
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Portfolio />
        <Timeline />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
