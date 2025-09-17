import Link from 'next/link'
import { useEffect, useState } from 'react'

function decodeJWT(token) {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch (e) {
    return null;
  }
}

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const t = localStorage.getItem('token');
    const p = decodeJWT(t);
    if (p) setUser({ email: p.sub, role: p.role, name: p.name });
  }, []);

  function logout() {
    localStorage.removeItem('token');
    window.location.href = '/';
  }

  return (
    <nav className="bg-white shadow">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <Link href="/" className="font-bold text-xl">Eventify</Link>
          <Link href="/" className="text-sm text-gray-600">Events</Link>
          {user && user.role === 'admin' && (
            <Link href="/admin" className="text-sm text-gray-600">Admin</Link>
          )}
        </div>
        <div>
          {!user ? (
            <div className="space-x-3">
              <Link href="/login" className="px-3 py-1 border rounded">Login</Link>
              <Link href="/signup" className="px-3 py-1 bg-green-600 text-white rounded">Sign up</Link>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <div className="text-sm">
                <div className="font-medium">{user.name || user.email}</div>
                <div className="text-xs text-gray-500">{user.role}</div>
              </div>
              <button
                onClick={logout}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
