import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import CoursesSection from './components/CoursesSection.jsx'
import WhySection from './components/WhySection.jsx'
import EnrollmentSection from './components/EnrollmentSection.jsx'
import RegistrationModal from './components/RegistrationModal.jsx'
import './App.css'

function App() {
  const [registrationOpen, setRegistrationOpen] = useState(false)
  const [registrationCourse, setRegistrationCourse] = useState('Full Stack Development - 4 Months')

  function openRegistration(course = 'Full Stack Development - 4 Months') {
    setRegistrationCourse(course)
    setRegistrationOpen(true)
  }

  return (
    <>
      <Navbar onEnroll={() => openRegistration()} />
      <main>
        <HeroSection onApply={() => openRegistration()} />
        <CoursesSection onEnroll={openRegistration} />
        <WhySection />
        <EnrollmentSection onEnroll={() => openRegistration()} />
      </main>
      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          <strong>GLEANWORD LTD</strong>
          <small>TECH ACADEMY</small>
        </a>
        <span>Build the skills. Create what&apos;s next.</span>
        <a href="#home" aria-label="Back to top">Back to top ↑</a>
      </footer>
      {registrationOpen && (
        <RegistrationModal
          initialCourse={registrationCourse}
          onClose={() => setRegistrationOpen(false)}
        />
      )}
    </>
  )
}

export default App
