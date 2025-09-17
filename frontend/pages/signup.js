import { useState } from 'react'
import Navbar from '../components/Navbar'

export default function Signup(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [role,setRole]=useState('normal')
  const [msg,setMsg]=useState('')

  async function submit(e){
    e.preventDefault();
    const res = await fetch('http://localhost:8000/auth/signup', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({name,email,password,role})
    });
    if(res.ok){
      setMsg('Signup successful - please login');
      setName(''); setEmail(''); setPassword('');
    } else {
      const err = await res.json().catch(()=>null);
      setMsg(err?.detail || 'Signup failed');
    }
  }

  return (
    <div>
      <Navbar />
      <main className="container py-8">
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
          <form onSubmit={submit} className="space-y-3">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded" />
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded" />
            <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 border rounded">
              <option value="normal">Normal user</option>
              <option value="admin">Admin</option>
            </select>
            <button className="w-full py-2 bg-green-600 text-white rounded">Sign up</button>
          </form>
          <p className="mt-3 text-sm text-gray-600">{msg}</p>
        </div>
      </main>
    </div>
  )
}
