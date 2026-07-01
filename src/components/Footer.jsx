const FOOTER_LINKS = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang Saya', href: '#about' },
  { label: 'Portoflio', href: '#projects' },
  { label: 'Pendidikan', href: '#skills' },
  { label: 'Pengalaman', href: '#projects' },
  { label: 'Blog', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
]

const SOCIALS = [
  { label: 'Telepon', href: 'tel:+6285701088002', icon: 'phone' },
  { label: 'Email', href: 'mailto:yukifalah24@gmail.com', icon: 'mail' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/muhammadyuki', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/Yuki079', icon: 'github' },
  { label: 'Instagram', href: 'https://instagram.com/ykiii.lflh', icon: 'instagram' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
]

function SocialIcon({ type }) {
  const paths = {
    phone: (
      <path d="M2.3 1.6c.5-.5 1.3-.5 1.8 0l1.4 1.4c.5.5.5 1.3 0 1.8l-.7.7c.3.9.9 1.7 1.6 2.4.7.7 1.6 1.3 2.4 1.6l.7-.7c.5-.5 1.3-.5 1.8 0l1.4 1.4c.5.5.5 1.3 0 1.8l-1.1 1.1c-.4.4-1 .6-1.6.4C7.4 14 1.9 8.6.9 3.2c-.1-.6.1-1.2.5-1.6z" fill="currentColor" />
    ),
    mail: (
      <>
        <rect x="1.5" y="2.5" width="13" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="m2.6 4 5.4 4.2L13.4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </>
    ),
    linkedin: (
      <>
        <rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M4.5 6.8v4.6m0-6.4a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8zm2.4 6.4V6.8h2v.8c.3-.5.8-.9 1.7-.9 1.4 0 2.1.9 2.1 2.4v2.3h-2.1v-2c0-.7-.3-1.2-1-1.2s-1 .5-1 1.2v2H6.9z" fill="currentColor" />
      </>
    ),
    github: (
      <path d="M8 .8a7.2 7.2 0 0 0-2.3 14c.4.1.5-.2.5-.4v-1.5c-2.1.5-2.6-.9-2.6-.9-.3-.8-.8-1-1-1.1-.7-.5 0-.5 0-.5.8.1 1.2.8 1.3 1 .7 1.2 1.8.9 2.3.7.1-.5.3-.9.6-1.1-1.7-.2-3.6-.9-3.6-3.9 0-.9.3-1.7.8-2.3 0-.2-.3-1 .1-2.1 0 0 .7-.2 2.4.9a8.2 8.2 0 0 1 4.3 0c1.6-1 2.4-.9 2.4-.9.4 1.1.1 2 .1 2.1.5.6.8 1.4.8 2.3 0 3-1.8 3.7-3.6 3.9.3.3.6.8.6 1.6v2.3c0 .2.1.5.5.4A7.2 7.2 0 0 0 8 .8z" fill="currentColor" />
    ),
    instagram: (
      <>
        <rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="11.7" cy="4.3" r=".8" fill="currentColor" />
      </>
    ),
    youtube: (
      <>
        <rect x="1.5" y="3" width="13" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="m7 6.2 3 1.8-3 1.8z" fill="currentColor" />
      </>
    ),
    twitter: (
      <path d="M13.9 4.1a4.2 4.2 0 0 1-1.2.4c.4-.3.8-.8.9-1.3-.4.3-.9.5-1.5.6a2.2 2.2 0 0 0-3.8 1.5c0 .2 0 .4.1.5A6.3 6.3 0 0 1 3 3.6a2.2 2.2 0 0 0 .7 3 2.1 2.1 0 0 1-1-.3v.1a2.2 2.2 0 0 0 1.8 2.2c-.3.1-.6.1-.9 0a2.2 2.2 0 0 0 2.1 1.5A4.5 4.5 0 0 1 2.6 11a6.4 6.4 0 0 0 3.5 1c4.2 0 6.5-3.5 6.5-6.5v-.3c.5-.3.9-.7 1.2-1.1z" fill="currentColor" />
    ),
  }

  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      {paths[type]}
    </svg>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div>
          <h4>Muhammad Yuki Al Falah</h4>
          <h5>Hubungi Saya</h5>
          <p>yukifalah24@gmail.com</p>
          <p>Yogyakarta</p>
        </div>

        <div>
          <h5>Kategori Tulisan</h5>
          <ul className="footer-list">
            <li>Programming</li>
            <li>Teknologi</li>
            <li>Gaya Hidup</li>
          </ul>
        </div>

        <div>
          <h5>Tautan</h5>
          <ul className="footer-list footer-links">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section-wrap footer-bottom">
        <ul className="social-list">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                <SocialIcon type={social.icon} />
              </a>
            </li>
          ))}
        </ul>

        <p>
          Dibuat oleh <a href="https://github.com/Yuki079" target="_blank" rel="noreferrer">Muhammad Yuki Al Falah</a>, menggunakan <strong>React</strong>.
        </p>
      </div>
    </footer>
  )
}

export default Footer