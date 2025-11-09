// src/components/Header.jsx
import React from "react";

function Header({ theme, toggleTheme }) {
  return (
    <header className="flex justify-between items-center p-4 bg-blue-600 text-white shadow-md">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <button
        onClick={toggleTheme}
        className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200"
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </header>
  );
}

export default Header;
