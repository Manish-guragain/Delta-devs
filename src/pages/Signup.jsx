import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Signup.css'

export default function Signup() {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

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
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Store user data in localStorage
      const userData = {
        name: formData.name,
        email: formData.email,
        dokoPoints: 0,
        isLoggedIn: true
      }
      localStorage.setItem('dokoUser', JSON.stringify(userData))
      
      alert(isLogin ? 'Logged in successfully!' : 'Account created successfully!')
      setFormData({ name: '', email: '', password: '' })
      
      // Redirect to main page
      navigate('/main')
    } catch {
      alert('Something went wrong. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-container">
        <header className="signup-header">
          <h1 className="signup-title">{isLogin ? 'Log In' : 'Sign Up'}</h1>
        </header>

        <form className="signup-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Name"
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
  )
}
