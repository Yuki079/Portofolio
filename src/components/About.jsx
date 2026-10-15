const FACTS = [
  { label: 'Domisili', value: 'Yogyakarta, Indonesia' },
  { label: 'Pendidikan', value: 'Universitas Islam Indonesia - Informatika (Semester 1)' },
  { label: 'Fokus', value: 'Frontend, Backend, REST API, and Database' },
  { label: 'GitHub', value: 'github.com/Yuki079' },
  { label: 'Status', value: 'Open to Work' },
]

function About() {
  return (
    <section id="about" className="section-wrap content-section">
      <p className="section-kicker">Tentang Saya</p>
      <h3 className="section-title">Mahasiswa Informatika</h3>
      <div className="about-grid">
        <div>
          <p className="lead">
            Saya memiliki ketertarikan tinggi pada pengembangan aplikasi web yang
            efisien, mudah digunakan, dan stabil untuk kebutuhan operasional.
          </p>
          <p>
            Pengalaman saya mencakup pembuatan landing page, dashboard admin,
            aplikasi manajemen data, hingga integrasi fitur autentikasi dan
            pengolahan database. Saya terbiasa membangun sistem dari tahap desain,
            implementasi, sampai pengujian.
          </p>
          <p>
            Saya menyukai proses belajar teknologi baru dan berfokus pada clean
            code, performa aplikasi, dan pengalaman pengguna yang baik.
          </p>
        </div>
        <div className="about-facts">
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className={`fact-item ${i < FACTS.length - 1 ? 'fact-border' : ''}`}
            >
              <span>{f.label}</span>
              <strong>{f.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About