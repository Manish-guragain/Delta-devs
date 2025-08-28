
import React from 'react'

export default function ProductCard({ product, onBuy }) {
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h4 style={{margin:0}}>{product.name}</h4>
        <span className="badge">Rs. {product.price}</span>
      </div>
      {product.image && (
        <img src={product.image} alt={product.name} style={{width:'100%',borderRadius:12,marginTop:8}}/>
      )}
      <p className="small">{product.description || 'No description'}</p>
      {onBuy && <button className="btn btn-primary" onClick={()=>onBuy(product)}>Buy</button>}
    </div>
  )
}
