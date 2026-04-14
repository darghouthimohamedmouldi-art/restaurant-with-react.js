const Gallery = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
      alt: "salle"
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
      alt: "cuisine"
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
      alt: "plat"
    },
    {
      src: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&q=80",
      alt: "chef"
    },
    {
      src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
      alt: "viande"
    },
    {
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
      alt: "bar"
    }
  ]

  const handleImageClick = (imageSrc) => {
    // Ouvrir l'image en plein écran ou lightbox
    window.open(imageSrc, '_blank')
  }

  return (
    <section className="gallery" id="gallery">
      <div className="container py-4 text-center">
        <span className="text-uppercase">Photos</span>
        <h2 className="section-title">Notre Galerie</h2>
        <div className="row g-3">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="col-6 col-md-4"
              onClick={() => handleImageClick(image.src)}
            >
              <img 
                src={image.src} 
                className="gallery-img" 
                alt={image.alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery