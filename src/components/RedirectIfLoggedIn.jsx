import React from 'react'
import { Navigate } from 'react-router-dom'

const RedirectIfLoggedIn = ({ children }) => {
    const user = sessionStorage.getItem('user')
    if (user) {
        return <Navigate to="/dashboard" replace />
    }
    return children
}

export default RedirectIfLoggedIn
