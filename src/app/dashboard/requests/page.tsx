"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, XCircle, Clock } from "lucide-react";

export default function RequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Fetch hostels owned by this user
    const { data: hostels } = await supabase.from('hostels').select('id, name').eq('owner_id', user.id);
    if (!hostels || hostels.length === 0) {
      setLoading(false);
      return;
    }

    const hostelIds = hostels.map(h => h.id);
    const hostelMap: Record<string, string> = hostels.reduce((acc, h) => ({ ...acc, [h.id]: h.name }), {});

    // Fetch requests for those hostels
    const { data: requestsData } = await supabase
      .from('requests')
      .select('*')
      .in('hostel_id', hostelIds)
      .order('created_at', { ascending: false });

    if (requestsData) {
      // Map hostel names into the requests for display
      const enrichedRequests = requestsData.map(req => ({
        ...req,
        hostelName: hostelMap[req.hostel_id]
      }));
      setRequests(enrichedRequests);
    }
    setLoading(false);
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('requests')
      .update({ status: newStatus })
      .eq('id', id);
    
    if (!error) {
      setRequests(requests.map(r => r.id === id ? { ...r, status: newStatus } : r));
    } else {
      alert("Error updating request: " + error.message);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Student Requests</h2>
          <p className="text-slate-500 text-sm">Manage incoming booking requests for your properties.</p>
        </div>
      </div>

      <Card className="bg-white border-none shadow-sm rounded-2xl overflow-hidden">
        <CardHeader className="bg-slate-50 border-b border-slate-100">
          <CardTitle className="text-lg">All Requests</CardTitle>
          <CardDescription>Review and respond to pending booking inquiries.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading requests...</div>
          ) : requests.length === 0 ? (
            <div className="p-16 text-center flex flex-col items-center">
              <Users className="h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-bold text-slate-700">No requests yet</h3>
              <p className="text-slate-500 text-sm">When students request to book your rooms, they will appear here.</p>
            </div>
          ) : (
             <div className="divide-y divide-slate-100">
               {requests.map((req) => (
                 <div key={req.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                   <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                       S
                     </div>
                     <div>
                       <p className="text-sm font-bold text-slate-900 mb-1">
                         Student {req.student_id.substring(0, 6)}
                       </p>
                       <p className="text-xs font-medium text-slate-500">
                         Requested <span className="text-slate-800">{req.hostelName}</span>
                       </p>
                       <p className="text-xs text-slate-400 mt-1">
                         {new Date(req.created_at).toLocaleDateString()}
                       </p>
                     </div>
                   </div>
                   
                   <div className="flex items-center gap-3">
                     {req.status === 'pending' ? (
                       <>
                         <Button size="sm" onClick={() => handleUpdateStatus(req.id, 'accepted')} className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4 shadow-sm">
                           <CheckCircle className="h-4 w-4 mr-1" /> Accept
                         </Button>
                         <Button size="sm" variant="outline" onClick={() => handleUpdateStatus(req.id, 'rejected')} className="text-red-600 border-red-200 hover:bg-red-50 rounded-full px-4 text-xs font-bold">
                           <XCircle className="h-4 w-4 mr-1" /> Reject
                         </Button>
                       </>
                     ) : (
                       <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                         req.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                       }`}>
                         {req.status}
                       </span>
                     )}
                   </div>
                 </div>
               ))}
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
