import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

function ProjectDetails() {
    const { id } = useParams()

    const project = projects.find(
        (item) => item.id === Number(id)
    )

    if (!project) {
        return (
            <main className="project-details-page">
                <div className="project-not-found">
                    <h2>Project Not Found</h2>
                    <Link to="/explore">← Back to Projects</Link>
                </div>
            </main>
        )
    }

    return (
        <main className="project-details-page">

            <div className="details-container">

                {/* Back Navigation */}
                <Link to="/explore" className="back-link">
                    ← Back to Projects
                </Link>

                {/* Project Header */}
                <section className="details-hero">

                    <span className="project-category-tag">
                        {project.category}
                    </span>

                    <h1>{project.title}</h1>

                    <p>{project.description}</p>

                    <div className="details-author">
                        <div className="creator-avatar">
                            {project.author.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>{project.author}</strong>
                            <span>Project Creator</span>
                        </div>
                    </div>

                </section>

                {/* Main Content */}
                <div className="details-layout">

                    {/* Left Content */}
                    <div className="details-main">

                        {/* About */}
                        <section className="details-card">

                            <div className="details-card-heading">
                                <h2>About this Project</h2>
                            </div>

                            <p className="details-description">
                                {project.description}
                            </p>

                        </section>

                        {/* Technologies */}
                        <section className="details-card">

                            <div className="details-card-heading">
                                <h2>Technologies & Skills</h2>
                                <span>Required Skills</span>
                            </div>

                            <div className="details-skills">
                                {project.skills.map((skill) => (
                                    <span key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>

                        </section>

                        {/* Collaboration */}
                        <section className="details-card">

                            <div className="details-card-heading">
                                <h2>Team & Collaboration</h2>
                            </div>

                            <div className="team-overview">

                                <div className="team-overview-item">
                                    <div className="overview-icon">
                                        👥
                                    </div>

                                    <div>
                                        <strong>{project.teamSize}</strong>
                                        <span>Current / Total Members</span>
                                    </div>
                                </div>

                                <div className="team-overview-item">
                                    <div className="overview-icon">
                                        💻
                                    </div>

                                    <div>
                                        <strong>{project.skills.length}</strong>
                                        <span>Required Technologies</span>
                                    </div>
                                </div>

                            </div>

                        </section>

                    </div>

                    {/* Right Sidebar */}
                    <aside className="details-sidebar">

                        {/* Join Card */}
                        <section className="details-card join-card">

                            <span className="sidebar-label">
                                COLLABORATION
                            </span>

                            <h2>Interested in this project?</h2>

                            <p>
                                Connect with the creator and become
                                part of this project.
                            </p>

                            <div className="join-info">
                                <div>
                                    <span>Team Size</span>
                                    <strong>{project.teamSize}</strong>
                                </div>

                                <div>
                                    <span>Category</span>
                                    <strong>{project.category}</strong>
                                </div>
                            </div>

                            <button
                                className="details-join-btn"
                                onClick={() =>
                                    alert(
                                        'Join requests will be available after authentication!'
                                    )
                                }
                            >
                                Request to Join →
                            </button>

                            <small className="join-note">
                                Build something meaningful together.
                            </small>

                        </section>

                        {/* Creator Card */}
                        <section className="details-card creator-card">

                            <span className="sidebar-label">
                                PROJECT CREATED BY
                            </span>

                            <div className="creator-profile">

                                <div className="creator-avatar large">
                                    {project.author.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <h3>{project.author}</h3>
                                    <span>Student Creator</span>
                                </div>

                            </div>

                        </section>

                    </aside>

                </div>

                {/* Bottom Note */}
                <section className="details-bottom">
                    <h2>Have an idea of your own?</h2>
                    <p>
                        Find collaborators, share your skills and
                        start building something together.
                    </p>

                    <Link to="/explore">
                        Explore More Projects →
                    </Link>
                </section>

            </div>

        </main>
    )
}

export default ProjectDetails