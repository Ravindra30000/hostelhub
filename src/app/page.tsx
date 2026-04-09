import { Button } from "@/components/ui/button";
import { BedDouble, ChefHat, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background blobs for design aesthetic */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-accent rounded-full blur-3xl opacity-50 pointer-events-none" />

      <main className="z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider">Hostel & Mess Management System</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
          Find Your Perfect <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">Campus Stay</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
          A truly transparent and simplified way for students to discover hostels and for owners to manage rooms, meals, and bookings.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
          <Button size="lg" className="rounded-full shadow-lg shadow-primary/25 group font-medium" asChild>
            <Link href="/search">
              Browse Hostels 
              <BedDouble className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full font-medium" asChild>
            <Link href="/auth/login">
              Owner Sign In
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-20 w-full animate-in fade-in slide-in-from-bottom-5 duration-700 delay-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start text-left gap-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-primary/10 rounded-xl">
              <BedDouble className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Easy Room Discovery</h3>
              <p className="text-slate-500 text-sm">See real-time occupancy and actual photos of rooms.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start text-left gap-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-chart-4/10 rounded-xl">
              <ChefHat className="h-6 w-6 text-chart-4" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Smart Mess Tracking</h3>
              <p className="text-slate-500 text-sm">Check daily menus and manage attendance to save food.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
