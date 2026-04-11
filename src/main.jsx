import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './frontend/Home.jsx'
import Dashbord from './frontend/Dashboard.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import DashboardHeader from './frontend/DashboardComponents/DashboardHeader/DashboardHeader.jsx'
import DashboardBanner from './frontend/DashboardComponents/DashboardBanner/DashboardBanner.jsx'
import DashboardMenu from './frontend/DashboardComponents/DashboardMenu/DashboardMenu.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        {/* <Route path="/dashboard" element={<Dashbord />} /> */}
        <Route path="/dashboard" element={<DashboardHeader />} />
        <Route path="/dashboard/banner" element={<DashboardBanner />} />
        <Route path="/dashboard/menu" element={<DashboardMenu />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
