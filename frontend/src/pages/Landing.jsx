import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Server, Shield, Globe, Cpu, ChevronRight } from "lucide-react";

const Landing = () => {
    return (
        <div className="min-h-screen bg-[#030712] selection:bg-blue-500/30 overflow-hidden relative font-['Outfit']">
            <div className="absolute inset-0 animate-mesh opacity-40"></div>

            {/* Navbar */}
            <nav className="relative z-20 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg">
                        <Server className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-black text-white italic tracking-tighter">
                        TECH<span className="text-blue-500">ADMIN</span>
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-slate-400 font-semibold text-sm">
                    <a href="#" className="hover:text-white transition-colors">Features</a>
                    <a href="#" className="hover:text-white transition-colors">Infrastructure</a>
                    <a href="#" className="hover:text-white transition-colors">Security</a>
                    <Link to="/login" className="px-6 py-2.5 bg-white text-black rounded-full hover:bg-slate-200 transition-all font-bold">
                        Portal Login
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 pt-20 pb-32 px-8 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-full text-blue-500 text-xs font-black uppercase tracking-widest mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                        Version 2.0 Live
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
                        Manage Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">
                            IT Ecosystem.
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
                        The next generation of college infrastructure management. Secure,
                        intelligent, and lightning-fast asset tracking for modern institutions.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-4">
                        <Link to="/login" className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 shadow-2xl shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
                            Access Dashboard <ChevronRight size={20} />
                        </Link>
                        <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest border border-slate-800 hover:bg-slate-800 transition-all">
                            View Specs
                        </button>
                    </div>
                </motion.div>

                {/* Floating Components Preview */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {[
                        { icon: Shield, title: "Role Security", desc: "Granular access control for Dean, HOD, and Staff levels." },
                        { icon: Globe, title: "Asset Matrix", desc: "Real-time tracking of every system across the campus." },
                        { icon: Cpu, title: "Smart Logistics", desc: "Automated maintenance cycles and repair workflows." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            className="p-8 rounded-3xl bg-slate-900/30 border border-slate-800 hover:border-blue-500/30 transition-all"
                        >
                            <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center mb-6 border border-blue-500/20">
                                <item.icon className="text-blue-500" size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{item.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </main>

            <footer className="relative z-10 border-t border-slate-900 py-12 text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
                Institutional IT Infrastructure Matrix &copy; 2025
            </footer>
        </div>
    );
};

export default Landing;
