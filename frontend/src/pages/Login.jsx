import { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Server, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Login = () => {
    const { login, loginDemo } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Simulate slight delay for premium feel
        setTimeout(async () => {
            const res = await login(email, password);
            if (res.success) {
                navigate("/dashboard");
            } else {
                setError(res.message);
                setIsLoading(false);
            }
        }, 800);
    };

    const handleDemo = (role) => {
        setIsLoading(true);
        setTimeout(() => {
            loginDemo(role);
            navigate("/dashboard");
        }, 500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#030712] relative overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 animate-mesh pointer-events-none"></div>
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[440px] p-1 shadow-2xl rounded-[32px] bg-gradient-to-b from-white/10 to-transparent"
            >
                <div className="bg-[#0f172a]/90 backdrop-blur-2xl p-10 rounded-[30px] border border-white/5">
                    <div className="text-center mb-10">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-6 shadow-2xl shadow-blue-500/20"
                        >
                            <Server size={32} className="text-white" />
                        </motion.div>
                        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
                            Tech<span className="text-blue-500">Admin</span>
                        </h1>
                        <p className="text-slate-400 font-medium">Infrastructure Management System</p>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-red-500/10 text-red-400 border border-red-500/20 p-4 rounded-xl mb-6 text-sm flex items-center gap-3"
                            >
                                <ShieldCheck size={18} />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input
                                    type="email"
                                    placeholder="name@college.edu"
                                    className="input-premium pl-12"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400 ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="input-premium pl-12"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-premium w-full mt-4 flex items-center justify-center gap-2 group"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    Sign In to Dashboard
                                    <Zap size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10">
                        <div className="relative flex items-center justify-center mb-6">
                            <div className="absolute w-full h-px bg-slate-800"></div>
                            <span className="relative bg-[#0f172a] px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                Demo Access
                            </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {['Dean', 'HOD', 'Admin'].map((role) => (
                                <button
                                    key={role}
                                    onClick={() => handleDemo(role.toLowerCase())}
                                    className="py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs font-bold text-slate-300 hover:bg-slate-700 hover:text-white hover:border-blue-500/50 transition-all duration-300"
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Footer Branding */}
            <div className="absolute bottom-8 text-slate-600 text-xs font-medium tracking-widest uppercase flex items-center gap-2">
                <ShieldCheck size={14} />
                Secure Infrastructure Environment
            </div>
        </div>
    );
};

export default Login;
