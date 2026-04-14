const Menu = () => {
  const menuItems = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
      category: "Entrée",
      title: "Foie Gras Poêlé",
      description: "Foie gras de canard, chutney de figues et brioche maison.",
      price: "28 €"
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      category: "Plat",
      title: "Filet de Bœuf Rossini",
      description: "Filet de bœuf, escalope de foie gras, sauce périgueux.",
      price: "56 €"
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80",
      category: "Dessert",
      title: "Soufflé au Chocolat",
      description: "Soufflé chaud, crème anglaise à la vanille de Tahiti.",
      price: "18 €"
    }
  ]

  return (
    <section className="menu-section" id="menu">
      <div className="container py-4 text-center">
        <span className="text-uppercase">Découvrez</span>
        <h2 className="section-title">Notre Menu</h2>
        <div className="row g-4">
          {menuItems.map(item => (
            <div key={item.id} className="col-md-4">
              <div className="card menu-card h-100">
                <img src={item.img} className="card-img-top" alt={item.title} />
                <div className="card-body text-start p-3">
                  <span className="badge badge-cat mb-2">{item.category}</span>
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-muted small">{item.description}</p>
                  <div className="price mt-2">{item.price}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu