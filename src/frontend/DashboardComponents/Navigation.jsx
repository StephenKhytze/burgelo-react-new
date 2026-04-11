import React from 'react'
import { NavLink } from 'react-router'

const Navigation = () => {
  return (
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
                <li>
                    <NavLink to="/dashboard/menu" end>
                        Menu
                    </NavLink>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Navigation