import React, { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const AbsensiTambah = () => {
    const [siswaList, setSiswaList] = useState([])
    const [tanggal, setTanggal] = useState("")
    const [statusMap, setStatusMap] = useState({})
    const navigate = useNavigate()

    useEffect(() => {
        fetchSiswa()
    }, [])

    const fetchSiswa = async () => {
        const { data, error } = await supabase.from("siswa").select("*")
        if (error) {
            console.error("Gagal ambil data siswa:", error.message)
            toast.error("Gagal mengambil data siswa")
        } else {
            setSiswaList(data)
            const defaultStatus = {}
            data.forEach((siswa) => {
                defaultStatus[siswa.id] = "Hadir"
            })
            setStatusMap(defaultStatus)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!tanggal) {
            toast.error("Tanggal wajib diisi")
            return
        }

        const absensiData = Object.entries(statusMap).map(([siswa_id, status]) => ({
            tanggal,
            siswa_id,
            status,
        }))

        const { error } = await supabase.from("absensi").insert(absensiData)

        if (error) {
            console.error("Gagal simpan absensi:", error.message)
            toast.error("Gagal menyimpan absensi")
        } else {
            toast.success("Absensi berhasil disimpan")
            setTimeout(() => navigate("/absensi"), 1500) // Delay biar toast sempat tampil
        }
    }

    return (
        <div className="max-w-7xl mx-auto p-4 mt-4 bg-white shadow rounded">
            <h1 className="text-xl font-bold mb-4">Tambah Absensi</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-1 text-sm font-medium">Tanggal</label>
                    <input
                        type="date"
                        value={tanggal}
                        onChange={(e) => setTanggal(e.target.value)}
                        required
                        className="w-full border px-3 py-2 rounded text-sm"
                    />
                </div>

                <div className="space-y-4">
                    {siswaList.map((siswa) => (
                        <div
                            key={siswa.id}
                            className="border p-3 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                        >
                            <div>
                                <p className="font-semibold">{siswa.nama}</p>
                                <p className="text-sm text-gray-500">Kelas {siswa.kelas}</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {["Hadir", "Izin", "Sakit", "Alfa", "Dispen", "PKL"].map((status) => (
                                    <label key={status} className="text-sm">
                                        <input
                                            type="radio"
                                            name={`status-${siswa.id}`}
                                            value={status}
                                            checked={statusMap[siswa.id] === status}
                                            onChange={() =>
                                                setStatusMap((prev) => ({
                                                    ...prev,
                                                    [siswa.id]: status,
                                                }))
                                            }
                                            className="mr-1"
                                        />
                                        {status}
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => navigate("/absensi")}
                        className="px-4 py-2 bg-gray-200 text-sm rounded hover:bg-gray-300"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                    >
                        Simpan Absensi
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AbsensiTambah
