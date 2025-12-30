import { motion } from "framer-motion";

const StatCard = ({ title, value, icon: Icon, color, index = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="stats-card group"
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${color} shadow-2xl shadow-indigo-500/10 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="text-white" size={22} />
                </div>
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border border-slate-800 bg-slate-900"></div>
                    <div className="w-6 h-6 rounded-full border border-slate-800 bg-slate-800"></div>
                </div>
            </div>

            <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{title}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-black text-white">{value}</h3>
                    <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 rounded">+12%</span>
                </div>
            </div>

            {/* Decorative Background Icon */}
            <div className="absolute top-4 right-4 text-white/5 group-hover:text-white/10 transition-colors duration-500 pointer-events-none">
                <Icon size={80} />
            </div>
        </motion.div>
    );
};

export default StatCard;  
