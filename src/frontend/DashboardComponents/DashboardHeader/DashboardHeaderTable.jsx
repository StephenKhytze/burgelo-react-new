import React from 'react'
import { headerData } from './dashboardheaderdata'
import Pills from '../../../partials/Pills'

const DashboardHeaderTable = () => {
  return (
    <div>        
        <table className="w-200">
            <thead>
                <th className="border-2 bg-amber-200" colSpan={0.5}>#</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Name</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Status</th>
                <th className="border-2 bg-amber-200" colSpan={2}>Action</th>
            </thead>
            <tbody>
                {headerData.map((headerD) => (
                    <tr>
                        <td className="border-2 text-center" colSpan={0.5}>{headerD.id}</td>
                        <td className="border-2 text-center" colSpan={2}>{headerD.description}</td>
                        <td className="border-2 text-center" colSpan={2}>
                            <Pills label={headerD.status} />
                        </td>
                        <td className="border-2 text-center" colSpan={2}>{headerD.status === "Active" ? "Edit | Archive" : "Restore | Delete" }</td>
                    </tr>                
                ))}                
            </tbody>
        </table>
    </div>
  )
}

export default DashboardHeaderTable