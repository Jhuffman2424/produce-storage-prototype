import React from 'react'

export function InventoryList({ items, onSelect, selectedId }){
  if(!items.length) return <p className="small">No results.</p>
  return (
    <div>
      <div className="grid grid-cols-12 gap-2 px-2 py-1 small text-gray-400">
        <div className="col-span-3">Product</div>
        <div className="col-span-3">Storage</div>
        <div className="col-span-2">Qty</div>
        <div className="col-span-1">Temp</div>
        <div className="col-span-1">Status</div>
        <div className="col-span-2">Expires</div>
      </div>
      <div>
        {items.map(i => (
          <button key={i.id} onClick={()=>onSelect(i.id)}
            className={'w-full grid grid-cols-12 gap-2 px-2 py-2 rounded-xl text-left hover:bg-bg ' + (selectedId===i.id ? 'ring-1 ring-accent' : '')}>
            <div className="col-span-3"><span className="font-semibold">{i.name}</span> <span className="small">/ {i.category}</span></div>
            <div className="col-span-3">{i.storageType}</div>
            <div className="col-span-2">{i.quantity} {i.unit}</div>
            <div className="col-span-1">{i.temperatureC}°C</div>
            <div className="col-span-1"><span className={'badge ' + (daysTo(i.expiresOn) <= 14 ? 'badge-warn' : 'badge-ok')}>{i.status}</span></div>
            <div className="col-span-2">{i.expiresOn}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function daysTo(dateStr){
  const diff = (new Date(dateStr) - new Date())/86400000
  return Math.ceil(diff)
}
