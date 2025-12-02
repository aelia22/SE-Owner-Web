import React, {useState } from 'react';
import { Store } from 'lucide-react';

export default function BranchList ({branches }) {
        return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Branch List</h2>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center font-medium">
                    <Store className="w-4 h-4 mr-2" />
                    Add New Branch
                </button>
        </div>
        <div className="grid gap-4">
            {branches.map(branch => (
                <div key={branch.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-lg font-semibold text-gray-800">{branch.name}</h3>
                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                    branch.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                }`}>
                                    {branch.status}
                                </span>
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p> {branch.address}</p>
                                <p> {branch.contact}</p>
                                <p> {branch.admins} Admins, {branch.cashiers} Cashiers </p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button className="text-green-600 hover:text-green-700 px-3 py-1 border border-green-600 rounded hover:bg-green-50 font medium">
                                Edit
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>

    )

}