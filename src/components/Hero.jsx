const Hero = ({ scrollToSection }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>La Belle Assiette</h1>
        <p>Une expérience gastronomique inoubliable au cœur de la ville</p>
        <a href="#menu" className="btn-gold me-2" onClick={(e) => {e.preventDefault(); scrollToSection('menu')}}>Voir le Menu</a>
        <a href="#reservation" className="btn-outline-light" onClick={(e) => {e.preventDefault(); scrollToSection('reservation')}}>Réserver une table</a>
      </div>
    </section>
  )
}

export default Hero