
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

import Landing from './pages/Landing.jsx'
import Signup from './pages/Signup.jsx'
import MainPage from './pages/Main.jsx'
import BecomeSeller from './pages/BecomeSeller.jsx'
import SellerDashboard from './pages/SellerDashboard.jsx'
import SAdmin from './pages/s-admin.jsx'
import SubAdmin from './pages/sub-admin.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Landing /> },
      { path: 'signup', element: <Signup /> },
      { path: 'main', element: <MainPage /> },
      { path: 'become-seller', element: <BecomeSeller /> },
      { path: 'seller-dashboard', element: <SellerDashboard /> },
      { path: 's-admin', element: <SAdmin /> },
      { path: 'sub-admin', element: <SubAdmin /> },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
