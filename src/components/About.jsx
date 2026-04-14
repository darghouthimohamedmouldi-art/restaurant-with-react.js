const About = () => {
  return (
    <section className="about" id="about">
      <div className="container about-content">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
            <img 
              src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=700&q=80" 
              alt="Notre cuisine"
            />
          </div>
          <div className="col-md-6">
            <span className="text-uppercase">Notre histoire</span>
            <h2 className="section-title">Passion & Saveurs</h2>
            <p className="text-muted lh-lg">
              Fondé en 1998, La Belle Assiette est né d'une passion pour la gastronomie française. 
              Notre chef étoilé, Pierre Moreau, sublime les produits locaux pour créer des plats qui éveillent les sens.
            </p>
            <p className="text-muted lh-lg mt-3">
              Chaque assiette est une œuvre d'art, chaque repas, un voyage inoubliable à travers les saveurs de la cuisine française.
            </p>
            <div className="row mt-4 text-center">
              <div className="col-4">
                <h3 style={{color: '#d4a942'}}>25+</h3>
                <small className="text-muted">Ans d'expérience</small>
              </div>
              <div className="col-4">
                <h3 style={{color: '#d4a942'}}>3★</h3>
                <small className="text-muted">Étoiles Michelin</small>
              </div>
              <div className="col-4">
                <h3 style={{color: '#d4a942'}}>80</h3>
                <small className="text-muted">Couverts</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About