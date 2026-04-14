import { useState } from 'react'

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    phone: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    
    // Simuler envoi
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '',
        phone: '',
        message: ''
      })
      alert('Réservation confirmée ! Nous vous recontacterons bientôt.')
    }, 3000)
  }

  return (
    <section className="reservation" id="reservation">
      <div className="container py-5">
        <div className="reservation-content text-center">
          <h2 className="mb-2">Réserver une Table</h2>
          <p className="text-white-50 mb-5">Nous nous réjouissons de vous accueillir</p>
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="card">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3 p-4">
                    <div className="col-md-6">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Votre nom"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input 
                        type="date" 
                        className="form-control"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input 
                        type="time" 
                        className="form-control"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <select 
                        className="form-select"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Nombre de personnes</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5+">5+</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <input 
                        type="tel" 
                        className="form-control" 
                        placeholder="Téléphone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <textarea 
                        className="form-control" 
                        rows="3" 
                        placeholder="Demandes spéciales..."
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12">
                      <button 
                        type="submit" 
                        className="btn btn-gold w-100"
                        disabled={isSubmitted}
                      >
                        {isSubmitted ? '✓ Réservation confirmée !' : 'Confirmer la réservation'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reservation