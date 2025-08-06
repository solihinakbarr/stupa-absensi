import React, { useState } from 'react'
import { supabase } from '../lib/supabase'
import bcrypt from 'bcryptjs'

const RegisterPage = () => {
    const [nama, setNama] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('pelatih')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const handleRegister = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')

        if (!nama || !username || !password || !role) {
            setError('Semua field wajib diisi.')
            return
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Simpan ke Supabase
        const { error: insertError } = await supabase.from('users').insert([
            {
                nama,
                username,
                password: hashedPassword,
                role,
            },
        ])

        if (insertError) {
            setError('Gagal mendaftar. Username mungkin sudah digunakan.')
        } else {
            setMessage('Registrasi berhasil! Silakan login.')
            setNama('')
            setUsername('')
            setPassword('')
            setRole('pelatih')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 md:p-10">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-800">Daftar Akun</h2>
                    <p className="text-gray-500 mt-2">Silakan isi data Anda</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-5">
                    {error && <div className="text-red-600 bg-red-100 px-4 py-2 rounded">{error}</div>}
                    {message && <div className="text-green-600 bg-green-100 px-4 py-2 rounded">{message}</div>}

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nama</label>
                        <input
                            type="text"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg"
                        >
                            <option value="pelatih">Pelatih</option>
                            <option value="pembina">Pembina</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg shadow"
                    >
                        Daftar
                    </button>
                </form>
            </div>
        </div>
    )
}

export default RegisterPage
