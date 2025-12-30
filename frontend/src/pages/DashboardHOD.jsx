import { useEffect, useState } from "react";
import api from "../api";
import StatCard from "../components/StatCard";
import { Server, Activity, Clock, Plus, Filter, MoreVertical, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DashboardHOD = () => {
    const [systems, setSystems] = useState([]);
    const [requests, setRequests] = useState([]);
    const [newRequest, setNewRequest] = useState({ type: 'new_system', description: '' });
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchMySystems();
        fetchMyRequests();
    }, []);

    const fetchMySystems = async () => {
        try {
            const { data } = await api.get('/systems/my-dept');
            setSystems(data);
        } catch (error) {
            setSystems([
                { id: 1, name: 'CS-LAB1-01', configuration: 'i7, 16GB RAM', status: 'available' },
                { id: 2, name: 'CS-LAB1-02', configuration: 'i5, 8GB RAM', status: 'in_use' },
                { id: 3, name: 'CS-LAB1-03', configuration: 'i5, 8GB RAM', status: 'maintenance' },
                { id: 4, name: 'CS-STAFF-01', configuration: 'MacBook M2', status: 'in_use' }
            ]);
        }
    };

    const fetchMyRequests = async () => {
        try {
            const { data } = await api.get('/requests/my-requests');
            setRequests(data);
        } catch (error) {
            setRequests([
                { id: 1, request_type: 'repair', description: 'Keyboard issue in Lab 1', dean_status: 'pending', admin_status: 'pending' },
                { id: 2, request_type: 'software', description: 'Photoshop Installation', dean_status: 'approved', admin_status: 'in_progress' }
            ]);
        }
    };

    const handleSubmitRequest = async (e) => {
        e.preventDefault();
        try {
            const formattedDescription = `Lab: ${newRequest.labNo}${newRequest.systemCount ? ` | Systems: ${newRequest.systemCount}` : ''} | Info: ${newRequest.description || 'N/A'}`;
            await api.post('/requests', {
                ...newRequest,
                description: formattedDescription
            });
            setShowModal(false);
            setNewRequest({ type: 'new_system', description: '', systemCount: '', labNo: '' });
            fetchMyRequests();
        } catch (error) {
            setShowModal(false);
            console.error(error);
        }
    };

    const availableSystems = systems.filter(s => s.status === 'available' || s.status === 'in_use').length;

    return (
        <div className="space-y-10 animate-fade-in-up">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                <StatCard index={0} title="Assigned Assets" value={systems.length} icon={Server} color="from-blue-600 to-blue-400" />
                <StatCard index={1} title="Operation Ready" value={availableSystems} icon={Activity} color="from-emerald-600 to-emerald-400" />
                <StatCard index={2} title="Active Requests" value={requests.filter(r => r.dean_status === 'pending').length} icon={Clock} color="from-orange-600 to-amber-400" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Systems List */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-3 p-0.5 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent shadow-2xl"
                >
                    <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] border border-white/5">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">Asset Inventory</h2>
                                <p className="text-slate-500 text-sm">Real-time status of your department resources</p>
                            </div>
                            <div className="flex gap-3">
                                <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all">
                                    <Filter size={18} />
                                </button>
                                <button
                                    onClick={() => setShowModal(true)}
                                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
                                >
                                    <Plus size={18} /> Raise Request
                                </button>
                            </div>
                        </div>

                        <div className="overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-800">
                                    <tr>
                                        <th className="pb-5 pl-4">System Identity</th>
                                        <th className="pb-5">Configuration Spec</th>
                                        <th className="pb-5">Status Unit</th>
                                        <th className="pb-5 text-right pr-4">Commands</th>
                                    </tr>
                                </thead>
                                <tbody className="text-slate-300">
                                    {systems.map((sys, i) => (
                                        <motion.tr
                                            key={sys.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 + (i * 0.05) }}
                                            className="border-b border-slate-800/50 hover:bg-white/5 transition-all group"
                                        >
                                            <td className="py-5 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:border-blue-500/30 transition-colors">
                                                        <Server size={18} className="text-slate-500 group-hover:text-blue-500" />
                                                    </div>
                                                    <span className="font-bold text-slate-200">{sys.name}</span>
                                                </div>
                                            </td>
                                            <td className="py-5 text-sm font-medium text-slate-500 group-hover:text-slate-300 transition-colors">{sys.configuration}</td>
                                            <td className="py-5">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${sys.status === 'available' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' :
                                                    sys.status === 'in_use' ? 'bg-blue-500/5 text-blue-500 border-blue-500/20' :
                                                        'bg-red-500/5 text-red-500 border-red-500/20'
                                                    }`}>
                                                    {sys.status.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="py-5 text-right pr-4">
                                                <button className="p-2 text-slate-600 hover:text-white transition-colors">
                                                    <MoreVertical size={18} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                {/* Tracking Cards */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-0.5 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent shadow-2xl"
                >
                    <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] border border-white/5 h-full">
                        <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            Activity Logs
                        </h2>
                        <div className="space-y-5">
                            {requests.map((req, i) => (
                                <motion.div
                                    key={req.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 right-0 w-1 h-full bg-blue-500/20 group-hover:bg-blue-500 transition-colors"></div>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="text-[9px] font-black uppercase tracking-widest text-blue-500">{req.request_type}</div>
                                        <div className={`flex items-center gap-1 text-[10px] font-bold ${req.dean_status === 'approved' ? 'text-emerald-500' :
                                            req.dean_status === 'rejected' ? 'text-red-500' : 'text-amber-500'
                                            }`}>
                                            {req.dean_status === 'approved' ? <CheckCircle2 size={12} /> :
                                                req.dean_status === 'rejected' ? <AlertCircle size={12} /> : <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />}
                                            {req.dean_status.toUpperCase()}
                                        </div>
                                    </div>
                                    <p className="text-slate-400 text-xs font-medium mb-3 line-clamp-2">{req.description}</p>
                                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-600 font-bold uppercase italic">Admin Queue</span>
                                        <span className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{req.admin_status}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Premium Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 bg-[#030712]/80 backdrop-blur-md flex items-center justify-center z-[60] p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-slate-900 p-10 rounded-[40px] w-full max-w-lg shadow-2xl border border-white/10 relative"
                        >
                            <div className="absolute top-8 right-8">
                                <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-white transition-colors p-2">
                                    ✕
                                </button>
                            </div>
                            <h3 className="text-3xl font-black text-white mb-2 italic uppercase tracking-tight">Raise <span className="text-blue-500">Ticket</span></h3>
                            <p className="text-slate-500 text-sm mb-10">Request infrastructure assignment or maintenance</p>

                            <form onSubmit={handleSubmitRequest} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Request Category</label>
                                    <select
                                        className="input-premium appearance-none bg-slate-950 px-4"
                                        value={newRequest.type}
                                        onChange={(e) => setNewRequest({ ...newRequest, type: e.target.value })}
                                    >
                                        <option value="new_system">New System Allocation</option>
                                        <option value="tuning">Software and Hardware Tuning</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {newRequest.type === 'new_system' && (
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">System Count</label>
                                            <input
                                                type="number"
                                                min="1"
                                                className="input-premium"
                                                placeholder="e.g. 5"
                                                value={newRequest.systemCount || ''}
                                                onChange={(e) => setNewRequest({ ...newRequest, systemCount: e.target.value })}
                                                required
                                            />
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Lab Number</label>
                                        <input
                                            type="text"
                                            className="input-premium"
                                            placeholder="e.g. Lab 204"
                                            value={newRequest.labNo || ''}
                                            onChange={(e) => setNewRequest({ ...newRequest, labNo: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Additional Details (Optional)</label>
                                    <textarea
                                        className="input-premium min-h-[100px] resize-none"
                                        placeholder="Explain specific software or hardware requirements..."
                                        value={newRequest.description}
                                        onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                                    />
                                </div>
                                <div className="flex justify-end gap-4 mt-10">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="px-6 py-3 text-slate-400 font-bold hover:text-white transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="bg-blue-600 px-10 py-3 rounded-2xl text-white font-black uppercase tracking-widest text-xs hover:bg-blue-500 shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
                                    >
                                        Transmit Request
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

export default DashboardHOD;
