import React, { useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, History, Users, Settings, LogOut } from 'lucide-react';

export default function Sidebar ({ sidebarOpen = true }) { // Add default value
    const navigate = useNavigate ();
    const location = useLocation ();

   const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', page: 'dashboard' },
        {icon: FileText, label: 'Reports', page: 'reports' },
        {icon: History, label: 'Logs & Records', page: 'logs' },
        {icon: Users, label: 'Branch & Employee', page: 'management' },
        {icon: Settings, label: 'Settings', page: 'settings' },
    ];

    return (
        <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white text-gray-800 flex flex-col shadow-lg transition-all duration-300`}>
            <div className="p-6 text-3xl font-extrabold text-center border-b border-gray-200">
                {sidebarOpen ? (
                    <div className="flex items-center">
                        <span className="text-3xl extrabold text-green-600">Food</span>
                        <span className="text-3xl extrabold text-gray-800">Paradise</span>
                    </div>
                ) : (
                    <div className="text-2xl font-bold text-green-600">FP</div>
                )}
            </div>
            <nav className="flex-1 py-4 space-y-2">
                {menuItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === `/${item.page}` || (location.pathname === '/' && item.page === 'dashboard');
                    return (
                        <button 
                        key={idx} 
                        onClick={() => navigate(item.page)}
                        className={`w-full flex items-center px-6 py-3 text-gray-700 hover:bg-green-50 transition-colors ${
                            isActive ? 'bg-green-50 border-green-600 text-green-600' : ''
                        }`}
                        >
                            <Icon className="w-5 h-5 mr-3" />
                            {sidebarOpen && <span className="ml-3 font-semibold">{item.label}</span>}
                        </button>
                    )
                })}
            </nav>
            <button className="flex items-center px-6 py-4 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors border-t border-gray-200">
                <LogOut className="w-5 h-5" />
                {sidebarOpen && <span className="ml-3 font-medium">Logout</span>}
            </button>
        </div>
    )
}