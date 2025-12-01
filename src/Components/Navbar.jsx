import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="flex justify-between items-center lg:bg-red-700 md:bg-green-700 px-2 py-2 font-serif text-white border border-b-neutral-800 border-l-black border-r-black border-t-black relative">
      {/* Logo */}
      <a href="/" className="font-bold">Neche</a>

      {/* Desktop Menu */}
      <ul className="md:flex gap-4 font-semibold hidden">
        <li>Home</li>
        <li>Services</li>
        <li>Experiences</li>
        <li>Projects</li>
        <li>About</li>
        <li>FAQs</li>
      </ul>

      {/* Desktop Contact Button */}
      <button className="hidden md:flex bg-neutral-700 w-20 h-10 font-semibold animate-pulse rounded-sm hover:bg-cyan-700 transition duration-500">
        Contact
      </button>

      {/* Mobile Hamburger Icon */}
      <button 
        className="md:hidden text-3xl" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-neutral-800 text-white flex flex-col items-center gap-4 py-4 md:hidden">
          <a href="/">Home</a>
          <a href="/">Services</a>
          <a href="/">Experiences</a>
          <a href="/">Projects</a>
          <a href="/">About</a>
          <a href="/">FAQs</a>
          <button className="bg-neutral-700 w-24 h-10 font-semibold rounded-sm hover:bg-cyan-700 transition duration-500">
            Contact
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar