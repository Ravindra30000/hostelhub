"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Plus, MapPin, DollarSign, Home, Image as ImageIcon } from "lucide-react";

export default function HostelsPage() {
  const [hostels, setHostels] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  // Form State
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [totalRooms, setTotalRooms] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser(data.user);
        fetchHostels(data.user.id);
      }
    });
  }, []);

  const fetchHostels = async (userId: string) => {
    const { data } = await supabase
      .from('hostels')
      .select('*')
      .eq('owner_id', userId);
    
    if (data) setHostels(data);
  };

  const handleAddHostel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase.from('hostels').insert([
      { 
        owner_id: user.id, 
        name, 
        location, 
        price: parseFloat(price), 
        total_rooms: parseInt(totalRooms),
        available_rooms: parseInt(totalRooms), // Initially all available
      }
    ]).select();

    if (error) {
      alert(error.message);
    } else if (data) {
      setHostels([...hostels, ...data]);
      setShowForm(false);
      // Reset form
      setName(""); setLocation(""); setPrice(""); setTotalRooms("");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">My Hostels</h2>
          <p className="text-slate-500 text-sm">Manage your properties and room availability.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="shadow-md shadow-primary/20 rounded-full">
          <Plus className="mr-2 h-4 w-4" /> {showForm ? "Cancel" : "Add Property"}
        </Button>
      </div>

      {/* Add Form (Toggled) */}
      {showForm && (
        <Card className="bg-white border-primary/20 shadow-lg shadow-primary/5 rounded-2xl animate-in slide-in-from-top-4 duration-500">
          <CardHeader>
            <CardTitle>Add New Property</CardTitle>
            <CardDescription>Enter the basic details for your hostel or mess to list it.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddHostel} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Property Name</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input className="pl-9" placeholder="Sunshine Boys Hostel" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input className="pl-9" placeholder="Sector 14, Main Road" value={location} onChange={e => setLocation(e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Monthly Price ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input className="pl-9" type="number" placeholder="250" value={price} onChange={e => setPrice(e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Total Rooms</Label>
                  <div className="relative">
                    <Home className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input className="pl-9" type="number" placeholder="40" value={totalRooms} onChange={e => setTotalRooms(e.target.value)} required />
                  </div>
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full md:w-auto">
                {loading ? "Saving..." : "Save Property"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hostels.length === 0 && !showForm && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 flex items-center justify-center rounded-full mb-4">
              <Building2 className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-700">No properties yet</h3>
            <p className="text-slate-500 text-sm mb-4">It looks like you havent added any hostels.</p>
            <Button variant="outline" onClick={() => setShowForm(true)}>Add your first property</Button>
          </div>
        )}

        {hostels.map(hostel => (
          <Card key={hostel.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl overflow-hidden group">
            <div className="h-40 bg-slate-100 relative flex items-center justify-center">
              {/* Placeholder for actual images */}
              <ImageIcon className="h-10 w-10 text-slate-300" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded-md text-slate-700">
                ${hostel.price}/mo
              </div>
            </div>
            <CardContent className="p-5">
              <h3 className="text-xl font-bold text-slate-900 truncate mb-1">{hostel.name}</h3>
              <p className="text-slate-500 flex items-center text-sm mb-4">
                <MapPin className="h-3 w-3 mr-1" /> {hostel.location}
              </p>
              
              <div className="flex gap-4 border-t border-slate-100 pt-4">
                <div className="flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Available</p>
                  <p className="text-lg font-bold text-green-600">{hostel.available_rooms}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Total</p>
                  <p className="text-lg font-bold text-slate-700">{hostel.total_rooms}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}
