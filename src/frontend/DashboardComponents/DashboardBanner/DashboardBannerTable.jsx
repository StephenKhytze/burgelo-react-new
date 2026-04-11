import React from 'react'

const DashboardBannerTable = () => {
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
                <tr>
                    <td className="border-2 text-center" colSpan={0.5}>1</td>
                    <td className="border-2 text-center" colSpan={2}>Kamote</td>
                    <td className="border-2 text-center" colSpan={2}>Cue</td>
                </tr>
                <tr>
                    <td className="border-2 text-center" colSpan={0.5}>2</td>
                    <td className="border-2 text-center" colSpan={2}>Banana</td>
                    <td className="border-2 text-center" colSpan={2}>Cue</td>
                </tr>
                <tr>
                    <td className="border-2 text-center" colSpan={0.5}>3</td>
                    <td className="border-2 text-center" colSpan={2}>Something</td>
                    <td className="border-2 text-center" colSpan={2}>Cue</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default DashboardBannerTable