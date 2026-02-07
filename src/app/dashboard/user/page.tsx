'use client';

import Link from 'next/link';
import { User, MapPin, Heart, Star, Compass, Settings, Zap, ArrowRight, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import HolographicCard from '@/components/ui/HolographicCard';

export default function UserDashboard() {
    return (
        <div className="min-h-screen bg-[#030712] text-white">
            {/* Cinematic Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fuchsia-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Header (Scout Profile) */}
                <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500" />
                        <div className="relative w-32 h-32 rounded-full bg-slate-900 border-4 border-slate-900 flex items-center justify-center overflow-hidden">
                            <User className="w-12 h-12 text-slate-400" />
                            {/* Mock avatar image could go here */}
                        </div>
                        <div className="absolute bottom-1 right-1 px-3 py-1 rounded-full bg-emerald-500 text-slate-900 text-xs font-bold border border-emerald-400 shadow-lg">
                            LEVEL 4
                        </div>
                    </div>

                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-4xl font-bold mb-2 flex items-center justify-center md:justify-start gap-3">
                            Scout Commander <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-400">Juan Dela Cruz</span>
                        </h1>
                        <p className="text-slate-400 text-lg mb-4"> Pampanga Explorer • 1,240 XP</p>

                        {/* XP Bar */}
                        <div className="w-full max-w-md h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "65%" }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-500 shadow-[0_0_10px_rgba(232,121,249,0.5)]"
                            />
                        </div>
                        <p className="text-xs text-slate-500 mt-2 text-right max-w-md">360 XP to Level 5</p>
                    </div>

                    <div className="flex gap-4">
                        <button className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 border border-white/5 transition-colors">
                            <Settings className="w-6 h-6 text-slate-400 hover:text-white" />
                        </button>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Actions */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Quick Action Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Link href="/add-place" className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-fuchsia-900/40 to-purple-900/40 border border-fuchsia-500/20 hover:border-fuchsia-500/50 transition-all">
                                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <Trophy className="w-24 h-24 text-fuchsia-500/20 -rotate-12" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-white mb-2">Claim a Territory</h3>
                                    <p className="text-slate-300 mb-6 max-w-[80%]">Add a missing place to the map and earn +500 XP immediately.</p>
                                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-fuchsia-500 text-white font-bold text-sm group-hover:bg-fuchsia-400 transition-colors">
                                        Start Quest <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </Link>

                            <Link href="/directory" className="group relative overflow-hidden rounded-3xl p-8 bg-slate-900/40 border border-white/10 hover:border-white/20 transition-all">
                                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <Compass className="w-24 h-24 text-emerald-500/20 rotate-12" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-white mb-2">Explore City</h3>
                                    <p className="text-slate-400 mb-6 max-w-[80%]">Find new hidden gems and write reviews to level up.</p>
                                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-sm border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                                        Open Map <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Recent Reviews / Activity */}
                        <div className="bg-slate-900/30 border border-white/5 rounded-3xl p-8 backdrop-blur-sm">
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Star className="w-5 h-5 text-amber-400" /> Recent Contributions
                            </h3>

                            <div className="flex overflow-x-auto pb-4 gap-4 snap-x scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-3 md:pb-0 md:overflow-visible">
                                {[
                                    { title: "Aling Lucing's Sisig", loc: "Angeles", rating: "5.0", ver: true, img: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?q=80&w=800" },
                                    { title: "Cafe Dia", loc: "Clark", rating: "4.8", ver: true, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800" },
                                    { title: "Unknown Spot", loc: "Magalang", rating: "3.5", ver: false, img: "https://images.unsplash.com/photo-1572177215152-32f247303126?q=80&w=800" }
                                ].map((item, i) => (
                                    <div key={i} className="snap-start shrink-0 w-[240px] h-[320px] md:w-auto">
                                        <HolographicCard
                                            title={item.title}
                                            subtitle={item.loc}
                                            rating={item.rating}
                                            image={item.img}
                                            isVerified={item.ver}
                                            href="#"
                                            className="w-full"
                                        />
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-6 py-3 text-sm font-bold text-slate-500 hover:text-white transition-colors">
                                View All Activity
                            </button>
                        </div>

                    </div>

                    {/* Sidebar Stats */}
                    <div className="space-y-8">
                        <div className="p-6 rounded-3xl bg-slate-900/50 border border-white/5 backdrop-blur-md">
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">Scout Stats</h3>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-3 text-slate-300">
                                        <MapPin className="w-5 h-5 text-fuchsia-400" /> Places Added
                                    </span>
                                    <span className="text-xl font-bold text-white">12</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-3 text-slate-300">
                                        <Heart className="w-5 h-5 text-pink-400" /> Favorites
                                    </span>
                                    <span className="text-xl font-bold text-white">48</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-3 text-slate-300">
                                        <Star className="w-5 h-5 text-amber-400" /> Reviews
                                    </span>
                                    <span className="text-xl font-bold text-white">85</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border border-indigo-500/20">
                            <div className="flex items-center gap-2 mb-4">
                                <Zap className="w-5 h-5 text-indigo-400" />
                                <span className="font-bold text-indigo-200">Daily Streak</span>
                            </div>
                            <div className="text-4xl font-bold text-white mb-2">5 Days</div>
                            <p className="text-sm text-indigo-300">Come back tomorrow to keep the flame alive!</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
