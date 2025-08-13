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
    pkl: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user")
    if (!storedUser) {
      navigate("/")
    } else {
      setUser(JSON.parse(storedUser))
      fetchData()
    }
  }, [navigate])

  const fetchData = async () => {
    setLoading(true)
    try {
      const { count: siswaCount } = await supabase
        .from("siswa")
        .select("*", { count: "exact", head: true })

      setSiswaCount(siswaCount || 0)

      const { data, error } = await supabase.from("absensi").select("status")

      if (error) throw error

      const counts = {
        hadir: 0,
        izin: 0,
        sakit: 0,
        alfa: 0,
        dispen: 0,
        pkl: 0,
      }

      data.forEach((row) => {
        const status = row.status?.toLowerCase()
        if (status && counts[status] !== undefined) {
          counts[status] += 1
        }
      })

      setStatusCounts(counts)
    } catch (err) {
      console.error("Gagal ambil data absensi:", err.message)
    } finally {
      setLoading(false)
    }
  }

  const boxClass =
    "bg-white rounded-lg shadow-md p-6 flex flex-col items-center justify-center transition-transform hover:scale-105 hover:shadow-xl cursor-pointer"

  const statusColors = {
    hadir: "text-green-600",
    izin: "text-yellow-500",
    sakit: "text-red-600",
    alfa: "text-red-800",
    dispen: "text-blue-500",
    pkl: "text-purple-600",
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {user && (
        <div className="mb-8 bg-gradient-to-r from-green-200 to-green-400 border border-green-400 text-green-900 px-5 py-3 rounded-lg shadow-md font-semibold text-center">
          ✅ Selamat datang, <span className="font-bold">{user.nama}</span>!
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-500">Memuat data...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-6">
          <div className={boxClass} onClick={() => navigate("/siswa")}>
            <p className="text-gray-600 font-semibold mb-2">Total Siswa</p>
            <p className="text-3xl font-extrabold text-indigo-600">{siswaCount}</p>
          </div>
          {Object.entries(statusCounts).map(([status, count]) => (
            <div
              key={status}
              className={boxClass}
              onClick={() => navigate("/absensi")}
              title={`Lihat daftar status ${status.charAt(0).toUpperCase() + status.slice(1)}`}
            >
              <p className="text-gray-600 font-semibold mb-2 capitalize">{status}</p>
              <p className={`text-3xl font-extrabold ${statusColors[status]}`}>
                {count}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
