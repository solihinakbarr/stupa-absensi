import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

const AbsensiDetail = () => {
    const { id } = useParams()
    const [data, setData] = useState(null)
    const [siswaList, setSiswaList] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchDetail()
    }, [])

    const fetchDetail = async () => {
        setLoading(true)

        const { data, error } = await supabase
            .from("absensi")
            .select("*, siswa(nama, kelas)")
            .eq("tanggal", id)
            .order("siswa_id", { ascending: true }) // urutkan manual saja

        if (error) {
            console.error("Gagal ambil detail absensi:", error.message)
        } else {
            setSiswaList(data)
        }

        setLoading(false)
    }


    return (
        <div className="max-w-7xl mx-auto mt-6 p-4 bg-white shadow rounded">
            <div className="mb-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">Detail Absensi - {id}</h1>
                <button
                    onClick={() => navigate("/absensi")}
                    className="bg-gray-200 px-4 py-2 rounded text-sm hover:bg-gray-300"
                >
                    Kembali
                </button>
            </div>

            {loading ? (
                <p className="text-center text-gray-500">Memuat data...</p>
            ) : siswaList.length === 0 ? (
                <p className="text-center text-gray-500">Tidak ada data absensi.</p>
            ) : (
                <table className="w-full border text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-3 py-2 text-left">Nama</th>
                            <th className="border px-3 py-2 text-left">Kelas</th>
                            <th className="border px-3 py-2 text-left">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {siswaList.map((item) => (
                            <tr key={item.id}>
                                <td className="border px-3 py-2">{item.siswa?.nama}</td>
                                <td className="border px-3 py-2">{item.siswa?.kelas}</td>
                                <td className="border px-3 py-2">{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default AbsensiDetail
