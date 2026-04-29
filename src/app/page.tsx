"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { name: "Jan", revenue: 4000, profit: 2400 },
  { name: "Feb", revenue: 3000, profit: 1398 },
  { name: "Mar", revenue: 5000, profit: 3800 },
  { name: "Apr", revenue: 4780, profit: 3908 },
  { name: "May", revenue: 5890, profit: 4800 },
  { name: "Jun", revenue: 6390, profit: 3800 },
];

export default function Home() {
  const [currentClerkId, setCurrentClerkId] = useState("viewer_123");
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { checkRole(); }, [currentClerkId]);

  const checkRole = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("app_users").select("role").eq("clerk_id", currentClerkId).single();
    if (error) { setUserRole("error"); } else { setUserRole(data.role); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div>
          <h1 className="text-3xl font-bold">SaaS Analytics</h1>
          <p className="text-gray-400 mt-1">Enterprise Dashboard</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setCurrentClerkId("admin_123")} className={`px-4 py-2 rounded font-bold ${currentClerkId === "admin_123" ? "bg-[#00ff88] text-black" : "bg-gray-800 text-gray-400"}`}>Login as Admin</button>
          <button onClick={() => setCurrentClerkId("viewer_123")} className={`px-4 py-2 rounded font-bold ${currentClerkId === "viewer_123" ? "bg-[#00ff88] text-black" : "bg-gray-800 text-gray-400"}`}>Login as Viewer</button>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Fetching permissions from database...</p>
      ) : (
        <div className="mb-8 p-4 bg-gray-900 rounded-lg border border-gray-800 flex items-center gap-4">
          <span className="text-gray-400">Current Database Role:</span>
          <span className={`px-3 py-1 rounded text-sm font-bold ${userRole === 'admin' ? 'bg-green-900/50 text-green-400 border border-green-800' : 'bg-yellow-900/50 text-yellow-400 border border-yellow-800'}`}>
            {userRole?.toUpperCase()}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
          <h3 className="text-lg font-semibold mb-4">Revenue vs Profit</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#00ff88" strokeWidth={2} />
                <Line type="monotone" dataKey="profit" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800 flex items-center justify-center">
          <p className="text-gray-500">User Growth Chart Area</p>
        </div>
      </div>

      {userRole === "admin" && (
        <div className="bg-red-950/20 border border-red-900/50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-red-400 mb-4">🔒 Admin Only: Manage Users</h3>
          <p className="text-gray-400 mb-6">This entire section is hidden from Viewers because of database RBAC.</p>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-black p-4 rounded border border-gray-800">
              <div><p className="font-bold">Admin User</p><p className="text-sm text-gray-500">admin@aron.dev</p></div>
              <span className="bg-green-900/50 text-green-400 px-2 py-1 rounded text-sm">Admin</span>
            </div>
            <div className="flex justify-between items-center bg-black p-4 rounded border border-gray-800">
              <div><p className="font-bold">Viewer User</p><p className="text-sm text-gray-500">viewer@aron.dev</p></div>
              <button className="bg-red-900/50 text-red-400 px-3 py-1 rounded text-sm border border-red-800">Delete User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}