import { Link } from 'react-router-dom'

// The club just launched, so every leadership seat is open.
// Replace an entry's `open: false` and fill in a name once someone claims it.
const roles = [
  { role: 'Club Lead', blurb: 'Sets the direction, runs kickoff meetings, and represents the club to upGrad SoT.', open: true },
  { role: 'Events Lead', blurb: 'Plans workshops, build sessions, and the first Hacktoberfest kickoff.', open: true },
  { role: 'Projects Lead', blurb: 'Picks the first repos the club builds and keeps issues moving.', open: true },
  { role: 'Design Lead', blurb: 'Owns the look of everything — this site included.', open: true },
  { role: 'Community Lead', blurb: 'Runs the Discord, welcomes new members, keeps the vibe good.', open: true },
  { role: 'Outreach Lead', blurb: 'Gets the word out across campus and lines up guest sessions.', open: true },
]

function Team() {
  return (
    <section>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Team</span>
          <h2>Every seat here is empty</h2>
          <p style={{ maxWidth: '60ch' }}>
            We haven't filled a single leadership role yet — this page is a
            list of open positions, not a list of names. Whoever shows up
            first gets first pick.
          </p>
        </div>

        <div className="grid">
          {roles.map((r) => (
            <div className="role-card is-open" key={r.role}>
              <span className="role-tag">Open role</span>
              <h3>{r.role}</h3>
              <p>{r.blurb}</p>
              <Link to="/join" className="btn btn-primary">Claim this role</Link>
            </div>
          ))}
        </div>

        <div className="founder-note">
          <h3>Not sure which role fits?</h3>
          <p>
            That's fine — most first members don't know yet either. Fill out
            the join form and tell us what you're into; we'll figure out the
            rest together at the first meetup.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Team
