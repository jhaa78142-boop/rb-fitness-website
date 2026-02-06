import React, { useEffect, useState } from 'react'
import axios from 'axios'

function authHeaders(){
  const token = localStorage.getItem('admin_token');
  return token ? { headers: { Authorization: 'Bearer '+token } } : {}
}

export default function Dashboard(){
  const [leads, setLeads] = useState([])
  useEffect(()=>{
    axios.get((import.meta.env.VITE_API_URL||'/api') + '/leads', authHeaders()).then(r=>setLeads(r.data.leads)).catch(()=>{});
  },[])

  const update = async (id,status)=>{
    await axios.patch((import.meta.env.VITE_API_URL||'/api') + '/leads/'+id, { status }, authHeaders());
    setLeads(l=>l.map(x=>x._id===id?{...x,status}:x))
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <section className="mt-6">
        <h2 className="font-semibold">Leads</h2>
        <div className="mt-2 bg-gray-800 p-4 rounded">
          {leads.map(l=> (
            <div key={l._id} className="border-b border-gray-700 py-2">
              <div className="flex justify-between"><div>{l.name || '—'} • {l.phone}</div><div className="text-sm text-gray-400">{new Date(l.createdAt).toLocaleString()}</div></div>
              <div className="text-sm text-gray-300">{l.serviceInterest} — {l.status}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={()=>update(l._id,'Contacted')} className="px-2 py-1 bg-yellow-500 rounded">Contacted</button>
                <button onClick={()=>update(l._id,'Converted')} className="px-2 py-1 bg-green-600 rounded">Converted</button>
                <button onClick={()=>update(l._id,'Closed')} className="px-2 py-1 bg-red-600 rounded">Close</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
