import { useState } from 'react'
import Navbar from '../components/Navbar'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')

  async function submit(e){
    e.preventDefault();
    const fd = new FormData();
    fd.append('username', email);
    fd.append('password', password);
    const res = await fetch('http://localhost:8000/auth/login', {method:'POST', body:fd});
    if(res.ok){
      const data = await res.json();
      localStorage.setItem('token', data.access_token);
      // extract role and name from token payload
      try{
        const payload = JSON.parse(atob(data.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
        const role = payload.role || 'normal';
        const name = payload.name || payload.sub;
        // store name separately for display
        localStorage.setItem('name', name);
        // redirect based on role
        if(role==='admin') window.location.href = '/admin';
        else window.location.href = '/';
      }catch(e){
        window.location.href = '/';
      }
    } else {
      setMsg('Login failed. Check credentials.');
    }
  }

  return (
    <div>
      <Navbar />
      <main className="container py-8">
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Login</h2>
          <form onSubmit={submit} className="space-y-3">
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded" />
            <button className="w-full py-2 bg-blue-600 text-white rounded">Login</button>
          </form>
          <p className="mt-3 text-sm text-red-500">{msg}</p>
        </div>
      </main>
    </div>
  )
}
