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
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Data Rekap Absensi</h1>
                <div className="flex gap-3">
                    <button
                        onClick={exportToExcel}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow transition"
                        aria-label="Export data absensi ke Excel"
                    >
                        Export Excel
                    </button>

                    <button
                        onClick={() => navigate("/absensi/tambah")}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow transition"
                        aria-label="Tambah data absensi"
                    >
                        Tambah Absensi
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto bg-white rounded shadow border border-gray-200">
                <table className="w-full table-auto text-sm border-collapse">
                    <thead className="bg-indigo-50">
                        <tr>
                            <th className="px-4 py-3 border border-gray-300 text-center w-12">#</th>
                            <th className="px-4 py-3 border border-gray-300 text-left min-w-[130px]">Tanggal</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-green-600 font-semibold">Hadir</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-yellow-600 font-semibold">Izin</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-red-600 font-semibold">Sakit</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-red-800 font-semibold">Alfa</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-blue-600 font-semibold">Dispen</th>
                            <th className="px-3 py-3 border border-gray-300 text-center text-purple-600 font-semibold">PKL</th>
                            <th className="px-4 py-3 border border-gray-300 text-center w-24">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={9} className="text-center py-6 text-gray-500 italic">
                                    Memuat data...
                                </td>
                            </tr>
                        ) : absensiRekap.length === 0 ? (
                            <tr>
                                <td colSpan={9} className="text-center py-6 text-gray-400 italic">
                                    Tidak ada data absensi
                                </td>
                            </tr>
                        ) : (
                            absensiRekap.map((item, index) => (
                                <tr
                                    key={item.tanggal}
                                    className="hover:bg-indigo-50 transition-colors cursor-pointer"
                                    onDoubleClick={() => navigate(`/absensi/detail/${item.tanggal.slice(0, 10)}`)}
                                    title="Double klik untuk lihat detail"
                                >
                                    <td className="px-4 py-2 border border-gray-300 text-center">{index + 1}</td>
                                    <td className="px-4 py-2 border border-gray-300">{item.tanggal}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.Hadir}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.Izin}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.Sakit}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.Alfa}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.Dispen}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">{item.PKL}</td>
                                    <td className="px-3 py-2 border border-gray-300 text-center">
                                        <div className="inline-flex items-center justify-center gap-x-4">
                                            <button
                                                onClick={() => navigate(`/absensi/edit/${item.tanggal}`)}
                                                className="w-8 h-8 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded shadow transition flex items-center justify-center"
                                                aria-label={`Edit absensi tanggal ${item.tanggal}`}
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                onClick={() => navigate(`/absensi/detail/${item.tanggal.slice(0, 10)}`)}
                                                className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded shadow transition flex items-center justify-center"
                                                aria-label={`Lihat detail absensi tanggal ${item.tanggal}`}
                                            >
                                                <Eye size={16} />
                                            </button>
                                        </div>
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
    const { data, error } = await supabase
        .from("absensi")
        .select("tanggal, status, siswa(id, nama, kelas)")
        .order("tanggal", { ascending: true })

    if (error) {
        console.error("Gagal ambil data absensi:", error.message)
        return
    }

    const { data: siswaList, error: errSiswa } = await supabase
        .from("siswa")
        .select("id, nama, kelas")
        .order("nama", { ascending: true })

    if (errSiswa) {
        console.error("Gagal ambil data siswa:", errSiswa.message)
        return
    }

    const tanggalSet = new Set()
    data.forEach((item) => {
        tanggalSet.add(item.tanggal)
    })
    const tanggalList = Array.from(tanggalSet).sort()

    const siswaMap = {}
    siswaList.forEach((s) => {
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

    data.forEach((entry) => {
        const s = siswaMap[entry.siswa.id]
        if (!s) return
        s.statusByTanggal[entry.tanggal] = entry.status

        s.total[entry.status] = (s.total[entry.status] || 0) + 1
    })

    const header = ["NO", "Nama", "Kelas", ...tanggalList, "Hadir", "Sakit", "Izin", "Alfa", "Dispen", "PKL"]

    const rows = siswaList.map((siswa, index) => {
        const dataSiswa = siswaMap[siswa.id]
        return [
            index + 1,
            dataSiswa.nama,
            dataSiswa.kelas,
            ...tanggalList.map((tgl) => dataSiswa.statusByTanggal[tgl] || "-"),
            dataSiswa.total.Hadir,
            dataSiswa.total.Sakit,
            dataSiswa.total.Izin,
            dataSiswa.total.Alfa,
            dataSiswa.total.Dispen,
            dataSiswa.total.PKL,
        ]
    })

    const wsData = [header, ...rows]
    const ws = XLSX.utils.aoa_to_sheet(wsData)

    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Rekap Absensi")
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" })
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), "Rekap_Absensi.xlsx")
}
