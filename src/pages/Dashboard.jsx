import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

const Dashboard = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [siswaCount, setSiswaCount] = useState(0)
  const [statusCounts, setStatusCounts] = useState({
    hadir: 0,
    izin: 0,
    sakit: 0,
    alfa: 0,
    dispen: 0,
    pkl: 0
  })

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      navigate("/")
    } else {
      setUser(JSON.parse(storedUser))
      fetchData()
    }
  }, [])

  const fetchData = async () => {
    const { count: siswaCount } = await supabase
      .from("siswa")
      .select("*", { count: "exact", head: true })

    setSiswaCount(siswaCount || 0)

    const { data, error } = await supabase
      .from("absensi")
      .select("status", { count: "exact" })

    if (error) {
      console.error("Gagal ambil data absensi:", error.message)
      return
    }

    const counts = {
      hadir: 0,
      izin: 0,
      sakit: 0,
      alfa: 0,
      dispen: 0,
      pkl: 0
    }

    data.forEach((row) => {
      const status = row.status?.toLowerCase()
      if (status && counts[status] !== undefined) {
        counts[status] += 1
      }
    })

    setStatusCounts(counts)
  }

  const boxStyle = "bg-white rounded-lg shadow p-4 text-center"

  return (
    <div className="max-w-7xl mx-auto p-4">
      {user && (
        <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded mb-6 text-sm">
          ✅ Selamat datang, <strong>{user.nama}</strong>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-sm">
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Total Siswa</p>
          <p className="text-2xl font-bold text-indigo-600">{siswaCount}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Hadir</p>
          <p className="text-2xl font-bold text-green-600">{statusCounts.hadir}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Izin</p>
          <p className="text-2xl font-bold text-yellow-600">{statusCounts.izin}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Sakit</p>
          <p className="text-2xl font-bold text-red-500">{statusCounts.sakit}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Alfa</p>
          <p className="text-2xl font-bold text-red-700">{statusCounts.alfa}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">Dispen</p>
          <p className="text-2xl font-bold text-blue-500">{statusCounts.dispen}</p>
        </div>
        <div className={boxStyle}>
          <p className="text-gray-600 font-semibold">PKL</p>
          <p className="text-2xl font-bold text-purple-600">{statusCounts.pkl}</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
