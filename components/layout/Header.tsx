import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md p-4 flex flex-col md:flex-row justify-between items-center">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="Logo" className="h-10" />
        <nav className="hidden md:flex gap-4 text-gray-700 text-sm">
          <a href="#">Rooms</a>
          <a href="#">Mansion</a>
          <a href="#">Countryside</a>
          <a href="#">Apartments</a>
        </nav>
      </div>

      <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-2 md:mt-0 items-center">
        <input
          type="text"
          placeholder="Search here..."
          className="border border-gray-300 rounded-md px-3 py-1 text-sm"
        />
        <button className="text-sm text-blue-600 hover:underline">Sign In</button>
        <button className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
          Sign Up
        </button>
      </div>
    </header>
  );
};

export default Header;
