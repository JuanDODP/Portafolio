import { createBrowserRouter } from 'react-router'
import RootLayout from '../components/layout/RootLayout'
import Home from '../pages/Home'
import Projects from '../pages/Projects'
import AetheraLabs from '../pages/AetheraLabs'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

/**
 * Data Router de React Router v7.
 *
 * Árbol de rutas:
 *   /               → Home
 *   /projects       → Projects
 *   /labs           → AetheraLabs
 *   /contact        → Contact
 *
 * errorElement captura rutas no encontradas y errores de carga.
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'projects',
        element: <Projects />,
      },
      {
        path: 'labs',
        element: <AetheraLabs />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
    ],
  },
])

export default router
