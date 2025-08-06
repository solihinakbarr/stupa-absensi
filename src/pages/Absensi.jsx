import React, { useEffect, useState } from "react"
import { Eye, Pencil } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"


const Absensi = () => {
    const [absensiRekap, setAbsensiRekap] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchRekapAbsensi()
    }, [])

    const fetchRekapAbsensi = async () => {
        setLoading(true)

        const { data, error } = await supabase
            .from("absensi")
            .select("tanggal, status")
            .order("tanggal", { ascending: false })

        if (error) {
            console.error("Gagal mengambil data absensi:", error.message)
            setLoading(false)
            return
        }

        // Rekap berdasarkan tanggal
        const rekapMap = {}

        data.forEach(({ tanggal, status }) => {
            if (!rekapMap[tanggal]) {
                rekapMap[tanggal] = {
                    tanggal,
                    Hadir: 0,
                    Izin: 0,
                    Sakit: 0,
                    Alfa: 0,
                    Dispen: 0,
                    PKL: 0,
                }
            }

            if (rekapMap[tanggal][status] !== undefined) {
                rekapMap[tanggal][status] += 1
            }
        })

        const result = Object.values(rekapMap)
        setAbsensiRekap(result)
        setLoading(false)
    }

    return (
        <div className="max-w-7xl mx-auto p-4">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-800">Data Rekap Absensi</h1>
                <div className="flex gap-2">
                    <button
                        className="bg-green-600 hover:bg-green-700 text-white px-2 py-2 text-xs rounded shadow"
                        onClick={exportToExcel}
                    >
                        Export Excel
                    </button>

                    <button
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-2 text-xs rounded shadow"
                        onClick={() => navigate("/absensi/tambah")}
                    >
                        Tambah Absensi
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto bg-white rounded shadow">
                <table className="w-full table-auto text-sm border border-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 border">#</th>
                            <th className="px-4 py-3 border text-left">Tanggal</th>
                            <th className="px-4 py-3 border text-center">Hadir</th>
                            <th className="px-4 py-3 border text-center">Izin</th>
                            <th className="px-4 py-3 border text-center">Sakit</th>
                            <th className="px-4 py-3 border text-center">Alfa</th>
                            <th className="px-4 py-3 border text-center">Dispen</th>
                            <th className="px-4 py-3 border text-center">PKL</th>
                            <th className="px-4 py-3 border text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="9" className="text-center py-4 text-gray-500">
                                    Memuat data...
                                </td>
                            </tr>
                        ) : absensiRekap.length === 0 ? (
                            <tr>
                                <td colSpan="9" className="text-center py-4 text-gray-500">
                                    Tidak ada data absensi
                                </td>
                            </tr>
                        ) : (
                            absensiRekap.map((item, index) => (
                                <tr key={item.tanggal} className="hover:bg-gray-50">
                                    <td className="px-4 py-2 border text-center">{index + 1}</td>
                                    <td className="px-4 py-2 border">{item.tanggal}</td>
                                    <td className="px-4 py-2 border text-center">{item.Hadir}</td>
                                    <td className="px-4 py-2 border text-center">{item.Izin}</td>
                                    <td className="px-4 py-2 border text-center">{item.Sakit}</td>
                                    <td className="px-4 py-2 border text-center">{item.Alfa}</td>
                                    <td className="px-4 py-2 border text-center">{item.Dispen}</td>
                                    <td className="px-4 py-2 border text-center">{item.PKL}</td>
                                    <td className="px-4 py-2 border text-center space-x-1">
                                        <button
                                            onClick={() => navigate(`/absensi/edit/${item.tanggal}`)}
                                            className="inline-flex items-center justify-center w-8 h-8 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded"
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            onClick={() =>
                                                navigate(`/absensi/detail/${item.tanggal.slice(0, 10)}`) // Format jadi 'YYYY-MM-DD'
                                            }
                                            className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded"
                                        >
                                            <Eye size={16} />
                                        </button>


                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Absensi

const exportToExcel = async () => {
    // Ambil data absensi beserta siswa
    const { data, error } = await supabase
        .from("absensi")
        .select("tanggal, status, siswa(id, nama, kelas)")
        .order("tanggal", { ascending: true })

    if (error) {
        console.error("Gagal ambil data absensi:", error.message)
        return
    }

    // Ambil semua siswa (untuk memastikan urutan dan siswa yang belum absen pun tercatat)
    const { data: siswaList, error: errSiswa } = await supabase
        .from("siswa")
        .select("id, nama, kelas")
        .order("nama", { ascending: true })

    if (errSiswa) {
        console.error("Gagal ambil data siswa:", errSiswa.message)
        return
    }

    // Ambil semua tanggal absensi unik
    const tanggalSet = new Set()
    data.forEach(item => {
        tanggalSet.add(item.tanggal)
    })
    const tanggalList = Array.from(tanggalSet).sort()

    // Siapkan mapping: { siswaId -> { nama, kelas, [tanggal]: status } }
    const siswaMap = {}
    siswaList.forEach(s => {
        siswaMap[s.id] = {
            nama: s.nama,
            kelas: s.kelas,
            statusByTanggal: {},
            total: {
                Hadir: 0,
                Sakit: 0,
                Izin: 0,
                Alfa: 0,
                Dispen: 0,
                PKL: 0,
            },
        }
    })

    data.forEach(entry => {
        const s = siswaMap[entry.siswa.id]
        if (!s) return
        s.statusByTanggal[entry.tanggal] = entry.status

        // Hitung total
        s.total[entry.status] = (s.total[entry.status] || 0) + 1
    })

    // Header
    const header = ["NO", "Nama", "Kelas", ...tanggalList, "Hadir", "Sakit", "Izin", "Alfa", "Dispen", "PKL"]

    // Data
    const rows = siswaList.map((siswa, index) => {
        const dataSiswa = siswaMap[siswa.id]
        return [
            index + 1,
            dataSiswa.nama,
            dataSiswa.kelas,
            ...tanggalList.map(tgl => dataSiswa.statusByTanggal[tgl] || "-"),
            dataSiswa.total.Hadir,
            dataSiswa.total.Sakit,
            dataSiswa.total.Izin,
            dataSiswa.total.Alfa,
            dataSiswa.total.Dispen,
            dataSiswa.total.PKL,
        ]
    })

    // Gabungkan ke worksheet
    const wsData = [header, ...rows]
    const ws = XLSX.utils.aoa_to_sheet(wsData)

    // Buat workbook dan export
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Rekap Absensi")
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" })
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), "Rekap_Absensi.xlsx")
}