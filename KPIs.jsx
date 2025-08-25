import React, { useMemo } from 'react'

export function KPIs({ items }){
  const total = useMemo(()=> items.reduce((a,b)=>a+b.quantity,0), [items])
  const soon = useMemo(()=> items.filter(i=>daysTo(i.expiresOn) <= 14).length, [items])
  const avgT = useMemo(()=> items.length ? Math.round(items.reduce((a,b)=>a+b.temperatureC,0)/items.length) : 0, [items])
  const active = items.length

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      <K label="Total Quantity" value={`${total.toLocaleString()} tons`} />
      <K label="Expiring ≤14d" value={soon} />
      <K label="Avg Temp" value={`${avgT}°C`} />
      <K label="Active Lots" value={active} />
    </div>
  )
}

function K({ label, value }){
  return (
    <div className="bg-bg border border-dashed border-gray-700 rounded-xl px-3 py-3 text-center">
      <div className="small">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  )
}

function daysTo(dateStr){
  const diff = (new Date(dateStr) - new Date())/86400000
  return Math.ceil(diff)
}
