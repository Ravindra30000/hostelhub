"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChefHat, Plus, Activity, Save } from "lucide-react";

export default function MessPage() {
  const [user, setUser] = useState<any>(null);
  const [mess, setMess] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [attendance, setAttendance] = useState({ present: 0, absent: 0 });

  // Weekly Menu local state
  const [menu, setMenu] = useState<{ [key: string]: string }>({
    Monday: "", Tuesday: "", Wednesday: "", Thursday: "", Friday: "", Saturday: "", Sunday: ""
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser(data.user);
        fetchMessData(data.user.id);
      }
    });
  }, []);

  const fetchMessData = async (userId: string) => {
    // Attempt to fetch the first mess for this owner
    let { data } = await supabase.from('mess').select('*').eq('owner_id', userId).single();
    
    // If no mess exists, create a default one (Simplification for MVP)
    if (!data) {
      const { data: newMess } = await supabase.from('mess').insert([{ owner_id: userId }]).select().single();
      data = newMess;
    }
    
    if (data) {
      setMess(data);
      if (data.weekly_menu) {
        // Convert array strings to comma separated for textarea/input if needed
        const formattedMenu = { ...menu };
        Object.keys(data.weekly_menu).forEach(day => {
          formattedMenu[day] = data.weekly_menu[day]?.join(", ") || "";
        });
        setMenu(formattedMenu);
      }
      fetchTodayAttendance(data.id);
    }
  };

  const fetchTodayAttendance = async (messId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('attendance')
      .select('*')
      .eq('mess_id', messId)
      .eq('date', today)
      .single();
    
    if (data) {
      setAttendance({ present: data.present_count, absent: data.absent_count });
    }
  };

  const handleSaveMenu = async () => {
    if (!mess) return;
    setLoading(true);
    
    // Convert comma separated to arrays
    const formattedData: any = {};
    Object.keys(menu).forEach(day => {
      formattedData[day] = menu[day].split(",").map(i => i.trim()).filter(i => i);
    });

    const { error } = await supabase
      .from('mess')
      .update({ weekly_menu: formattedData })
      .eq('id', mess.id);

    if (!error) alert("Menu updated beautifully!");
    setLoading(false);
  };

  const updateAttendance = async (type: 'present' | 'absent', increment: boolean) => {
    if (!mess) return;
    const today = new Date().toISOString().split('T')[0];
    
    let newPresent = attendance.present;
    let newAbsent = attendance.absent;

    if (type === 'present') newPresent = Math.max(0, newPresent + (increment ? 1 : -1));
    if (type === 'absent') newAbsent = Math.max(0, newAbsent + (increment ? 1 : -1));

    // Upsert the record for today
    const { error } = await supabase.from('attendance').upsert({
      mess_id: mess.id,
      date: today,
      present_count: newPresent,
      absent_count: newAbsent
    }, { onConflict: 'mess_id,date' });

    if (!error) setAttendance({ present: newPresent, absent: newAbsent });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Mess & Dining</h2>
          <p className="text-slate-500 text-sm">Configure your weekly menu and track daily attendance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Attendance Tracker */}
        <Card className="bg-white border-none shadow-sm rounded-2xl lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5 text-chart-2" />
              Today&apos;s Attendance
            </CardTitle>
            <CardDescription>{new Date().toLocaleDateString()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-green-50 rounded-xl p-4 flex justify-between items-center border border-green-100">
              <div>
                <p className="text-sm font-semibold text-green-700">Present (Eating)</p>
                <h3 className="text-3xl font-bold text-green-800">{attendance.present}</h3>
              </div>
              <div className="flex flex-col gap-2">
                <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-green-200 text-green-700" onClick={() => updateAttendance('present', true)}>+</Button>
                <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-green-200 text-green-700" onClick={() => updateAttendance('present', false)}>-</Button>
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-4 flex justify-between items-center border border-red-100">
              <div>
                <p className="text-sm font-semibold text-red-700">Absent (Skipping)</p>
                <h3 className="text-3xl font-bold text-red-800">{attendance.absent}</h3>
              </div>
              <div className="flex flex-col gap-2">
                <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-red-200 text-red-700" onClick={() => updateAttendance('absent', true)}>+</Button>
                <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-red-200 text-red-700" onClick={() => updateAttendance('absent', false)}>-</Button>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 text-center">Use these counts to accurately estimate food portions and reduce daily wastage.</p>
          </CardContent>
        </Card>

        {/* Weekly Menu Form */}
        <Card className="bg-white border-none shadow-sm rounded-2xl lg:col-span-2">
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
              <CardTitle className="text-lg">Weekly Menu Setup</CardTitle>
              <CardDescription>Enter dishes separated by commas</CardDescription>
            </div>
            <div className="p-2 bg-primary/10 rounded-xl text-primary"><ChefHat className="h-5 w-5" /></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                <div key={day} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <Label className="w-24 font-medium text-slate-700">{day}</Label>
                  <Input 
                    value={menu[day]} 
                    onChange={e => setMenu({...menu, [day]: e.target.value})}
                    placeholder="E.g. Rice, Dal, Mixed Veg, Chapati" 
                    className="flex-1 bg-slate-50/50"
                  />
                </div>
              ))}
              <div className="pt-4 flex justify-end">
                <Button onClick={handleSaveMenu} disabled={loading} className="rounded-full px-8 shadow-md shadow-primary/20">
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? "Saving..." : "Save Menu"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
