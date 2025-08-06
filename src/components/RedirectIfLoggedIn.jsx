// components/RedirectIfLoggedIn.jsx
import { Navigate } from 'react-router-dom'

const RedirectIfLoggedIn = ({ children }) => {
    const user = localStorage.getItem('user')

    if (user) {
        // Kalau sudah login, redirect ke dashboard
        return <Navigate to="/dashboard" replace />
    }

    return children
}

export default RedirectIfLoggedIn
