import React, { useEffect, useMemo, useState } from 'react'
import { getById, postOutput, putItem } from '../services/api.js'

export function DetailsPanel({ selectedId, onChanged }){
  const [item, setItem] = useState(null)
  const [outAmount, setOutAmount] = useState('')
  const [outDest, setOutDest] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(()=>{
    if(!selectedId) return
    ;(async () => {
      const res = await getById(selectedId)
      setItem(res.item || null)
    })()
  }, [selectedId])

  if(!item) return <p className="small">Select an item to see details, history, and record outputs.</p>

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">{item.name}</div>
          <div className="small">{item.storageType} • {item.category}</div>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={() => adjustQty(item, -10, setItem, onChanged)}>−10</button>
          <button className="btn-ghost" onClick={() => adjustQty(item, +10, setItem, onChanged)}>+10</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        <span className="badge">Qty: {item.quantity} {item.unit}</span>
        <span className="badge">Temp: {item.temperatureC}°C</span>
        <span className="badge">Expires: {item.expiresOn} ({daysTo(item.expiresOn)}d)</span>
      </div>

      <h3 className="mt-4 mb-2 text-sm font-semibold">Record Output</h3>
      <form className="flex flex-wrap gap-2" onSubmit={async (e)=>{
        e.preventDefault()
        setMsg('')
        const amt = parseInt(outAmount,10)
        if(!amt || amt<=0){ setMsg('Enter a valid amount.'); return }
        if(amt > item.quantity){ setMsg('Amount exceeds available quantity.'); return }
        const res = await postOutput({ id: item.id, amount: amt, destination: outDest })
        setItem(res.item)
        setOutAmount(''); setOutDest(''); setMsg('Recorded ✔')
        onChanged && onChanged()
      }}>
        <input className="input" placeholder="Amount" type="number" min="1" step="1" value={outAmount} onChange={e=>setOutAmount(e.target.value)} required />
        <input className="input" placeholder="Destination" value={outDest} onChange={e=>setOutDest(e.target.value)} required />
        <button className="btn">Record</button>
      </form>
      <div className="small mt-1">{msg}</div>

      <h3 className="mt-4 mb-2 text-sm font-semibold">Output History</h3>
      <ul className="divide-y divide-gray-800">
        {(item.outputs||[]).slice().reverse().map((o,idx)=>(
          <li key={idx} className="flex justify-between py-2 text-sm">
            <span>{o.date} → {o.destination}</span>
            <span>-{o.amount} {item.unit}</span>
          </li>
        ))}
        {!item.outputs?.length && <li className="small py-2">No outputs yet.</li>}
      </ul>

      <h3 className="mt-4 mb-2 text-sm font-semibold">Inventory History</h3>
      <ul className="divide-y divide-gray-800">
        {(item.history||[]).slice().reverse().map((h,idx)=>(
          <li key={idx} className="flex justify-between py-2 text-sm">
            <span>{h.date} — {h.note}</span>
            <span>{h.delta>0?'+':''}{h.delta} {item.unit}</span>
          </li>
        ))}
        {!item.history?.length && <li className="small py-2">No history.</li>}
      </ul>
    </div>
  )
}

function daysTo(dateStr){
  const diff = (new Date(dateStr) - new Date())/86400000
  return Math.ceil(diff)
}

async function adjustQty(item, delta, setItem, onChanged){
  const next = { ...item, quantity: Math.max(0, item.quantity + delta) }
  await putItem(item.id, { quantity: next.quantity })
  // For demo: add a synthetic history entry server-side; re-fetch
  const res = await getById(item.id)
  setItem(res.item)
  onChanged && onChanged()
}
