import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import './RootLayout.css'

/**
 * RootLayout — envuelve todas las rutas hijas con Navbar y Footer.
 * Las rutas se renderizan a través de <Outlet />.
 */
const RootLayout: React.FC = () => (
  <div className="layout">
    <Navbar />

    <main className="layout__content">
      <Outlet />
    </main>

    <Footer />
  </div>
)

export default RootLayout
