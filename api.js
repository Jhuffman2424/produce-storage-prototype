const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

export async function getAll(){
  const r = await fetch(`${API_BASE}/storage`)
  return r.json()
}

export async function getById(id){
  const r = await fetch(`${API_BASE}/storage/${id}`)
  return r.json()
}

export async function getTrends(){
  const r = await fetch(`${API_BASE}/storage/trends`)
  return r.json()
}

export async function postOutput(payload){
  const r = await fetch(`${API_BASE}/storage/output`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if(!r.ok){
    const e = await r.json().catch(()=>({ error:'Request failed'}))
    throw new Error(e.error || 'Request failed')
  }
  return r.json()
}

export async function putItem(id, fields){
  const r = await fetch(`${API_BASE}/storage/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields)
  })
  return r.json()
}

export async function getAlerts(){
  const r = await fetch(`${API_BASE}/alerts`)
  return r.json()
}
