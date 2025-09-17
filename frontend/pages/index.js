import Navbar from '../components/Navbar'
import EventCard from '../components/EventCard'
import { useEffect, useState } from 'react'

export default function Home(){
  const [events, setEvents] = useState([])
  useEffect(()=>{ fetchEvents(); },[])
  async function fetchEvents(){
    try{
      const res = await fetch('http://localhost:8000/events');
      const data = await res.json();
      setEvents(data || []);
    }catch(e){ console.error(e); }
  }
  return (
    <div>
      <Navbar />
      <main className="container py-8">
        <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>
        {events.length===0 ? (
          <div className="text-gray-500">No events yet. Admins can create events from the Admin panel.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map(ev => <EventCard key={ev.id} ev={ev} />)}
          </div>
        )}
      </main>
    </div>
  )
}
