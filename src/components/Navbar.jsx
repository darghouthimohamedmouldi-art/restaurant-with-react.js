const Navbar = ({ activeSection, scrollToSection }) => {
  return (
    <nav className="navbar">
      <div className="container">
        <a className="navbar-brand" href="#" onClick={(e) => {e.preventDefault(); scrollToSection('home')}}>
          La Belle Assiette
        </a>
        <button 
          className="navbar-toggler" 
          type="button"
          onClick={() => document.querySelector('.navbar-collapse').classList.toggle('show')}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="navbar-collapse collapse w-100 order-3 dual-collapse2">
          <ul className="navbar-nav ms-auto gap-2">
            <li><a className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} href="#about" onClick={(e) => {e.preventDefault(); scrollToSection('about')}}>À propos</a></li>
            <li><a className={`nav-link ${activeSection === 'menu' ? 'active' : ''}`} href="#menu" onClick={(e) => {e.preventDefault(); scrollToSection('menu')}}>Menu</a></li>
            <li><a className={`nav-link ${activeSection === 'gallery' ? 'active' : ''}`} href="#gallery" onClick={(e) => {e.preventDefault(); scrollToSection('gallery')}}>Galerie</a></li>
            <li><a className={`nav-link ${activeSection === 'reservation' ? 'active' : ''}`} href="#reservation" onClick={(e) => {e.preventDefault(); scrollToSection('reservation')}}>Réservation</a></li>
            <li><a className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('contact')}}>Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar