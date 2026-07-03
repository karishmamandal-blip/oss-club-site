function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} upGrad Open Source Club — founded this
          year, built by whoever shows up.
        </p>
        <ul className="footer-links">
          <li>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg><use href="/icons.svg#github-icon" /></svg>
            </a>
          </li>
          <li>
            <a href="mailto:opensource@upgrad.com" aria-label="Email">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="4" width="16" height="12" rx="2" />
                <path d="m3 5.5 7 5.5 7-5.5" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord">
              <svg><use href="/icons.svg#discord-icon" /></svg>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
