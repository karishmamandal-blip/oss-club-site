import { useState } from 'react'

function Join() {
  // simple form state — one field per input, nothing fancy
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  // updates whichever field the user is typing into
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    // NOTE: this form doesn't send data anywhere yet.
    // Hook this up to your backend/Formspree/Google Form when ready.
    console.log('Form submitted:', form)
    setSubmitted(true)
  }

  return (
    <section>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Join Us</span>
          <h2>Become a member</h2>
        </div>

        <div className="join-grid">
          {/* left column: how it works */}
          <div>
            <h3>How it works</h3>
            <ul className="steps-list">
              <li>Fill out the form and tell us a bit about yourself.</li>
              <li>We'll add you to the club's Discord server — you'll likely be one of the first few in it.</li>
              <li>Show up to the founding meetup and help pick a role and a first project.</li>
              <li>Open the first pull request with your name on it.</li>
            </ul>
          </div>

          {/* right column: the form */}
          <div className="join-panel">
            {submitted ? (
              <div className="success-box">
                Thanks, {form.name || 'friend'} — you're officially one of our
                first members. We'll be in touch soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Why do you want to join?</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Join
