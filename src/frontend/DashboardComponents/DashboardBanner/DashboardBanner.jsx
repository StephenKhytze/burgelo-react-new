import React from 'react'
import { NavLink } from 'react-router'
import DashboardBannerTable from './DashboardBannerTable'

const DashboardBanner = () => {
  return (    
    <div>
        <div className="flex flex-col">
            <header className="header_d p-4 bg-amber-300">
                <div className="container">
                    <div className="header_d_wrapper">
                        <div className="branding_d">
                            <img src="/logo-df.svg" alt="" />
                        </div>
                    </div>
                </div>
            </header>
            <div className="navigation_d bg-gray-500 fixed w-50 h-screen top-25">
                <div className="container">
                    <ul className="flex flex-col text-center text-white font-medium text-xl">
                        <li>
                            <NavLink to="/dashboard" end>
                                Header
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard/banner" end>
                                Banner
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="fixed left-75 top-30">
            <div className="flex justify-between align-center">
                <h2 className="text-2xl font-bold mb-5">
                    Banner Components
                </h2>
                <button className="bg-blue-500 text-white rounded-md h-10 px-10">Add</button>
            </div>
            <DashboardBannerTable />
        </div>
    </div>
  )
}

export default DashboardBanner