import { Link } from 'react-router-dom'

function About() {
    return (
        <main className="about-page">

            {/* Hero Section */}
            <section className="about-hero">

                <span className="about-label">ABOUT DEVMATES</span>

                <h1>
                    Great Ideas Deserve
                    <span> Great Teammates.</span>
                </h1>

                <p>
                    DevMates is a student-driven collaboration platform
                    where ideas meet people, skills meet opportunities,
                    and students come together to build something meaningful.
                </p>

                <div className="about-hero-buttons">
                    <Link to="/explore" className="about-primary-btn">
                        Explore Projects →
                    </Link>

                    <Link to="/" className="about-secondary-btn">
                        Back to Home
                    </Link>
                </div>

            </section>

            {/* Story Section */}
            <section className="about-story">

                <div className="about-section-label">
                    WHY WE STARTED DEVMATES
                </div>

                <h2>
                    Talent is everywhere.
                    <span> Opportunities to collaborate aren't.</span>
                </h2>

                <p>
                    Many students have great ideas but struggle to find
                    the right people to build them with.

                    Some know Python but need someone who understands
                    frontend development. Others have ideas but lack
                    a team to bring them to life.

                </p>

                <p>
                    We believe college, location, or experience should
                    never limit someone's opportunity to collaborate.

                    That's why we started DevMates.
                </p>

            </section>

            {/* Mission Section */}
            <section className="about-mission">

                <span className="about-label">OUR MISSION</span>

                <h2>
                    Making collaboration accessible to every student.
                </h2>

                <p>
                    To connect students across colleges and create an
                    environment where learning, collaboration and
                    innovation happen naturally.

                    We want to make finding teammates as simple as
                    finding an idea worth building.
                </p>

            </section>

            {/* Features Section */}
            <section className="about-features">

                <div className="about-section-label">
                    WHAT YOU CAN DO WITH DEVMATES
                </div>

                <h2>Everything starts with collaboration.</h2>

                <div className="about-feature-grid">

                    <div className="about-feature-card">
                        <span>01</span>
                        <h3>Discover Projects</h3>
                        <p>
                            Explore interesting projects created by
                            students and find opportunities to contribute.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <span>02</span>
                        <h3>Find Teammates</h3>
                        <p>
                            Connect with students who have complementary
                            skills and share your passion for building.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <span>03</span>
                        <h3>Build Together</h3>
                        <p>
                            Create teams, exchange knowledge and turn
                            ideas into real-world projects.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <span>04</span>
                        <h3>Grow Your Skills</h3>
                        <p>
                            Learn through collaboration, gain practical
                            experience and build your portfolio.
                        </p>
                    </div>

                </div>

            </section>

            {/* Vision Section */}
            <section className="about-vision">

                <span className="about-label">OUR VISION</span>

                <h2>A community without boundaries.</h2>

                <p>
                    We envision a future where students from different
                    universities, backgrounds and skill levels can
                    come together to create things that matter.

                </p>

                <h3>
                    Because the next great idea might come from anywhere.
                </h3>

            </section>

            {/* Final CTA */}
            <section className="about-cta">

                <h2>Find Your People. Build Your Ideas.</h2>

                <p>
                    Don't just learn skills. Put them into action.
                    Find your people. Share your ideas. Build something.
                </p>

                <Link to="/explore">
                    Explore Projects →
                </Link>

            </section>

        </main>
    )
}

export default About