import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/main')
  }

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-badge">
          🏔️ Authentic Himalayan Crafts
        </div>
        
        <h1 className="hero-title">
          Discover & Share Cultural Treasures
        </h1>
        
        <p className="hero-subtitle">
          Explore a curated collection of traditional, antique, and cultural products from around the globe. Connect with artisans 
          and collectors who share your passion for heritage.
        </p>
        
        <button className="btn-primary" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </section>
  )
}

export default Hero
