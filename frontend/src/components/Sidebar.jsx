import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Server,
    FileText,
    LogOut,
    Shield,
    Briefcase,
    ChevronRight
} from "lucide-react";

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const NavItem = ({ to, icon: Icon, label }) => (
        <Link
            to={to}
            className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden ${isActive(to)
                    ? "bg-blue-600/10 text-blue-400"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
        >
            {isActive(to) && (
                <motion.div
                    layoutId="active-pill"
                    className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"
                />
            )}
            <Icon size={20} className={`${isActive(to) ? "text-blue-500" : "group-hover:scale-110 group-hover:text-blue-400"} transition-all`} />
            <span className="font-semibold flex-1">{label}</span>
            <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${isActive(to) ? "opacity-100" : ""}`} />
        </Link>
    );

    return (
        <div className="w-72 bg-[#020617] border-r border-slate-800/50 flex flex-col h-screen fixed z-20 overflow-hidden">
            {/* Mesh Background for Sidebar */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>

            <div className="p-8 relative">
                <div className="flex items-center gap-3 mb-12">
                    <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
                        <Server size={24} className="text-white" />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white uppercase italic">
                        Tech<span className="text-blue-500">Admin</span>
                    </h1>
                </div>

                <div className="p-1 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 mb-8">
                    <div className="bg-slate-900/50 rounded-[14px] p-4 flex items-center gap-3">
                        <div className="relative">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-xl">
                                {user?.name?.[0]}
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900"></div>
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                            <p className="text-[10px] uppercase tracking-widest font-black text-blue-500/80">{user?.role}</p>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-2 relative">
                <div className="mb-4 px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Main Navigation</div>
                <NavItem to="/dashboard" icon={LayoutDashboard} label="Overview" />

                {user?.role === 'admin' && (
                    <NavItem to="/dashboard/systems" icon={Shield} label="System Inventory" />
                )}

                {user?.role === 'hod' && (
                    <NavItem to="/dashboard/my-systems" icon={Briefcase} label="Dept. Assets" />
                )}

                <NavItem to="/dashboard/requests" icon={FileText} label="Request Logs" />
            </nav>

            <div className="p-6 relative">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
                >
                    <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-semibold">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
