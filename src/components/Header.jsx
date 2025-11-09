// src/components/Header.jsx
import React from "react";
import viteLogo from "/vite.svg";

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800">
      <div className="flex items-center gap-2">
        <img src={viteLogo} className="w-8 h-8" alt="Vite logo" />
        <h1 className="font-bold text-lg text-gray-900 dark:text-gray-50">Dashboard</h1>
      </div>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </header>
  );
};

export default Header;
