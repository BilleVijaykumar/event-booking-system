export default function EventCard({ev}){
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden">
      {ev.image_url ? (
        <img src={ev.image_url} alt={ev.title} className="w-full h-48 object-cover"/>
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">No image</div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{ev.title}</h3>
        <div className="text-sm text-gray-500">{ev.date} · {ev.time}</div>
        <p className="mt-2 text-sm text-gray-700">{ev.description}</p>
      </div>
    </div>
  )
}
