import React from 'react'
import Header from './LandingComponents/Header.jsx'
import Hero from './LandingComponents/Hero'
import About from './LandingComponents/About'
import Categories from './LandingComponents/Categories'
import Contact from './LandingComponents/Contact'
import FeaturedProducts from './LandingComponents/FeaturedProducts'
import BrowseCollection from './LandingComponents/BrowseCollection'
import Footer from './LandingComponents/Footer'
import './Landing.css'

function Landing() {
  return (
    <div className="landing-page">
      <div className="landing-main">
        <Header />
        <main>
          <Hero />
          <Categories />
          <FeaturedProducts />
          <BrowseCollection />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Landing;
