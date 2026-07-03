// Sample project ideas. Replace with your club's real repos once they exist —
// right now this is an idea board, not a portfolio.
const projects = [
  {
    tag: 'Idea',
    title: 'Campus Connect',
    desc: 'A MERN app that helps students find and join campus clubs and events.',
    stack: 'React · Node · MongoDB',
  },
  {
    tag: 'Idea',
    title: 'PR Tracker Bot',
    desc: "A Discord bot that posts a leaderboard of club members' merged pull requests.",
    stack: 'Node · Discord.js',
  },
  {
    tag: 'Wanted',
    title: 'Doubt Desk',
    desc: 'A simple Q&A board for students to ask and answer coding doubts.',
    stack: 'React · Express · PostgreSQL',
  },
  {
    tag: 'Starter kit',
    title: 'This Website',
    desc: 'The site you\'re looking at right now — open for PRs, redesigns, and new pages.',
    stack: 'React · Vite',
  },
]

const tagClass = { Idea: 't-1', Wanted: 't-2', 'Starter kit': 't-0' }

function Projects() {
  return (
    <section>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Projects</span>
          <h2>Nothing's been built yet — pick one to start</h2>
          <p style={{ maxWidth: '60ch' }}>
            These are ideas, not finished products. Whoever opens the first
            repo for one of these decides its whole direction.
          </p>
        </div>

        <div className="grid">
          {projects.map((project) => (
            <div className="card" key={project.title}>
              <span className={`tag ${tagClass[project.tag] || 't-0'}`}>{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <p style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {project.stack}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
