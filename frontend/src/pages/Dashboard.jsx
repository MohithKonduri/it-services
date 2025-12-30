import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import DashboardDean from "./DashboardDean";
import DashboardHOD from "./DashboardHOD";
import DashboardAdmin from "./DashboardAdmin";
import Sidebar from "../components/Sidebar";
import { motion } from "framer-motion";
import { Bell, Search, Settings, HelpCircle } from "lucide-react";

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    if (!user) return (
        <div className="min-h-screen bg-[#030712] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#030712] relative overflow-hidden">
            {/* Background Glows */}
            <div className="fixed top-[-10%] right-[-5%] w-[30%] h-[30%] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] left-[20%] w-[30%] h-[30%] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>

            <Sidebar />

            <main className="flex-1 ml-72 p-10 relative z-10 transition-all duration-500">
                <motion.header
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-center mb-12"
                >
                    <div className="space-y-1">
                        <h1 className="text-3xl font-black text-white tracking-tight">
                            Systems <span className="text-blue-500">Intelligence</span>
                        </h1>
                        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Terminal Active: {user.name}
                            <span className="mx-2 text-slate-800">|</span>
                            Role: {user.role}
                            <span className="mx-2 text-slate-800">|</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] ${user.token === 'demo_token' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                                {user.token === 'demo_token' ? 'DEMO MODE' : 'DB CONNECTED'}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={16} />
                            <input
                                type="text"
                                placeholder="Search Infrastructure..."
                                className="bg-slate-900/50 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 p-1.5 rounded-xl">
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all relative">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#030712]"></span>
                            </button>
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <Settings size={20} />
                            </button>
                            <div className="w-px h-6 bg-slate-800 mx-1"></div>
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <HelpCircle size={20} />
                            </button>
                        </div>
                    </div>
                </motion.header>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {user.role === 'dean' && <DashboardDean />}
                    {user.role === 'hod' && <DashboardHOD />}
                    {user.role === 'admin' && <DashboardAdmin />}
                </motion.div>

                {/* Floating Branding Segment */}
                <div className="mt-20 pt-10 border-t border-slate-800/50 flex justify-between items-center text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
                    <div>© 2025 Institutional IT Management Ecosystem</div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-blue-500 transition-colors">Privacy Protocal</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Network Status</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Support API</a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
