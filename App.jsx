import React, { useEffect, useMemo, useState } from 'react'
import { InventoryList } from './components/InventoryList.jsx'
import { DetailsPanel } from './components/DetailsPanel.jsx'
import { KPIs } from './components/KPIs.jsx'
import { Trends } from './components/Trends.jsx'
import { Marketplace } from './Marketplace.jsx'
import { getAll, filterItems, getAlerts } from './services/api.js'

export default function App(){
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [storage, setStorage] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [tab, setTab] = useState('inventory')

  useEffect(()=>{
    (async () => {
      const res = await getAll()
      setItems(res.items || [])
      if (res.items && res.items[0]) setSelectedId(res.items[0].id)
      const al = await getAlerts()
      setAlerts(al.alerts || [])
    })()
  }, [])

  const categories = useMemo(()=> Array.from(new Set(items.map(i=>i.category))), [items])
  const storages = useMemo(()=> Array.from(new Set(items.map(i=>i.storageType))), [items])

  const filtered = useMemo(()=>{
    if(!query && !category && !storage) return items
    return items.filter(i => {
      const qok = !query || i.name.toLowerCase().includes(query.toLowerCase()) || i.storageType.toLowerCase().includes(query.toLowerCase())
      const cok = !category || i.category === category
      const sok = !storage || i.storageType === storage
      return qok && cok && sok
    })
  }, [items, query, category, storage])

  return (
    <div>
      <header className="sticky top-0 backdrop-blur bg-bg/80 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <h1 className="text-lg tracking-wide">Produce Storage</h1>
            <nav className="flex gap-1">
              {[['inventory','Inventory'],['marketplace','Marketplace ✦']].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`rounded-xl px-3 py-1.5 text-sm font-medium border transition-colors ${
                    tab === id
                      ? 'bg-accent text-gray-900 border-accent'
                      : 'bg-panel border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >{label}</button>
              ))}
            </nav>
          </div>
          {tab === 'inventory' && (
            <div className="flex items-center gap-2">
              <input className="input" placeholder="Search produce..." value={query} onChange={e=>setQuery(e.target.value)} />
              <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="input" value={storage} onChange={e=>setStorage(e.target.value)}>
                <option value="">All storage</option>
                {storages.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn-ghost" onClick={()=>{ setQuery(''); setCategory(''); setStorage(''); }}>Reset</button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === 'marketplace' ? (
          <Marketplace />
        ) : (
          <>
            <KPIs items={filtered} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 card">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base">Inventory</h2>
                  <div className="flex flex-wrap gap-2">
                    {alerts.map(a => (
                      <span key={a.id} className="badge badge-warn">{a.name} expiring in {a.expiresInDays}d</span>
                    ))}
                  </div>
                </div>
                <InventoryList items={filtered} onSelect={setSelectedId} selectedId={selectedId} />
              </div>
              <div className="card">
                <h2 className="text-base mb-2">Details</h2>
                <DetailsPanel selectedId={selectedId} onChanged={async () => {
                  const res = await getAll(); setItems(res.items || [])
                }} />
              </div>
            </div>

            <div className="card mt-4">
              <h2 className="text-base mb-2">Trends</h2>
              <Trends />
            </div>
          </>
        )}
      </main>
      <footer className="text-center text-sm text-gray-400 py-6">Demo prototype • React + Express • Mock data</footer>
    </div>
  )
}
