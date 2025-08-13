import React from "react"
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"

import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import RedirectIfLoggedIn from './components/RedirectIfLoggedIn'

import Login from './pages/Login'
import Register from './pages/RegisterPage'
import Dashboard from "./pages/Dashboard"
import Siswa from "./pages/Siswa"
import Absensi from "./pages/Absensi"
import AbsensiTambah from "./pages/AbsensiTambah"
import AbsensiEdit from "./pages/AbsensiEdit"
import AbsensiDetail from "./pages/AbsensiDetail"
import Profile from './pages/Profile'

function Layout() {
  const location = useLocation()
  const isLoginOrRegister = location.pathname === "/" || location.pathname === "/register"

  return (
    <div className="flex flex-col min-h-screen">
      <Toaster position="top-right" />
      {/* Header hanya tampil jika bukan halaman login/register */}
      {!isLoginOrRegister && <Header />}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={
            <RedirectIfLoggedIn>
              <Login />
            </RedirectIfLoggedIn>
          } />
          <Route path="/register" element={
            <RedirectIfLoggedIn>
              <Register />
            </RedirectIfLoggedIn>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/siswa" element={
            <ProtectedRoute>
              <Siswa />
            </ProtectedRoute>
          } />
          <Route path="/absensi" element={
            <ProtectedRoute>
              <Absensi />
            </ProtectedRoute>
          } />
          <Route path="/absensi/tambah" element={
            <ProtectedRoute>
              <AbsensiTambah />
            </ProtectedRoute>
          } />
          <Route
            path="/absensi/edit/:tanggal"
            element={
              <ProtectedRoute>
                <AbsensiEdit />
              </ProtectedRoute>
            }
          />
          <Route path="/absensi/detail/:id" element={
            <ProtectedRoute>
              <AbsensiDetail />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={<Profile />} />

        </Routes>

      </div>

      {!isLoginOrRegister && (
        <footer className="w-full bg-white border-t border-gray-200 text-center text-sm text-gray-500 py-4 shadow">
          <strong>© 2025 Stupa ABSENSI | Dibuat oleh Saluyu DEV</strong>
        </footer>
      )}
    </div>
  )
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  )
}

export default App
