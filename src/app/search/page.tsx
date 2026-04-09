"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search as SearchIcon, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SearchPage() {
  const router = useRouter();
  const [hostels, setHostels] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchHostels();
  }, []);

  const fetchHostels = async () => {
    const { data } = await supabase.from('hostels').select('*');
    if (data) setHostels(data);
  };

  const filteredHostels = hostels.filter(h => 
    h.name.toLowerCase().includes(search.toLowerCase()) || 
    h.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 py-8 animate-in fade-in duration-700">
      
      <div className="w-full max-w-5xl mb-10 text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Find Your Stay</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Explore all available hostels and messes tailored for your campus experience.</p>
        
        <div className="relative max-w-2xl mx-auto mt-6 shadow-sm">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <Input 
            className="pl-12 h-14 rounded-full text-lg bg-white border-transparent shadow-sm focus-visible:ring-primary/20"
            placeholder="Search by name or location..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHostels.map(hostel => (
          <Card key={hostel.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-3xl overflow-hidden group">
            <div className="h-48 bg-slate-100/80 relative flex items-center justify-center">
              <ImageIcon className="h-10 w-10 text-slate-300" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur font-bold px-3 py-1.5 rounded-full text-slate-800 shadow-sm">
                ${hostel.price}/mo
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-slate-900 truncate mb-2">{hostel.name}</h3>
              <p className="text-slate-500 flex items-center text-sm mb-6">
                <MapPin className="h-4 w-4 mr-1 text-primary/70" /> {hostel.location}
              </p>
              
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl mb-4 border border-slate-100">
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Available</p>
                  <p className="text-lg font-extrabold text-green-600">{hostel.available_rooms}</p>
                </div>
                <div className="h-8 w-[1px] bg-slate-200"></div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Total</p>
                  <p className="text-lg font-extrabold text-slate-700">{hostel.total_rooms}</p>
                </div>
              </div>
              
              <Button asChild className="w-full rounded-xl h-11" variant="outline">
                <Link href={`/hostel/${hostel.id}`}>View Details</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}
