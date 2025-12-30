import { useEffect, useState } from "react";
import api from "../api";
import StatCard from "../components/StatCard";
import { Server, Wrench, CheckSquare, Plus, Trash2, Edit2, ShieldAlert, Cpu, HardDrive, LayoutGrid, ListTodo } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DashboardAdmin = () => {
    const [systems, setSystems] = useState([]);
    const [approvedRequests, setApprovedRequests] = useState([]);
    const [view, setView] = useState('systems');
    const [showAddModal, setShowAddModal] = useState(false);
    const [newSystem, setNewSystem] = useState({ name: '', department: '', configuration: '', status: 'available' });

    useEffect(() => {
        fetchSystems();
        fetchApprovedRequests();
    }, []);

    const fetchSystems = async () => {
        try {
            const { data } = await api.get('/systems');
            setSystems(data);
        } catch (error) {
            setSystems([
                { id: 1, name: 'LAB-01-A', department: 'CS', configuration: 'i7/16GB/512GB', status: 'available' },
                { id: 2, name: 'LAB-02-B', department: 'IT', configuration: 'i5/8GB/256GB', status: 'maintenance' },
                { id: 3, name: 'STAFF-M1', department: 'CS', configuration: 'M1/16GB/1TB', status: 'available' }
            ]);
        }
    };

    const fetchApprovedRequests = async () => {
        try {
            const { data } = await api.get('/requests/approved');
            setApprovedRequests(data);
        } catch (error) {
            setApprovedRequests([
                { id: 1, request_type: 'repair', department: 'CS', description: 'Power supply failure', hod_name: 'Dr. Smith', admin_status: 'pending' },
                { id: 2, request_type: 'software', department: 'IT', description: 'Install VS Code', hod_name: 'Prof. Jane', admin_status: 'in_progress' }
            ]);
        }
    };

    const handleAddSystem = async (e) => {
        e.preventDefault();
        try {
            await api.post('/systems', newSystem);
            setShowAddModal(false);
            setNewSystem({ name: '', department: '', configuration: '', status: 'available' });
            fetchSystems();
        } catch (error) { setShowAddModal(false); }
    };

    const handleDeleteSystem = async (id) => {
        if (confirm("Confirm asset removal from core inventory?")) {
            try {
                await api.delete(`/systems/${id}`);
                fetchSystems();
            } catch (error) { console.error(error); }
        }
    };

    const handleRequestStatus = async (id, status) => {
        try {
            await api.put(`/requests/${id}/admin-status`, { status });
            fetchApprovedRequests();
        } catch (error) {
            const updated = approvedRequests.map(r => r.id === id ? { ...r, admin_status: status } : r);
            setApprovedRequests(updated);
        }
    };

    return (
        <div className="space-y-10 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard index={0} title="Global Inventory" value={systems.length} icon={Cpu} color="from-blue-600/80 to-blue-500/80" />
                <StatCard index={1} title="Service Queue" value={systems.filter(s => s.status === 'maintenance').length} icon={Wrench} color="from-red-600/80 to-orange-500/80" />
                <StatCard index={2} title="Work Allocation" value={approvedRequests.length} icon={ListTodo} color="from-indigo-600/80 to-purple-500/80" />
            </div>

            <div className="flex gap-4 bg-slate-900/40 p-1.5 rounded-2xl w-fit border border-slate-800">
                <button
                    onClick={() => setView('systems')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${view === 'systems' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-white'}`}
                >
                    <LayoutGrid size={16} /> Asset Vault
                </button>
                <button
                    onClick={() => setView('requests')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${view === 'requests' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-white'}`}
                >
                    <ListTodo size={16} /> Task Matrix
                </button>
            </div>

            <AnimatePresence mode="wait">
                {view === 'systems' ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="p-0.5 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent shadow-2xl"
                    >
                        <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] border border-white/5">
                            <div className="flex justify-between items-center mb-10">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-1">Infrastructure Control</h2>
                                    <p className="text-slate-500 text-sm">Managing core hardware across the institution</p>
                                </div>
                                <button
                                    onClick={() => setShowAddModal(true)}
                                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all active:scale-95"
                                >
                                    <Plus size={18} /> Provision Asset
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-800">
                                        <tr>
                                            <th className="pb-5 pl-4">Asset Code</th>
                                            <th className="pb-5">Division</th>
                                            <th className="pb-5">Configuration</th>
                                            <th className="pb-5">Status</th>
                                            <th className="pb-5 text-right pr-4">Operations</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-slate-300">
                                        {systems.map((sys, i) => (
                                            <tr key={sys.id} className="border-b border-slate-800/50 hover:bg-white/5 transition-all group">
                                                <td className="py-5 pl-4 flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800">
                                                        <Cpu size={16} className="text-blue-500/50 group-hover:text-blue-500" />
                                                    </div>
                                                    <span className="font-bold text-slate-200">{sys.name}</span>
                                                </td>
                                                <td className="py-5 text-sm font-bold text-blue-500/80">{sys.department}</td>
                                                <td className="py-5 text-sm font-medium text-slate-500">{sys.configuration}</td>
                                                <td className="py-5">
                                                    <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest border ${sys.status === 'available' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' :
                                                            sys.status === 'maintenance' ? 'bg-red-500/5 text-red-500 border-red-500/20' : 'bg-blue-500/5 text-blue-500 border-blue-500/20'
                                                        }`}>
                                                        {sys.status}
                                                    </span>
                                                </td>
                                                <td className="py-5 text-right pr-4">
                                                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="p-2 text-slate-500 hover:text-white transition-colors"><Edit2 size={16} /></button>
                                                        <button onClick={() => handleDeleteSystem(sys.id)} className="p-2 text-red-500/50 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {approvedRequests.map((req, i) => (
                            <motion.div
                                key={req.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-900/60 p-6 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group overflow-hidden relative"
                            >
                                <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-20 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="px-2 py-0.5 bg-blue-500/10 text-blue-500 text-[9px] font-black uppercase tracking-widest rounded mb-1 inline-block">
                                            Job Order #{req.id}
                                        </div>
                                        <h4 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{req.request_type.replace('_', ' ').toUpperCase()}</h4>
                                    </div>
                                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                                        <ShieldAlert size={18} className="text-orange-500" />
                                    </div>
                                </div>
                                <p className="text-slate-400 text-sm font-medium mb-6 line-clamp-2">{req.description}</p>
                                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-800/50">
                                    <span className="text-xs text-slate-500 font-bold italic">Source: {req.hod_name} ({req.department})</span>
                                    <select
                                        className="bg-[#030712] text-blue-400 text-[10px] font-black uppercase tracking-widest border border-slate-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500/20"
                                        value={req.admin_status}
                                        onChange={(e) => handleRequestStatus(req.id, e.target.value)}
                                    >
                                        <option value="pending">Queue</option>
                                        <option value="in_progress">Processing</option>
                                        <option value="completed">Deployed</option>
                                    </select>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Provision Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 bg-[#030712]/80 backdrop-blur-md flex items-center justify-center z-[60] p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-slate-900 p-10 rounded-[40px] w-full max-w-lg shadow-2xl border border-white/10"
                        >
                            <h3 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tight">Provision <span className="text-blue-500">Asset</span></h3>
                            <p className="text-slate-500 text-sm mb-10">Register new technical infrastructure unit</p>
                            <form onSubmit={handleAddSystem} className="space-y-5">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Asset ID</label>
                                        <input
                                            className="input-premium" placeholder="e.g. LAB-005"
                                            value={newSystem.name} onChange={e => setNewSystem({ ...newSystem, name: e.target.value })} required
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Division</label>
                                        <input
                                            className="input-premium" placeholder="e.g. CS"
                                            value={newSystem.department} onChange={e => setNewSystem({ ...newSystem, department: e.target.value })} required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Configuration Spec</label>
                                    <input
                                        className="input-premium" placeholder="e.g. i7 / 16GB / RTX 3060"
                                        value={newSystem.configuration} onChange={e => setNewSystem({ ...newSystem, configuration: e.target.value })} required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Initial Status</label>
                                    <select
                                        className="input-premium appearance-none bg-slate-950"
                                        value={newSystem.status} onChange={e => setNewSystem({ ...newSystem, status: e.target.value })}
                                    >
                                        <option value="available">Operational</option>
                                        <option value="in_use">Allocated</option>
                                        <option value="maintenance">Repair Mode</option>
                                    </select>
                                </div>

                                <div className="flex justify-end gap-3 mt-10">
                                    <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-3 text-slate-500 font-bold hover:text-white transition-colors">Cancel</button>
                                    <button type="submit" className="bg-blue-600 px-10 py-3 rounded-2xl text-white font-black uppercase tracking-widest text-xs hover:bg-blue-500 shadow-xl shadow-blue-500/20 active:scale-95 transition-all">
                                        Commit to Vault
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DashboardAdmin;
