import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import Modal from '../components/Modal'

export default function Admin(){
  const [role, setRole] = useState(null)
  const [events, setEvents] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({title:'',description:'',date:'',time:'',image_url:''})

  // only access localStorage inside useEffect
  useEffect(()=>{
    const t = localStorage.getItem('token')
    if(t){
      try{
        const payload = JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))
        setRole(payload.role)
        if(payload.role !== 'admin'){
          window.location.href = '/'
          return
        }
      }catch(e){
        console.error(e)
      }
    } else {
      window.location.href = '/'
      return
    }
    fetchEvents()
  },[])

  function getAuthHeaders(){
    const t = localStorage.getItem('token')
    return t ? { 'Authorization': 'Bearer ' + t, 'Content-Type':'application/json' } : { 'Content-Type':'application/json' }
  }

  async function fetchEvents(){
    const res = await fetch('http://localhost:8000/events')
    const data = await res.json()
    setEvents(data || [])
  }

  function openNew(){ setEditing(null); setForm({title:'',description:'',date:'',time:'',image_url:''}); setOpen(true); }
  function openEdit(ev){ setEditing(ev); setForm({title:ev.title,description:ev.description||'',date:ev.date||'',time:ev.time||'',image_url:ev.image_url||''}); setOpen(true); }

  async function save(e){
    e.preventDefault()
    if(editing){
      await fetch('http://localhost:8000/events/'+editing.id, {method:'PUT', headers:getAuthHeaders(), body: JSON.stringify(form)})
    } else {
      await fetch('http://localhost:8000/events', {method:'POST', headers:getAuthHeaders(), body: JSON.stringify(form)})
    }
    setOpen(false)
    fetchEvents()
  }

  async function remove(id){
    if(!confirm('Delete this event?')) return
    await fetch('http://localhost:8000/events/'+id, {method:'DELETE', headers:getAuthHeaders()})
    fetchEvents()
  }

  if(role !== 'admin') return null // prevent SSR errors

  return (
    <div>
      <Navbar />
      <main className="container py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div>
            <button onClick={openNew} className="px-4 py-2 bg-blue-600 text-white rounded">Add Event</button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map(ev => (
            <div key={ev.id} className="bg-white p-4 rounded shadow flex">
              <div className="flex-1">
                <div className="font-semibold">{ev.title}</div>
                <div className="text-sm text-gray-500">{ev.date} · {ev.time}</div>
                <div className="mt-2 text-sm">{ev.description}</div>
              </div>
              <div className="ml-4 flex flex-col space-y-2">
                <button onClick={()=>openEdit(ev)} className="px-3 py-1 border rounded">Edit</button>
                <button onClick={()=>remove(ev.id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Modal open={open} title={editing ? 'Edit Event' : 'Create Event'} onClose={()=>setOpen(false)}>
        <form onSubmit={save} className="space-y-3">
          <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="w-full p-2 border rounded" />
          <input value={form.date} onChange={e=>setForm({...form,date:e.target.value})} placeholder="Date (YYYY-MM-DD)" className="w-full p-2 border rounded" />
          <input value={form.time} onChange={e=>setForm({...form,time:e.target.value})} placeholder="Time (e.g. 18:00)" className="w-full p-2 border rounded" />
          <input value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})} placeholder="Image URL" className="w-full p-2 border rounded" />
          <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full p-2 border rounded" />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={()=>setOpen(false)} className="px-3 py-1 border rounded">Cancel</button>
            <button className="px-4 py-2 bg-green-600 text-white rounded">{editing ? 'Save' : 'Create'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
