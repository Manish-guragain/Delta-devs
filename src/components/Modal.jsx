
import React from 'react'

export default function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <div className="row" style={{justifyContent:'space-between'}}>
          <h3 style={{margin:0}}>{title}</h3>
          <button className="btn btn-outline" onClick={onClose}>Close</button>
        </div>
        <hr/>
        {children}
      </div>
    </div>
  )
}
