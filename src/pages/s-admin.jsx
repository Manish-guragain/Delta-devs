import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function SAdmin() {
  const navigate = useNavigate()

  const handleBackToAdmin = () => {
    navigate('/become-seller')
  }

  return (
    <div className="s-admin-page">
      <div className="s-admin-full-container">
        <div className="s-admin-full-header">
          <h1>S-Admin Dashboard</h1>
          <button className="btn btn-outline" onClick={handleBackToAdmin}>
            Back to Admin Page
          </button>
        </div>
        <div className="dashboard-full-container">
          <img 
            src="/dashboard.png" 
            alt="S-Admin Dashboard" 
            className="dashboard-full-image"
          />
        </div>
      </div>
    </div>
  )
}