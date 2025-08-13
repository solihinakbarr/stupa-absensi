import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"
import bcrypt from "bcryptjs"

const Profile = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState({
        id: "",
        nama: "",
        username: "",
        password: "",
    })

    useEffect(() => {
        const storedUser = JSON.parse(sessionStorage.getItem("user"))
        if (storedUser) {
            setUser({ ...storedUser, password: "" }) // kosongkan password saat pertama
        } else {
            navigate("/")
        }
    }, [])

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    const handleSave = async (e) => {
        e.preventDefault()

        const updates = {
            nama: user.nama,
            username: user.username,
        }

        // Jika password diisi, hash dulu
        if (user.password.trim() !== "") {
            const salt = bcrypt.genSaltSync(10)
            const hashedPassword = bcrypt.hashSync(user.password, salt)
            updates.password = hashedPassword
        }

        const { error } = await supabase
            .from("users")
            .update(updates)
            .eq("id", user.id)

        if (error) {
            alert("Gagal update: " + error.message)
        } else {
            alert("Berhasil update profil.")
            // Update localStorage user tanpa password
            const updatedUser = { ...user }
            delete updatedUser.password
            localStorage.setItem("user", JSON.stringify(updatedUser))
            navigate("/dashboard")
        }
    }

    return (
        <div className="max-w-xl mx-auto p-4 mt-4">
            <h2 className="text-xl font-bold mb-4">Edit Profil</h2>
            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Nama</label>
                    <input
                        name="nama"
                        value={user.nama}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Username</label>
                    <input
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Password Baru (opsional)</label>
                    <input
                        type="password"
                        name="password"
                        value={user.password}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        placeholder="Kosongkan jika tidak ingin mengubah"
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                    >
                        Simpan Perubahan
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Profile
