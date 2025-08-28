import React from 'react'

const Categories = () => {
  const categories = [
   /* {
      title: "Textiles",
      description: "Explore a rich collection of handcrafted textiles, showcasing traditional patterns and techniques.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
    },
    {
      title: "Ceramics",
      description: "Discover exquisite ceramic pieces, from decorative vases to functional pottery, each with unique cultural significance.",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=300&h=200&fit=crop"
    },
    {
      title: "Jewelry",
      description: "Browse elegant jewelry sets and individual pieces, featuring antique designs and fine craftsmanship.",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=200&fit=crop"
    },
    {
      title: "Antiques",
      description: "Find unique antique items, ranging from furniture to decorative objects, each with a story to tell.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
    }*/
  ]

  return (
    <section id="categories" className="categories-section">
      <div className="categories-container">
        <h2 className="categories-title">Categories</h2>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <img 
                src={category.image} 
                alt={category.title}
                className="category-image"
              />
              <div className="category-content">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-description">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
