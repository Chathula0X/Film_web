import React from 'react';
import { Menu, Search, User } from 'lucide-react';

function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between shadow-lg z-50">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 text-2xl font-bold">
        <span className="text-red-600">🎬</span>
        <span className="tracking-wide">MovieZone</span>
      </div>

      {/* Center: Links */}
      <ul className="hidden md:flex items-center gap-6 text-sm font-medium tracking-wide">
        <li className="hover:text-red-500 cursor-pointer transition">Home</li>
        <li className="hover:text-red-500 cursor-pointer transition">Movies</li>
        <li className="hover:text-red-500 cursor-pointer transition">Series</li>
        <li className="hover:text-red-500 cursor-pointer transition">My List</li>
      </ul>

      {/* Right: Search + Profile */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center bg-zinc-800 px-3 py-1 rounded-full text-sm">
          <Search size={16} className="text-zinc-400 mr-2" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none placeholder:text-zinc-400 text-white w-28"
          />
        </div>

        <User className="text-white cursor-pointer hover:text-red-500 transition" />
        <Menu className="md:hidden cursor-pointer" />
      </div>
    </nav>
  );
}

export default Navbar;
