
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function BecomeSeller() {
  const nav = useNavigate()
  const [form, setForm] = useState({
    storeName:'', owner:'', phone:'', address:'', pan:'', agree:false
  })
  
  const onChange = e => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type==='checkbox' ? checked : value }))
  }
  
  const onSubmit = e => {
    e.preventDefault()
    localStorage.setItem('dokoSeller', JSON.stringify(form))
    nav('/seller-dashboard')
  }

  const handleSAdminClick = () => {
    nav('/s-admin')
  }

  const handleSubAdminClick = () => {
    nav('/sub-admin')
  }

  // Check if form is filled
  const isFormFilled = form.storeName && form.owner && form.phone && form.address && form.agree

  return (
    <div className="become-seller-page">
      <div className="grid">
        <div className="card" style={{maxWidth:720}}>
          <h2>Become a Seller</h2>
          <p className="small">Fill the form to become Admin/Seller. After submitting, you will be redirected to the Seller Dashboard to upload products.</p>
          
          {isFormFilled && (
            <div className="admin-buttons-section">
              <div className="s-admin-section">
                <button className="btn btn-s-admin" onClick={handleSAdminClick}>
                  S-Admin Dashboard
                </button>
              </div>
              
            </div>
          )}
          
          <form className="grid" style={{gap:12}} onSubmit={onSubmit}>
            <div className="grid grid-2">
              <div>
                <label className="label">Store Name</label>
                <input className="input" name="storeName" required value={form.storeName} onChange={onChange}/>
              </div>
              <div>
                <label className="label">Owner</label>
                <input className="input" name="owner" required value={form.owner} onChange={onChange}/>
              </div>
            </div>
            <div className="grid grid-2">
              <div>
                <label className="label">Phone</label>
                <input className="input" name="phone" required value={form.phone} onChange={onChange}/>
              </div>
              <div>
                <label className="label">Address</label>
                <input className="input" name="address" required value={form.address} onChange={onChange}/>
              </div>
            </div>
            <div>
              <label className="label">PAN / VAT</label>
              <input className="input" name="pan" value={form.pan} onChange={onChange}/>
            </div>
            <label className="row">
              <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} required/>
              <span>I agree to Doko seller terms</span>
            </label>
            <div className="row" style={{justifyContent:'flex-end'}}>
              <button className="btn btn-outline" type="button" onClick={()=>nav(-1)}>Back</button>
              <button className="btn btn-primary">Submit & Continue</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
