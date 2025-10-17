import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0 left-0">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo / Name */}
        <div className="text-2xl font-bold text-indigo-600">
          Lucky<span className="text-gray-800">.dev</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li><a href="#home" className="hover:text-indigo-600 transition">Home</a></li>
          <li><a href="#about" className="hover:text-indigo-600 transition">About</a></li>
          <li><a href="#projects" className="hover:text-indigo-600 transition">Projects</a></li>
          <li><a href="#skills" className="hover:text-indigo-600 transition">Skills</a></li>
          <li><a href="#contact" className="hover:text-indigo-600 transition">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-indigo-600 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col items-center space-y-4 py-4 font-medium">
            <li><a href="#home" className="hover:text-indigo-600" onClick={toggleMenu}>Home</a></li>
            <li><a href="#about" className="hover:text-indigo-600" onClick={toggleMenu}>About</a></li>
            <li><a href="#projects" className="hover:text-indigo-600" onClick={toggleMenu}>Projects</a></li>
            <li><a href="#skills" className="hover:text-indigo-600" onClick={toggleMenu}>Skills</a></li>
            <li><a href="#contact" className="hover:text-indigo-600" onClick={toggleMenu}>Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
