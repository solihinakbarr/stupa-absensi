import React, { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Link, useNavigate, useLocation } from "react-router-dom"

const Header = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    const toggleMenu = () => setMenuOpen(!menuOpen)
    const closeMenu = () => setMenuOpen(false)

    const handleLogout = () => {
        sessionStorage.removeItem("user")
        navigate("/")
    }

    // Tutup menu saat ganti route
    useEffect(() => {
        closeMenu()
    }, [location])

    const navLinks = [
        { name: "Homepage", to: "/dashboard" },
        { name: "Siswa", to: "/siswa" },
        { name: "Absensi", to: "/absensi" },
    ]

    return (
        <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo / App Name */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/dashboard")}>
                    <img src="/icons.jpg" alt="Logo" className="w-8 h-8 rounded-md shadow-md" />
                    <span className="text-white text-xl font-extrabold tracking-wide select-none">Stupa Absensi</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 font-semibold text-white text-sm">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`relative px-1 py-1 transition-colors duration-300 hover:text-yellow-300
                ${location.pathname === link.to
                                    ? "text-yellow-400 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-yellow-400"
                                    : ""
                                }
              `}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button
                        onClick={() => navigate("/profile")}
                        className="px-3 py-1 rounded-md bg-yellow-400 text-indigo-900 font-semibold hover:bg-yellow-300 transition"
                    >
                        Profile
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-3 py-1 rounded-md border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-indigo-900 transition"
                    >
                        Logout
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white hover:text-yellow-300 transition"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 overflow-hidden transition-max-height duration-300 ease-in-out ${menuOpen ? "max-h-96" : "max-h-0"
                    }`}
            >
                <nav className="flex flex-col p-4 space-y-3 font-semibold text-yellow-300">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            onClick={closeMenu}
                            className="hover:text-yellow-400 transition"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button
                        onClick={() => {
                            navigate("/profile")
                            closeMenu()
                        }}
                        className="px-3 py-2 rounded-md bg-yellow-400 text-indigo-900 font-semibold hover:bg-yellow-300 transition"
                    >
                        Profile
                    </button>
                    <button
                        onClick={() => {
                            handleLogout()
                            closeMenu()
                        }}
                        className="px-3 py-2 rounded-md border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-indigo-900 transition"
                    >
                        Logout
                    </button>
                </nav>
            </div>
        </header>
    )
}

export default Header
