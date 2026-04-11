import React from 'react'
import { menuData } from './dashboarddata'
import Pills from '../../../partials/Pills'

const DashboardMenuTable = () => {
  return (
    <div>
        <table className="w-250">
            <thead>
                <th className="border-2 bg-amber-200" colSpan={1}>#</th>
                <th className="border-2 bg-amber-200" colSpan={1}>Image</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Name</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Category</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Price</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Description</th>                
                <th className="border-2 bg-amber-200" colSpan={2}>Status</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Action</th>
            </thead>
            <tbody>
                {menuData.map((menuD) => (
                    <tr>
                        <td className="border-2 text-center" colSpan={1}>{menuD.id}</td>
                        <td className="border-2 text-center" colSpan={1}>
                            <img className="max-w-20" src={`${menuD.image}`} alt="" />
                        </td>
                        <td className="border-2 text-center" colSpan={2}>{menuD.name}</td>
                        <td className="border-2 text-center" colSpan={2}>{menuD.category}</td>
                        <td className="border-2 text-center" colSpan={2}>{menuD.price}</td>
                        <td className="border-2 text-center" colSpan={2}>{menuD.description}</td>                        
                        <td className="border-2 text-center" colSpan={2}>
                            <Pills label={menuD.status} />
                        </td>
                        <td className="border-2 text-center" colSpan={2}>{menuD.status === "Active" ? "Edit | Archive" : "Restore | Delete" }</td>
                    </tr>                
                ))}                
            </tbody>
        </table>
    </div>
  )
}

export default DashboardMenuTable