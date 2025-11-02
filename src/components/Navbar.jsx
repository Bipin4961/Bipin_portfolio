import React from 'react'

const NavLink = ({ href, children }) => (
  <a
    href={href}
    className="px-3 py-2 text-sm text-white hover:text-gray-200 hover:bg-white/10 rounded transition"
  >
    {children}
  </a>
)

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-800 via-indigo-700 to-sky-600 shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-semibold text-white">Bipin Yadav</div>
        <div className="flex items-center space-x-2">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#resume">Resume</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}
