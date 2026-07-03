import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">upGrad School of Technology</span>
            <h1>
              We build in the <span className="highlight">open</span>,{' '}
              <span className="red">starting today.</span>
            </h1>
            <p>
              The Open Source Club just launched — there's no waitlist, no
              seniority, no members yet. Just a blank repo and a first commit
              waiting on someone. Could be you.
            </p>
            <div className="hero-actions">
              <Link to="/join" className="btn btn-primary">Become Member #1</Link>
              <Link to="/projects" className="btn btn-outline">See the idea board</Link>
            </div>
          </div>

          {/* signature visual: a live "club status" dashboard card */}
          <div className="status-card">
            <div className="status-card-bar">
              <span>CLUB_STATUS.DASHBOARD</span>
              <span className="dots"><span></span><span></span><span></span></span>
            </div>
            <div className="status-card-body">
              <div className="status-grid">
                <div className="status-tile c-red">
                  <div className="chip"></div>
                  <div className="num">0</div>
                  <div className="label">Members (so far)</div>
                </div>
                <div className="status-tile c-yellow">
                  <div className="chip"></div>
                  <div className="num">2026</div>
                  <div className="label">Founded</div>
                </div>
                <div className="status-tile c-cyan">
                  <div className="chip"></div>
                  <div className="num">0</div>
                  <div className="label">Repos shipped</div>
                </div>
                <div className="status-tile c-ink">
                  <div className="chip"></div>
                  <div className="num">&infin;</div>
                  <div className="label">Room to lead</div>
                </div>
              </div>
              <div className="status-banner">
                <span>FOUNDING SPOTS</span>
                <span className="key">OPEN &rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            <span>Now accepting founding members</span>
            <span>Every role is unclaimed</span>
            <span>Your first PR could be club history</span>
            <span>No experience required</span>
          </span>
          <span>
            <span>Now accepting founding members</span>
            <span>Every role is unclaimed</span>
            <span>Your first PR could be club history</span>
            <span>No experience required</span>
          </span>
        </div>
      </div>

      {/* ---------- WHY JOIN NOW ---------- */}
      <section>
        <div className="container">
          <span className="eyebrow">Why join at zero</span>
          <h2>Ground floor is a real advantage</h2>
          <div className="value-grid">
            <div className="value-card c-red">
              <span className="glyph">01</span>
              <h3>Pick any title</h3>
              <p>Club Lead, Events Lead, Projects Lead — none of them are taken. Show up and claim one.</p>
            </div>
            <div className="value-card c-yellow">
              <span className="glyph">02</span>
              <h3>Ship the first repos</h3>
              <p>Whatever the club builds first has your name on the commit log, permanently.</p>
            </div>
            <div className="value-card c-cyan">
              <span className="glyph">03</span>
              <h3>Set the culture</h3>
              <p>How we run meetings, review PRs, and pick projects — that's decided by whoever's in the room first.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section>
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h2>Learn open source by actually doing it</h2>
          <p style={{ maxWidth: '60ch' }}>
            We're a brand-new club at upGrad SoT built around one idea:
            the fastest way to learn Git, GitHub, and real collaborative
            development is to just start shipping. Weekly build sessions,
            beginner-friendly contribution drives, and Git/GitHub workshops
            kick off as soon as enough of us say yes — starting with you.
          </p>
        </div>
      </section>
    </>
  )
}

export default Home
