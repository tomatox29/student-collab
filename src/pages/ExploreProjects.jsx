import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import projects from '../data/projects'

function ExploreProjects() {
    const navigate = useNavigate()

    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('All')
    const [followedAuthors, setFollowedAuthors] = useState([])

    const categories = [
        'All',
        ...new Set(projects.map((project) => project.category)),
    ]

    const filteredProjects = projects.filter((project) => {
        const searchMatch =
            project.title.toLowerCase().includes(search.toLowerCase()) ||
            project.description.toLowerCase().includes(search.toLowerCase()) ||
            project.category.toLowerCase().includes(search.toLowerCase()) ||
            project.skills.some((skill) =>
                skill.toLowerCase().includes(search.toLowerCase())
            ) ||
            project.author.toLowerCase().includes(search.toLowerCase())

        const categoryMatch =
            activeCategory === 'All' ||
            project.category === activeCategory

        return searchMatch && categoryMatch
    })

    const toggleFollow = (author) => {
        setFollowedAuthors((previous) =>
            previous.includes(author)
                ? previous.filter((name) => name !== author)
                : [...previous, author]
        )
    }

    const openProject = (id) => {
        navigate(`/project/${id}`)
    }

    return (
        <main className="explore-page">

            {/* Page Heading */}
            <section className="explore-heading">
                <div>
                    <span className="explore-label">DEV MATES COMMUNITY</span>
                    <h1>Explore Projects</h1>
                    <p>
                        Discover ideas, meet student creators and find
                        projects worth building together.
                    </p>
                </div>

                <div className="project-count">
                    <span>{filteredProjects.length}</span>
                    <p>Projects found</p>
                </div>
            </section>

            {/* Search */}
            <section className="explore-controls">
                <div className="search-wrapper">
                    <span className="search-icon">⌕</span>

                    <input
                        type="text"
                        placeholder="Search projects, skills or creators..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <button
                    className="create-project-btn"
                    onClick={() =>
                        alert('Create Project feature is coming soon!')
                    }
                >
                    + Create Project
                </button>
            </section>

            {/* Category Filters */}
            <section className="category-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={
                            activeCategory === category
                                ? 'category-btn active'
                                : 'category-btn'
                        }
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </section>

            {/* Project List */}
            <section className="projects-grid">

                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                        <article
                            className="dev-project-card"
                            key={project.id}
                            role="link"
                            tabIndex={0}
                            onClick={() => openProject(project.id)}
                            onKeyDown={(event) => {
                                if (
                                    event.key === 'Enter' ||
                                    event.key === ' '
                                ) {
                                    event.preventDefault()
                                    openProject(project.id)
                                }
                            }}
                            style={{ cursor: 'pointer' }}
                        >

                            {/* Creator Information */}
                            <div className="project-creator">
                                <div className="creator-avatar">
                                    {project.author.charAt(0).toUpperCase()}
                                </div>

                                <div className="creator-details">
                                    <h3>{project.author}</h3>
                                    <span>Student Creator</span>
                                </div>

                                <button
                                    className={
                                        followedAuthors.includes(project.author)
                                            ? 'follow-btn following'
                                            : 'follow-btn'
                                    }
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        toggleFollow(project.author)
                                    }}
                                >
                                    {followedAuthors.includes(project.author)
                                        ? 'Following'
                                        : '+ Follow'}
                                </button>
                            </div>

                            <div className="project-divider"></div>

                            {/* Project Information */}
                            <div className="project-main-info">
                                <span className="project-category-tag">
                                    {project.category}
                                </span>

                                <h2>{project.title}</h2>

                                <p className="project-description">
                                    {project.description}
                                </p>
                            </div>

                            {/* Technologies */}
                            <div className="project-tech-section">
                                <span className="section-label">
                                    TECHNOLOGIES
                                </span>

                                <div className="project-tech-tags">
                                    {project.skills.map((skill) => (
                                        <span key={skill}>{skill}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Footer */}
                            <div className="project-card-footer">

                                <div className="team-info">
                                    <span className="team-icon">◉</span>
                                    <div>
                                        <strong>{project.teamSize}</strong>
                                        <small>Team members</small>
                                    </div>
                                </div>

                                <button
                                    className="request-join-btn"
                                    onClick={(event) => {
                                        event.stopPropagation()

                                        alert(
                                            'Project joining will be available after we build authentication.'
                                        )
                                    }}
                                >
                                    Request to Join →
                                </button>

                            </div>

                        </article>
                    ))
                ) : (
                    <div className="no-projects">
                        <h2>No projects found</h2>
                        <p>
                            Try searching with another keyword or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch('')
                                setActiveCategory('All')
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

            </section>

        </main>
    )
}

export default ExploreProjects