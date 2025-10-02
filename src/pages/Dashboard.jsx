import React from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FileText, Folder, Layers, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  // Example Data
  const loanData = [
    { name: "Jan", loans: 2 },
    { name: "Feb", loans: 4 },
    { name: "Mar", loans: 3 },
    { name: "Apr", loans: 6 },
  ];

  const categoryData = [
    { name: "PDFs", value: 2 },
    { name: "Misc", value: 2 },
    { name: "Loans", value: 2 },
    { name: "Users", value: 1 },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f97316"];

  return (
    <div className="p-6 space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Loans */}
        <Link
          to="/loans"
          className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg rounded-2xl p-6 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-blue-400/70 hover:shadow-xl"
        >
          <FileText className="w-10 h-10 mb-2 opacity-90 transform transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
          <h2 className="text-lg">Total Loans</h2>
          <p className="text-3xl font-bold">2</p>
        </Link>

        {/* PDFs */}
        <Link
          to="/documents"
          className="group bg-gradient-to-r from-green-400 to-green-600 text-white shadow-lg rounded-2xl p-6 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-green-400/70 hover:shadow-xl"
        >
          <Folder className="w-10 h-10 mb-2 opacity-90 transform transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
          <h2 className="text-lg">PDF Docs</h2>
          <p className="text-3xl font-bold">2</p>
        </Link>

        {/* Misc */}
        <Link
          to="/misc"
          className="group bg-gradient-to-r from-purple-400 to-purple-600 text-white shadow-lg rounded-2xl p-6 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-purple-400/70 hover:shadow-xl"
        >
          <Layers className="w-10 h-10 mb-2 opacity-90 transform transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
          <h2 className="text-lg">Misc</h2>
          <p className="text-3xl font-bold">2</p>
        </Link>

        {/* Users */}
        <Link
          to="/users"
          className="group bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-lg rounded-2xl p-6 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-orange-400/70 hover:shadow-xl"
        >
          <Users className="w-10 h-10 mb-2 opacity-90 transform transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
          <h2 className="text-lg">Active Users</h2>
          <p className="text-3xl font-bold">1</p>
        </Link>
      </div>



      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Loans Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={loanData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="loans" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Data Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
