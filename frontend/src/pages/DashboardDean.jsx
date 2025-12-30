import { useEffect, useState } from "react";
import api from "../api";
import StatCard from "../components/StatCard";
import { Monitor, CheckCircle, AlertTriangle, PieChart, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from "framer-motion";

const DashboardDean = () => {
    const [stats, setStats] = useState(null);
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetchStats();
        fetchRequests();
    }, []);

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/systems/stats');
            setStats(data);
        } catch (error) {
            // Mock data for demo/failed connection
            setStats({
                total: 120,
                available: 95,
                maintenance: 12,
                departmentWise: [
                    { department: 'CS', count: 45 },
                    { department: 'IT', count: 35 },
                    { department: 'EE', count: 20 },
                    { department: 'ME', count: 20 }
                ]
            });
        }
    };

    const fetchRequests = async () => {
        try {
            const { data } = await api.get('/requests/all');
            setRequests(data.filter(r => r.dean_status === 'pending'));
        } catch (error) {
            setRequests([
                { id: 1, request_type: 'New System', department: 'Computer Science', description: 'Requesting 5 new iMacs for Graphics Lab', created_at: new Date() },
                { id: 2, request_type: 'Software', department: 'IT', description: 'Matlab license renewal for Semester 4', created_at: new Date() }
            ]);
        }
    };

    const handleApproval = async (id, status) => {
        try {
            await api.put(`/requests/${id}/dean-status`, { status });
            fetchRequests();
        } catch (error) {
            setRequests(requests.filter(r => r.id !== id));
        }
    };

    if (!stats) return <div className="text-white">Loading Intelligence...</div>;

    const chartData = stats.departmentWise?.map(d => ({
        name: d.department,
        systems: d.count
    })) || [];

    const COLORS = ['#3b82f6', '#4f46e5', '#8b5cf6', '#ec4899'];

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard index={0} title="Total Assets" value={stats.total} icon={Monitor} color="from-blue-600 to-blue-400" />
                <StatCard index={1} title="Ready for Use" value={stats.available} icon={CheckCircle} color="from-emerald-600 to-emerald-400" />
                <StatCard index={2} title="Under Service" value={stats.maintenance} icon={AlertTriangle} color="from-amber-600 to-orange-400" />
                <StatCard index={3} title="Priority Tasks" value={requests.length} icon={TrendingUp} color="from-indigo-600 to-purple-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 group relative p-0.5 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent shadow-2xl"
                >
                    <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] h-full border border-white/5">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">Infrastructure Load</h2>
                                <p className="text-slate-500 text-sm">System distribution across all departments</p>
                            </div>
                            <div className="flex items-center gap-2 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                                <button className="px-3 py-1 text-xs font-bold text-white bg-blue-600 rounded-md">Weekly</button>
                                <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-white transition-colors">Monthly</button>
                            </div>
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#475569"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        dy={10}
                                    />
                                    <YAxis
                                        stroke="#475569"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        dx={-10}
                                    />
                                    <Tooltip
                                        cursor={{ fill: '#1e293b', radius: 8 }}
                                        contentStyle={{
                                            backgroundColor: '#0f172a',
                                            borderRadius: '16px',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)',
                                            padding: '12px'
                                        }}
                                        itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                                    />
                                    <Bar dataKey="systems" radius={[10, 10, 0, 0]} barSize={40}>
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="p-0.5 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent shadow-2xl"
                >
                    <div className="bg-[#0f172a]/80 backdrop-blur-xl p-8 rounded-[30px] h-full border border-white/5">
                        <h2 className="text-2xl font-bold text-white mb-6">Action Needed</h2>
                        <div className="space-y-4">
                            {requests.length === 0 ? (
                                <div className="text-center py-10">
                                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="text-emerald-500" size={24} />
                                    </div>
                                    <p className="text-slate-500 text-sm font-medium">All caught up!</p>
                                </div>
                            ) : (
                                requests.map((req, i) => (
                                    <motion.div
                                        key={req.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.6 + (i * 0.1) }}
                                        className="p-5 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all duration-300"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <div className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded mb-1 inline-block">
                                                    {req.request_type}
                                                </div>
                                                <h4 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">{req.department}</h4>
                                            </div>
                                            <div className="text-[10px] text-slate-500 flex items-center gap-1 font-bold">
                                                <Calendar size={10} />
                                                {new Date(req.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <p className="text-slate-400 text-xs mb-5 line-clamp-2 leading-relaxed">{req.description}</p>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleApproval(req.id, 'approved')}
                                                className="flex-1 py-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white text-[10px] font-black rounded-lg transition-all duration-300 border border-emerald-500/20"
                                            >
                                                APPROVE
                                            </button>
                                            <button
                                                onClick={() => handleApproval(req.id, 'rejected')}
                                                className="flex-1 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white text-[10px] font-black rounded-lg transition-all duration-300 border border-red-500/20"
                                            >
                                                DECLINE
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        <button className="w-full mt-6 py-3 text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-blue-500 flex items-center justify-center gap-2 transition-colors">
                            View Complete Archive <ChevronRight size={14} />
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default DashboardDean;
