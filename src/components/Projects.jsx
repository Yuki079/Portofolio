const PROJECTS = [
  {
    title: 'Project Flutter To Do List',
    desc: 'Aplikasi to do list sederhana untuk mengelola aktivitas harian dengan antarmuka yang ringan dan mudah dipakai.',
    tags: ['Flutter', 'Dart', 'Mobile App'],
    url: 'https://github.com/Yuki079/Project_Fluttertodolist'
  },
  {
    title: 'Kalkulator',
    desc: 'Project kalkulator sederhana untuk operasi matematika dasar sebagai latihan logika pemrograman dan struktur fungsi.',
    tags: ['CMake', 'Programming Basics', 'Logic'],
    url: 'https://github.com/Yuki079/kalkulator'
  },
  {
    title: 'PinjamRuang',
    desc: 'Aplikasi peminjaman ruang untuk proses booking, pendataan, dan pengelolaan penggunaan ruangan secara lebih terstruktur.',
    tags: ['Laravel Blade', 'PHP', 'Web App'],
    url: 'https://github.com/Yuki079/PinjamRuang'
  },
  {
    title: 'Sistem Presensi',
    desc: 'Aplikasi sistem presensi berbasis web untuk mencatat kehadiran peserta didik dengan fitur validasi dan laporan.',
    tags: ['Laravel', 'PHP', 'Web App'],
    url: 'https://github.com/Yuki079/Presensi'
  }
]

function Projects() {
  return (
    <section id="projects" className="section-wrap content-section">
      <p className="section-kicker">Project GitHub</p>
      <h3 className="section-title">Project Pilihan</h3>
      <p className="section-intro">
        Berikut adalah beberapa project yang saya kembangkan dan publikasikan di GitHub. Setiap project mencerminkan kemampuan saya dalam membangun aplikasi web, mobile, dan sistem internal dengan fokus pada fungsionalitas, performa, dan pengalaman pengguna.
      </p>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <article key={p.title} className="project-card">
            <span>0{i + 1}</span>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
            <div className="tag-list">
              {p.tags.map((t) => (
                <small key={t}>{t}</small>
              ))}
            </div>
            <a href={p.url} target="_blank" rel="noreferrer">Lihat Detail</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects