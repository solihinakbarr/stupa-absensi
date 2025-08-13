import React, { useEffect, useState } from "react"
import { Pencil, Trash2, Plus, X } from "lucide-react"
import { supabase } from "../lib/supabase"

const Siswa = () => {
    const [siswaList, setSiswaList] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [form, setForm] = useState({ id: null, nama: "", kelas: "" })
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [selectedSiswaId, setSelectedSiswaId] = useState(null)

    useEffect(() => {
        fetchSiswa()
    }, [])

    const fetchSiswa = async () => {
        setLoading(true)
        const { data, error } = await supabase.from("siswa").select("*").order("nama")
        if (error) console.error(error)
        else setSiswaList(data)
        setLoading(false)
    }

    const openModal = (siswa = null) => {
        if (siswa) {
            setIsEdit(true)
            setForm({ id: siswa.id, nama: siswa.nama, kelas: siswa.kelas })
        } else {
            setIsEdit(false)
            setForm({ id: null, nama: "", kelas: "" })
        }
        setShowModal(true)
    }

    const handleFormChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async () => {
        if (!form.nama.trim() || !form.kelas.trim()) return alert("Nama dan kelas wajib diisi")

        if (isEdit) {
            await supabase.from("siswa").update({ nama: form.nama, kelas: form.kelas }).eq("id", form.id)
        } else {
            await supabase.from("siswa").insert({ nama: form.nama, kelas: form.kelas })
        }

        setShowModal(false)
        fetchSiswa()
    }

    const openDeleteModal = (id) => {
        setSelectedSiswaId(id)
        setShowConfirmModal(true)
    }

    const confirmDelete = async () => {
        await supabase.from("siswa").delete().eq("id", selectedSiswaId)
        setShowConfirmModal(false)
        setSelectedSiswaId(null)
        fetchSiswa()
    }

    return (
        <div className="max-w-7xl mx-auto p-4 text-sm md:text-[14px]">
            <div className="flex items-center justify-between mb-5">
                <h1 className="text-2xl font-semibold text-gray-800">Data Siswa</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow text-sm"
                    aria-label="Tambah Siswa"
                >
                    <Plus size={16} />
                    Tambah Siswa
                </button>
            </div>

            <div className="overflow-x-auto rounded shadow bg-white border border-gray-200">
                <table className="w-full table-auto text-sm border-collapse">
                    <thead className="bg-indigo-50">
                        <tr>
                            <th className="px-3 py-2 border border-gray-200 text-left font-semibold text-indigo-700 w-10">#</th>
                            <th className="px-3 py-2 border border-gray-200 text-left font-semibold text-indigo-700 min-w-[140px]">Nama</th>
                            <th className="px-3 py-2 border border-gray-200 text-left font-semibold text-indigo-700 min-w-[80px]">Kelas</th>
                            <th className="px-3 py-2 border border-gray-200 text-right font-semibold text-indigo-700 w-28">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={4} className="py-6 text-center text-gray-500 italic">
                                    Memuat data siswa...
                                </td>
                            </tr>
                        ) : siswaList.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="py-6 text-center text-gray-400 italic">
                                    Tidak ada data siswa.
                                </td>
                            </tr>
                        ) : (
                            siswaList.map((siswa, index) => (
                                <tr key={siswa.id} className="hover:bg-indigo-50 transition-colors">
                                    <td className="px-3 py-3 border border-gray-200">{index + 1}</td>
                                    <td className="px-3 py-3 border border-gray-200">{siswa.nama}</td>
                                    <td className="px-3 py-3 border border-gray-200">{siswa.kelas}</td>
                                    <td className="px-3 py-3 border border-gray-200 text-right">
                                        <div className="inline-flex gap-2">
                                            <button
                                                onClick={() => openModal(siswa)}
                                                className="w-8 h-8 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded flex items-center justify-center transition"
                                                aria-label={`Edit ${siswa.nama}`}
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                                onClick={() => openDeleteModal(siswa.id)}
                                                className="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded flex items-center justify-center transition"
                                                aria-label={`Hapus ${siswa.nama}`}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal Tambah/Edit */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 animate-fade-in-down">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-800">{isEdit ? "Edit" : "Tambah"} Siswa</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-500 hover:text-gray-700 transition"
                                aria-label="Tutup modal"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-700">Nama</label>
                                <input
                                    type="text"
                                    name="nama"
                                    value={form.nama}
                                    onChange={handleFormChange}
                                    className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:border-indigo-400 text-sm"
                                    placeholder="Nama lengkap"
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700">Kelas</label>
                                <input
                                    type="text"
                                    name="kelas"
                                    value={form.kelas}
                                    onChange={handleFormChange}
                                    className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:border-indigo-400 text-sm"
                                    placeholder="Contoh: 10A"
                                />
                            </div>
                            <div className="text-right pt-2">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded text-sm shadow transition"
                                >
                                    Simpan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Hapus */}
            {showConfirmModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-800">Konfirmasi Hapus</h2>
                            <button
                                onClick={() => setShowConfirmModal(false)}
                                className="text-gray-500 hover:text-gray-700 transition"
                                aria-label="Tutup modal"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">Apakah kamu yakin ingin menghapus siswa ini?</p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowConfirmModal(false)}
                                className="px-5 py-2 text-sm rounded bg-gray-200 hover:bg-gray-300 transition"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-5 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700 transition"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Animasi */}
            <style>{`
        .animate-fade-in-down {
          animation: fadeInDown 0.3s ease-out;
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    )
}

export default Siswa
