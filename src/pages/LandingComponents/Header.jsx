import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLogin, setIsLogin] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Check if the user is logged in via backend session
    fetch('http://localhost:5000/profile', {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => {
        if (res.ok) setIsLoggedIn(true)
      })
  }, [])

  const handleSignupClick = () => {
    setShowLoginModal(true)
    setIsLogin(false)
  }

  const handleLoginClick = () => {
    setShowLoginModal(true)
    setIsLogin(true)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.password) newErrors.password = 'Password is required'
    if (!isLogin && !formData.name.trim()) newErrors.name = 'Name is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors)

    setIsSubmitting(true)
    try {
      const url = isLogin ? 'http://localhost:5000/login' : 'http://localhost:5000/signup'
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          password: formData.password
        })
      })
      const data = await res.json()

      if (res.ok) {
        alert(data.message)
        setIsLoggedIn(true)
        setShowLoginModal(false)
        setFormData({ name: '', email: '', password: '' })
        navigate('/main')
      } else {
        alert(data.message)
      }
    } catch {
      alert('Something went wrong. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = async () => {
    await fetch('http://localhost:5000/logout', {
      method: 'POST',
      credentials: 'include'
    })
    setIsLoggedIn(false)
    alert('Logged out')
  }

  const closeModal = () => {
    setShowLoginModal(false)
    setFormData({ name: '', email: '', password: '' })
    setErrors({})
  }

  return (
    <>
      <header className="landing-header"> <br />
        <nav className="landing-nav">
          <div className="nav-logo">
            <div className="logo-icon">
              <img src="doko_logo.png" alt="" />
            </div>
            <span className="logo-text">doko mart</span>
          </div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#categories" className="nav-link">Categories</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <div className="nav-actions">
            {!isLoggedIn ? (
              <>
                <button className="btn-login" onClick={handleLoginClick}>Login</button>
                <button className="btn-signup" onClick={handleSignupClick}>Sign Up</button>
              </>
            ) : (
              <button className="btn-signup" onClick={handleLogout}>Logout</button>
            )}
          </div>
        </nav>
        <br />
        <hr />
      </header>

      {/* Login/Signup Modal */}
      {showLoginModal && (
        <div className="login-modal-overlay" onClick={closeModal}>
          <div className="login-modal" onClick={e => e.stopPropagation()}>
            <div className="login-modal-header">
              <h2>{isLogin ? 'Log In' : 'Sign Up'}</h2>
              <button className="login-modal-close" onClick={closeModal}>×</button>
            </div>
            <form className="login-modal-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Username"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    disabled={isSubmitting}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>
              )}
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              <button type="submit" className="signup-button" disabled={isSubmitting}>
                {isSubmitting ? (isLogin ? 'Logging In...' : 'Creating Account...') : (isLogin ? 'Log In' : 'Sign Up')}
              </button>
              <p className="login-link">
                {isLogin ? (
                  <>Don't have an account? <button type="button" className="link-button" onClick={() => setIsLogin(false)}>Sign Up</button></>
                ) : (
                  <>Already have an account? <button type="button" className="link-button" onClick={() => setIsLogin(true)}>Log In</button></>
                )}
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Header
