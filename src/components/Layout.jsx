import React, { useState } from "react"
import Header from "./Header"

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Main content */}
      <div className="flex-1 flex flex-col">

        <main className="flex-1 p-6">{children}</main>
      </div>

    </div>

  )
}

export default Layout
