// Sample event data. Replace this array with your real events —
// every card on the page is generated from this list.
const events = [
  {
    tag: 'First event',
    title: 'Founding Meetup',
    date: 'TBD — pick a date once a few of us join',
    desc: 'The very first get-together: introductions, picking leads, and deciding what we build first.',
  },
  {
    tag: 'Planned',
    title: 'Git & GitHub Bootcamp',
    date: 'Coming soon',
    desc: 'A hands-on session covering branches, pull requests, and resolving merge conflicts — zero experience needed.',
  },
  {
    tag: 'Planned',
    title: 'Hacktoberfest Kickoff',
    date: 'Sept 2026',
    desc: 'Pick your first issue and make your first open source contribution with mentors around to help.',
  },
]

const tagClass = { 'First event': 't-2', Planned: 't-0' }

function Events() {
  return (
    <section>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Events</span>
          <h2>Nothing's happened yet — that's the opportunity</h2>
          <p style={{ maxWidth: '60ch' }}>
            These are the sessions we want to run as soon as there are
            enough of us. Join now and you help pick the actual dates.
          </p>
        </div>

        <div className="grid">
          {events.map((event) => (
            <div className="card" key={event.title}>
              <span className={`tag ${tagClass[event.tag] || 't-0'}`}>{event.tag}</span>
              <h3>{event.title}</h3>
              <p style={{ fontSize: '13px', margin: '4px 0 12px' }}>{event.date}</p>
              <p>{event.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
