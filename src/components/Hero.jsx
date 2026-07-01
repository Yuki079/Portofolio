import heroImage from '../assets/me1.png'

function Hero() {
  return (
    <section id="hero" className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow">Halo Semua, Saya</p>
        <h1>Muhammad Yuki Al Falah</h1>
        <h2>IT Programmer and Full Stack Web Developer</h2>
        <p>
          Portofolio ini menampilkan kontribusi dan project yang saya kembangkan
          dalam pengembangan aplikasi web, dashboard internal, dan solusi bisnis.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">Lihat Project</a>
          <a href="#contact" className="btn btn-ghost">Hubungi Saya</a>
        </div>
      </div>
      <figure className="hero-photo">
        <img src={heroImage} alt="Foto profil Muhammad Yuki Al Falah" />
      </figure>
    </section>
  )
}

export default Hero