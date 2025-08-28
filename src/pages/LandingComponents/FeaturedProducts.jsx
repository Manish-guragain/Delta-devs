import React from 'react'

const FeaturedProducts = () => {
  const products = [
    {
      title: "Teraditional doko",
      description: "",
      image: "./public/doko.jpg",
      price: "1200"
    },
    {
      title: "Khukuri",
      description: "",
      image: "./public/khukuri.jpg",
      price: "2500"
    },
    {
      title: "Thanka Painting",
      description: "",
      image: "./public/thankapainting.jpg",
      price: "1800"
    }
  ]

  return (
    <section className="featured-products-section">
      <div className="featured-products-container">
        <h2 className="featured-products-title">Featured Products</h2>
        
        <div className="featured-products-grid">
          {products.map((product, index) => (
            <div key={index} className="featured-product-card">
              <img 
                src={product.image} 
                alt={product.title}
                className="featured-product-image"
              />
              <div className="featured-product-content">
                <h3 className="featured-product-title">{product.title}</h3>
                <p className="featured-product-description">{product.description}</p>
                <div className="featured-product-footer">
                  <span className="featured-product-price">{product.price}</span>
                  <button className="btn-primary">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
