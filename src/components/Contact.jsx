const Contact = () => {
  const contactInfo = [
    {
      icon: "📍",
      title: "Adresse",
      details: "12 Rue de la Paix<br>75001 Paris, France"
    },
    {
      icon: "🕐",
      title: "Horaires",
      details: "Lun – Ven : 12h – 23h<br>Sam – Dim : 11h – 00h"
    },
    {
      icon: "📞",
      title: "Téléphone",
      details: "+33 1 42 00 00 00"
    },
    {
      icon: "✉️",
      title: "Email",
      details: "contact@belleAssiette.fr"
    }
  ]

  return (
    <section className="contact" id="contact">
      <div className="container contact-info text-center">
        <h2 className="section-title mb-5">Nous Trouver</h2>
        <div className="row g-4 justify-content-center">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-md-3">
              <div style={{fontSize: '2rem'}}>{info.icon}</div>
              <h6 className="mt-2">{info.title}</h6>
              <p 
                className="text-muted small"
                dangerouslySetInnerHTML={{ __html: info.details }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact