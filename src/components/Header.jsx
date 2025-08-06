import React, { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

const Header = () => {
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const toggleMenu = () => setMenuOpen(!menuOpen)
    const closeMenu = () => setMenuOpen(false)

    const handleLogout = () => {
        localStorage.removeItem("user")
        navigate("/")
    }

    return (
        <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo / App Name */}
                <div className="flex items-center gap-2">
                    <img src="/icons.jpg" alt="Logo" className="w-6 h-6" />
                    <span className="text-lg font-bold text-indigo-600">Stupa Absensi</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-700 items-center">
                    <Link to="/dashboard" className="hover:text-indigo-600">Homepage</Link>
                    <Link to="/siswa" className="hover:text-indigo-600">Siswa</Link>
                    <Link to="/absensi" className="hover:text-indigo-600">Absensi</Link>
                    <button
                        onClick={() => navigate('/profile')}
                        className="text-sm text-gray-700 hover:text-indigo-600"
                    >
                        Profile
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-3 py-1 border border-red-400 text-red-500 rounded hover:bg-red-100 transition"
                    >
                        Logout
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-gray-700" onClick={toggleMenu}>
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-md border-t border-gray-200">
                    <nav className="flex flex-col p-4 space-y-3 text-sm font-medium text-gray-700">
                        <Link to="/dashboard" onClick={closeMenu} className="hover:text-indigo-600">Homepage</Link>
                        <Link to="/siswa" onClick={closeMenu} className="hover:text-indigo-600">Siswa</Link>
                        <Link to="/absensi" onClick={closeMenu} className="hover:text-indigo-600">Absensi</Link>
                        <button
                            onClick={() => {
                                handleLogout()
                                closeMenu()
                            }}
                            className="px-3 py-2 border border-red-400 text-red-500 rounded hover:bg-red-100 transition"
                        >
                            Logout
                        </button>
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Header
