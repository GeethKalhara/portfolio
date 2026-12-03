import Navbar from './components/Navbar/navbar.jsx'
import Hero from '../pages/hero.jsx'
import About from '../pages/about.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'

function App() {
  const navbarLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '#projects' }
  ]

  return (
    <div>
      <Navbar links={navbarLinks} />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
