import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function SubAdmin() {
  const navigate = useNavigate()

  const handleBackToAdmin = () => {
    navigate('/become-seller')
  }

  return (
    <div className="sub-admin-page">
      <div className="sub-admin-full-container">
        <div className="sub-admin-full-header">
          <h1>Sub Admin Dashboard</h1>
          <button className="btn btn-outline" onClick={handleBackToAdmin}>
            Back to Admin Page
          </button>
        </div>
        <div className="dashboard-full-container">
          <img 
            src="/dashboard.png" 
            alt="Sub Admin Dashboard" 
            className="dashboard-full-image"
          />
        </div>
      </div>
    </div>
  )
}
