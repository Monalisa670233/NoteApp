import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo / App Name */}
          <div className="text-xl font-bold tracking-wide">
            📝 NoteSync
          </div>

          {/* Menu */}
          <div className="flex space-x-6">
            <a
              href="#"
              className="hover:text-blue-400 transition duration-200"
            >
              Home
            </a>

            <a
              href="#"
              className="hover:text-blue-400 transition duration-200"
            >
              My Notes
            </a>

            <a
              href="#"
              className="hover:text-blue-400 transition duration-200"
            >
              Add Note
            </a>

            <a
              href="#"
              className="hover:text-blue-400 transition duration-200"
            >
              About
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;