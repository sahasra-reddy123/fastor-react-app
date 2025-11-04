import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const loc = useLocation();
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/fastor-logo.png" alt="Fastor" className="h-8 w-8 object-contain" />
          <span className="font-semibold text-lg">Fastor</span>
        </Link>

        <nav className="text-sm text-gray-600">
          {loc.pathname !== '/login' && loc.pathname !== '/otp' && (
            <Link to="/list" className="mr-4 hover:text-indigo-600">Restaurants</Link>
          )}
          {localStorage.getItem('isAuthenticated') === 'true' ? (
            <button
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                localStorage.removeItem('mobile');
                window.location.href = '/login';
              }}
              className="text-red-500"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="hover:text-indigo-600">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
