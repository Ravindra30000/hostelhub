"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Users, PieChart, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });
  }, []);

  const stats = [
    { title: "Total Rooms", value: "142", trend: "+4%", icon: Building2, color: "text-primary", bg: "bg-primary/10" },
    { title: "Occupied Rooms", value: "98", trend: "+12%", icon: Users, color: "text-chart-2", bg: "bg-chart-2/10" },
    { title: "Mess Attendance", value: "85%", trend: "Stable", icon: PieChart, color: "text-chart-3", bg: "bg-chart-3/10" },
    { title: "New Requests", value: "12", trend: "+2 this week", icon: TrendingUp, color: "text-chart-4", bg: "bg-chart-4/10" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-chart-2 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2 relative z-10">Welcome back, Owner!</h2>
        <p className="text-primary-foreground/80 max-w-lg relative z-10">Here is what is happening with your properties today. You have 12 pending student requests to review.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend.includes('+') ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                    {stat.trend}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Blank area for charts later */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white rounded-2xl lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800">Occupancy Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center bg-slate-50/50 rounded-xl m-6 mt-0 border border-slate-100 border-dashed">
            <p className="text-slate-400 font-medium">Chart Visualization Coming Soon</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-white rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800">Recent Requests</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               <div className="text-center p-4">
                 <p className="text-sm font-medium text-slate-500 mb-2">View and manage all booking requests in the Requests tab.</p>
                 <Button asChild variant="outline" size="sm" className="rounded-full">
                     <a href="/dashboard/requests">Go to Requests</a>
                 </Button>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
