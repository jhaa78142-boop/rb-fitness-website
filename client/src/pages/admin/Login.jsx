import React, { useState } from 'react'
import axios from 'axios'

export default function Login(){
  const [email,setEmail]=useState('admin@rbfitness.local')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState(null)

  const submit=async(e)=>{
    e.preventDefault();
    try{
      const r = await axios.post((import.meta.env.VITE_API_URL||'/api') + '/auth/login',{email,password});
      localStorage.setItem('admin_token', r.data.token);
      window.location.href='/admin';
    }catch(e){ setErr('Login failed') }
  }

  return (
    <div className="container py-12 max-w-md">
      <h1 className="text-2xl font-bold">Admin Login</h1>
      <form onSubmit={submit} className="mt-4 bg-gray-800 p-4 rounded">
        <label className="block">Email<input value={email} onChange={e=>setEmail(e.target.value)} className="w-full mt-1 p-2 bg-gray-900 border border-gray-700 rounded"/></label>
        <label className="block mt-2">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full mt-1 p-2 bg-gray-900 border border-gray-700 rounded"/></label>
        <button className="mt-4 bg-brand px-4 py-2 rounded">Login</button>
        {err && <div className="mt-2 text-red-400">{err}</div>}
      </form>
    </div>
  )
}
