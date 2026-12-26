import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import ExploreProjects from './pages/ExploreProjects'
import ProjectDetails from './pages/ProjectDetails'
import About from './pages/About'

function Home() {
  return (
    <>
      <section className="hero-section" id="home">
        <div className="badge">
          Build Ideas. Find Talent. Create Impact.
        </div>

        <h1>
          Ideas Are Everywhere.
          <br />
          <span>Great Teammates Aren’t. Find Yours.</span>
        </h1>

        <p>
          Discover talent, build meaningful connections,
          and create something extraordinary together.
        </p>

        <div className="hero-buttons">
          <Link to="/explore">
            <button className="primary-btn">
              Find Your Team →
            </button>
          </Link>

          <Link to="/explore">
            <button className="secondary-btn">
              Explore Projects
            </button>
          </Link>
        </div>

        <div className="hero-note">
          🌍 Connect. Collaborate. Create.
        </div>
      </section>

      <section className="features" id="about">
        <h2>Everything you need to build together.</h2>

        <div className="feature-container">
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Find Collaborators</h3>
            <p>
              Meet students who share your interests, skills
              and passion for building.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Explore Projects</h3>
            <p>
              Discover exciting projects and find
              opportunities to contribute.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Build Together</h3>
            <p>
              Turn your ideas into reality by working
              with like-minded students.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 DevMates.</p>
      </footer>
    </>
  )
}

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="logo">
          Dev<span>Mates.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore Projects</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<ExploreProjects />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
