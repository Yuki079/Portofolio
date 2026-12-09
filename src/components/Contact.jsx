const CONTACTS = [
  { label: 'Email', handle: 'yukifalah24@gmail.com', url: 'mailto:yukifalah24@gmail.com' },
  { label: 'WhatsApp', handle: '+62 889-554-6322', url: 'https://wa.me/628895546322?text=Halo%20Yuki%2C%20saya%20ingin%20berdiskusi%20lebih%20lanjut.' },
  { label: 'GitHub', handle: 'Yuki079', url: 'https://github.com/Yuki079' },
  { label: 'Instagram', handle: '@ykiii.lflh', url: 'https://instagram.com/ykiii.lflh' },
  { label: 'LinkedIn', handle: 'Muhammad Yuki Al Falah', url: 'https://www.linkedin.com/in/muhammad-yuki-al-falah-064a15386/' },
]

function Contact() {
  return (
    <section id="contact" className="section-wrap content-section">
      <p className="section-kicker">Mari Terkoneksi</p>
      <div className="contact-grid">
        <div>
          <h3 className="section-title">Terbuka untuk kolaborasi dan peluang baru</h3>
          <p className="section-intro">
            Jika kamu ingin berdiskusi project, kerja sama tim, atau membutuhkan
            developer untuk membangun sistem internal, saya siap membantu.
          </p>
        </div>
        <div className="contact-list">
          {CONTACTS.map((c, i) => (
            <a
              key={c.label}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className={i === 0 ? 'contact-item first' : 'contact-item'}
            >
              <strong>{c.label}</strong>
              <span>{c.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact