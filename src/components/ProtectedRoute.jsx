// components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
    const user = localStorage.getItem('user')

    if (!user) {
        // Kalau belum login, redirect ke halaman login
        return <Navigate to="/" replace />
    }

    return children
}

export default ProtectedRoute
