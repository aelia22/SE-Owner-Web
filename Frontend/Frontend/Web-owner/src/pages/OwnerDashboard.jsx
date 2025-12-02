import React, {useState} from 'react';
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function OwnerDashboard() {
  const dashboardData = {
    salesData: {
      today: 20000,
      weekly: 30000,
      monthly: 40000,
      yearly: 95000
    },
    branchPerformance: [
      { rank: 1, name: "Main Branch", sales: 45000, change: 12 },
      { rank: 2, name: "Downtown Branch", sales: 38000, change: -5 },
      { rank: 3, name: "Mall Branch", sales: 32000, change: 8 }
    ],
    topItems: [
      { name: "Spagetti", sold: 150, unit: "plates" },
      { name: "Burger", sold: 120, unit: "orders" },
      { name: "Halo-Halo", sold: 95, unit: "servings" }
    ],
    lowStockItems: [
      { item: "Beef Patty", branch: "Main", remaining: 5, threshold: 10, status: "Critical" },
      { item: "Lettuce", branch: "Downtown", remaining: 8, threshold: 15, status: "Low" }
    ],
    voidedTransactions: [
      { receipt: "RC-001", cashier: "John Doe", branch: "Main", reason: "Customer request", time: "10:30 AM" },
      { receipt: "RC-002", cashier: "Jane Smith", branch: "Downtown", reason: "Wrong order", time: "11:45 AM" }
    ],
    branches: [
      { id: 1, name: "Main Branch", location: "123 Main St", manager: "John Doe", status: "Active" },
      { id: 2, name: "Downtown Branch", location: "456 Downtown Ave", manager: "Jane Smith", status: "Active" }
    ],
    admins: [
      { id: 1, name: "Jane Smith", email: "jane@example.com", branch: "Main", status: "Active" },
      { id: 2, name: "Mike Johnson", email: "mike@example.com", branch: "Downtown", status: "Active" }
    ],
    cashiers: [
      { id: 1, name: "Bob Wilson", email: "bob@example.com", branch: "Main", status: "Active" },
      { id: 2, name: "Sarah Brown", email: "sarah@example.com", branch: "Downtown", status: "Active" }
    ]
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Header title="Owner Dashboard" />
        
        {/* Pass all data through Outlet context */}
        <Outlet context={dashboardData} />
      </div>
    </div>
  );
}