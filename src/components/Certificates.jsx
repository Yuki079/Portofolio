const CERTIFICATES = [
  {
    title: 'Sertifikat Industri',
    issuer: 'Dicoding Indonesia',
    date: '2025',
    desc: 'Menunjukkan pemahaman dasar pemrograman, penerapan logika algoritma, dan penyelesaian masalah sesuai standar kompetensi industri.',
    badge: 'Industry Certificate',
    images: [
      '/certificates/1.png',
      '/certificates/2.png'
    ]
  },
  {
    title: 'Sertifikat Junior Programmer',
    issuer: 'BNSP',
    date: '2026',
    desc: 'Menguji kompetensi pemrograman dalam mengembangkan aplikasi, meliputi analisis kebutuhan, penulisan kode, pengujian program, dan penerapan logika pemrograman.',
    badge: 'Junior Programmer',
    images: ['/certificates/lsp.png']
  },
]

function Certificates() {
  return (
    <section id="certificates" className="section-wrap content-section">
      <p className="section-kicker">Sertifikat</p>
      <h3 className="section-title">Pengakuan & Kompetensi</h3>
      <p className="section-intro">
        Berikut adalah beberapa sertifikat yang saya peroleh sebagai bukti komitmen
        dalam belajar dan mengembangkan kemampuan di bidang teknologi informasi,
        khususnya pengembangan aplikasi web dan pemrograman.
      </p>

      <div className="certificates-grid">
        {CERTIFICATES.map((cert) => (
          <article key={cert.title} className="certificate-card">
            <div className={`certificate-images ${cert.images.length === 1 ? 'single' : ''}`}>
              {cert.images.map((image, imageIndex) => (
                <a
                  key={image}
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="certificate-image-link"
                >
                  <img
                    src={image}
                    alt={`${cert.title} - halaman ${imageIndex + 1}`}
                    className="certificate-image"
                  />
                </a>
              ))}
            </div>
            <div className="certificate-top">
              <span className="certificate-badge">{cert.badge}</span>
              <span className="certificate-date">{cert.date}</span>
            </div>
            <h4>{cert.title}</h4>
            <p className="certificate-issuer">{cert.issuer}</p>
            <p className="certificate-desc">{cert.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Certificates
