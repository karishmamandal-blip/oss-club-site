import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Events from './pages/Events.jsx'
import Projects from './pages/Projects.jsx'
import Team from './pages/Team.jsx'
import Join from './pages/Join.jsx'
import Resources from './pages/Resources.jsx'

// App is just the page frame: Navbar on top, Footer at bottom,
// and whichever page matches the current URL in the middle.
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/team" element={<Team />} />
          <Route path="/join" element={<Join />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
