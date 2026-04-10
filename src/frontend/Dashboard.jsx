import React from 'react'
import { NavLink } from 'react-router'

const Dashboard = () => {
  return (
    <div>
        <header className="header_d p-4 bg-amber-300">
            <div className="container">
                <div className="header_d_wrapper">
                    <div className="branding_d">
                        <img src="/logo-df.svg" alt="" />
                    </div>
                </div>
            </div>
        </header>
        <div className="navigation_d bg-gray-500 fixed w-50 h-screen pt-4">
            <div className="container">
                <ul className="flex flex-col text-center text-white font-medium text-xl">
                    <li>
                        <NavLink to="/dashboard" end>
                            Header
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard" end>
                            Banner
                        </NavLink>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Dashboard