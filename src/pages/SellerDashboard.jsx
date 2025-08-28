
import React, { useState, useRef } from 'react'
import ProductCard from '../components/ProductCard.jsx'

export default function SellerDashboard() {
  const seller = JSON.parse(localStorage.getItem('dokoSeller') || '{}')
  const [products, setProducts] = useState([])
  const nameRef = useRef()
  const priceRef = useRef()
  const descRef = useRef()
  const imgRef = useRef()

  const handleAdd = (e) => {
    e.preventDefault()
    const file = imgRef.current.files?.[0]
    const reader = new FileReader()
    reader.onload = () => {
      setProducts(prev => [
        ...prev,
        {
          id: Date.now(),
          name: nameRef.current.value,
          price: Number(priceRef.current.value || 0),
          description: descRef.current.value,
          image: reader.result
        }
      ])
      e.target.reset()
    }
    if (file) reader.readAsDataURL(file)
    else {
      setProducts(prev => [
        ...prev,
        {
          id: Date.now(),
          name: nameRef.current.value,
          price: Number(priceRef.current.value || 0),
          description: descRef.current.value,
          image: ''
        }
      ])
      e.target.reset()
    }
  }

  return (
    <div className="seller-dashboard-page">
      <div className="grid">
        <div className="card">
          <h2 style={{margin:'0 0 6px'}}>Seller Dashboard</h2>
          <div className="small">Store: <b>{seller.storeName || 'N/A'}</b> — Owner: {seller.owner || 'N/A'}</div>
        </div>

        <div className="card">
          <h3>Add a Product</h3>
          <form className="grid grid-2" onSubmit={handleAdd} style={{gap:12}}>
            <div>
              <label className="label">Product Name</label>
              <input className="input" ref={nameRef} required />
            </div>
            <div>
              <label className="label">Price (Rs.)</label>
              <input className="input" type="number" ref={priceRef} required />
            </div>
            <div className="grid" style={{gridTemplateColumns:'1fr'}}>
              <label className="label">Description</label>
              <textarea className="input" rows="3" ref={descRef}></textarea>
            </div>
            <div>
              <label className="label">Image</label>
              <input className="input" type="file" accept="image/*" ref={imgRef} />
            </div>
            <div className="row" style={{justifyContent:'flex-end', gridColumn:'1 / -1'}}>
              <button className="btn btn-primary">Upload Product</button>
            </div>
          </form>
        </div>

        <div className="grid grid-3">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  )
}
