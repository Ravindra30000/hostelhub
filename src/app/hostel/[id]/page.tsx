"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MapPin, ChefHat, CheckCircle2, BedDouble } from "lucide-react";

export default function HostelDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [hostel, setHostel] = useState<any>(null);
  const [mess, setMess] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [requestSent, setRequestSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    if (id) {
      fetchDetails(id as string);
    }
  }, [id]);

  const fetchDetails = async (hostelId: string) => {
    const { data: hData } = await supabase.from('hostels').select('*').eq('id', hostelId).single();
    if (hData) {
      setHostel(hData);
      // Fetch associated mess
      const { data: mData } = await supabase.from('mess').select('*').eq('owner_id', hData.owner_id).single();
      if (mData) setMess(mData);
    }
  };

  const handleBookingRequest = async () => {
    if (!user) {
      alert("Please login first to send a request.");
      router.push("/auth/login");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from('requests').insert([
      { student_id: user.id, hostel_id: hostel.id }
    ]);
    
    if (!error) {
      setRequestSent(true);
    } else {
      alert(error.message);
    }
    setLoading(false);
  };

  if (!hostel) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 py-10 animate-in fade-in duration-700">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="h-64 bg-slate-200 relative">
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           <Button variant="outline" className="absolute top-4 left-4 bg-white/20 backdrop-blur border-none hover:bg-white text-white hover:text-black" onClick={() => router.back()}>
             ← Back
           </Button>
           <div className="absolute bottom-6 left-6 text-white text-left">
             <h1 className="text-4xl font-extrabold mb-2">{hostel.name}</h1>
             <p className="flex items-center text-white/80"><MapPin className="h-4 w-4 mr-1" /> {hostel.location}</p>
           </div>
           <div className="absolute bottom-6 right-6 text-right">
             <p className="text-3xl font-extrabold text-white">${hostel.price}<span className="text-sm font-normal text-white/70">/mo</span></p>
           </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-xl font-bold flex items-center text-slate-800 mb-4"><BedDouble className="mr-2 text-primary h-5 w-5"/> Availability</h3>
              <div className="flex gap-4">
                <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl font-medium border border-green-100">{hostel.available_rooms} Rooms Left</div>
                <div className="bg-slate-50 text-slate-600 px-4 py-2 rounded-xl font-medium border border-slate-100">{hostel.total_rooms} Built</div>
              </div>
            </section>

            {mess && mess.weekly_menu && (
              <section>
                <h3 className="text-xl font-bold flex items-center text-slate-800 mb-4"><ChefHat className="mr-2 text-chart-4 h-5 w-5"/> Associated Mess Menu</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(mess.weekly_menu).map(([day, items]: any) => (
                    <div key={day} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{day}</p>
                      <p className="text-sm text-slate-700 font-medium">
                        {Array.isArray(items) && items.length > 0 ? items.join(", ") : "No menu set"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="md:col-span-1">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 sticky top-6">
              <h3 className="font-bold text-lg text-slate-900 mb-2">Interested?</h3>
              <p className="text-sm text-slate-600 mb-6">Send a booking request directly to the owner. They will review your application and get back to you immediately.</p>
              
              {requestSent ? (
                <div className="bg-green-100 text-green-800 p-4 rounded-xl flex flex-col items-center text-center font-medium shadow-sm animate-in zoom-in-95">
                  <CheckCircle2 className="h-8 w-8 mb-2 text-green-600" />
                  Your request has been sent successfully!
                </div>
              ) : (
                <Button 
                   className="w-full font-bold shadow-md shadow-primary/30 rounded-xl h-12" 
                   onClick={handleBookingRequest} 
                   disabled={loading || hostel.available_rooms <= 0}
                >
                  {loading ? "Sending out..." : hostel.available_rooms > 0 ? "Send Booking Request" : "Fully Booked"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
