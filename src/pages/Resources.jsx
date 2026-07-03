// Sample resource data, grouped by category.
const resources = [
  {
    tag: 'Git Basics',
    title: 'Learn Git Branching',
    desc: 'An interactive, visual way to learn git commands and branching.',
  },
  {
    tag: 'First PR',
    title: 'First Contributions',
    desc: 'A guided repo that walks you through making your very first pull request.',
  },
  {
    tag: 'Finding Issues',
    title: 'Good First Issues',
    desc: 'A curated list of beginner-friendly issues across popular open source repos.',
  },
  {
    tag: 'Etiquette',
    title: 'How to Write a Good PR',
    desc: 'Tips on commit messages, PR descriptions, and responding to review comments.',
  },
]

const tagClasses = ['t-0', 't-1', 't-2', 't-3']

function Resources() {
  return (
    <section>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Resources</span>
          <h2>Start here if you're new</h2>
          <p style={{ maxWidth: '60ch' }}>
            A short list of guides the club recommends before you make your
            first contribution.
          </p>
        </div>

        <div className="grid">
          {resources.map((resource, i) => (
            <div className="card" key={resource.title}>
              <span className={`tag ${tagClasses[i % tagClasses.length]}`}>{resource.tag}</span>
              <h3>{resource.title}</h3>
              <p>{resource.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Resources
