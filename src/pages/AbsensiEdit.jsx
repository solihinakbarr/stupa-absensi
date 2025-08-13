import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import toast from "react-hot-toast";

const AbsensiEdit = () => {
    const { tanggal } = useParams();
    const [siswaList, setSiswaList] = useState([]);
    const [statusMap, setStatusMap] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);

        const { data: siswaData, error: siswaError } = await supabase
            .from("siswa")
            .select("*")
            .order("nama", { ascending: true });

        const { data: absensiData, error: absensiError } = await supabase
            .from("absensi")
            .select("*")
            .eq("tanggal", tanggal);

        if (siswaError || absensiError) {
            console.error("Gagal ambil data:", siswaError || absensiError);
            toast.error("Gagal memuat data");
            setLoading(false);
            return;
        }

        const initialStatus = {};
        siswaData.forEach((s) => {
            const record = absensiData.find((a) => a.siswa_id === s.id);
            initialStatus[s.id] = record ? record.status : "Hadir";
        });

        setSiswaList(siswaData);
        setStatusMap(initialStatus);
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = siswaList.map((siswa) => ({
            tanggal,
            siswa_id: siswa.id,
            status: statusMap[siswa.id],
        }));

        const { error } = await supabase
            .from("absensi")
            .upsert(payload, { onConflict: "tanggal,siswa_id" });

        if (error) {
            console.error("Gagal menyimpan absensi:", error);
            toast.error("❌ Gagal menyimpan absensi!");
            return;
        }

        toast.success("✅ Data absensi berhasil disimpan!");
        setTimeout(() => navigate("/absensi"), 1000); // delay biar toast sempat tampil
    };

    return (
        <div className="max-w-7xl mx-auto p-4 mt-4 bg-white shadow rounded">
            <h1 className="text-xl font-bold mb-4">Edit Absensi - {tanggal}</h1>

            {loading ? (
                <p>Memuat data...</p>
            ) : (
                <form onSubmit={handleSubmit}>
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
                                    {["Hadir", "Izin", "Sakit", "Alfa", "Dispen", "PKL"].map(
                                        (status) => (
                                            <label key={status} className="text-sm">
                                                <input
                                                    type="radio"
                                                    name={`status-${siswa.id}`}
                                                    value={status}
                                                    checked={statusMap[siswa.id] === status}
                                                    onChange={() =>
                                                        setStatusMap({ ...statusMap, [siswa.id]: status })
                                                    }
                                                    className="mr-1"
                                                />
                                                {status}
                                            </label>
                                        )
                                    )}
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
                            Simpan Perubahan
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default AbsensiEdit;
