import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="bg-[#1a1d2e] border-b border-[#252840] sticky top-0 z-50">
      <div className="flex items-center px-5 py-3 gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="bg-[#e94560] rounded p-1.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-lg">Book Worm</span>
        </Link>

        {/* Nav links */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/orders" className="text-gray-400 hover:text-white transition-colors">My Orders</Link>
            <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">My Wishlist</span>
            <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">My Writers</span>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Cart + User */}
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-gray-300 hover:text-white p-1">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7 17h13v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 23 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            <div className="relative group">
              <button className="w-8 h-8 rounded-full bg-[#e94560] flex items-center justify-center text-white text-sm font-bold">
                {user?.name?.charAt(0) ?? 'U'}
              </button>
              <div className="absolute right-0 mt-1 w-44 bg-[#1a1d2e] border border-[#333652] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                <div className="px-4 py-2 border-b border-[#333652]">
                  <p className="text-xs text-gray-400">Signed in as</p>
                  <p className="text-sm text-white font-medium truncate">{user?.name}</p>
                </div>
                <Link to="/orders" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#252840]">My Orders</Link>
                <Link to="/catalogue" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#252840]">Catalogue</Link>
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="block w-full text-left px-4 py-2 text-sm text-[#e94560] hover:bg-[#252840]"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <Link to="/login" className="btn-primary text-sm py-1.5 px-4">Sign In</Link>
        )}
      </div>
    </nav>
  );
}
