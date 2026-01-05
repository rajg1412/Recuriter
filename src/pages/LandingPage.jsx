import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Clock, FileCheck, Shield, ChevronRight, ScanLine } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden selection:bg-blue-500/30">
            {/* Navbar */}
            <nav className="fixed w-full z-50 backdrop-blur-md border-b border-white/10 bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-blue-500">
                        <Eye className="w-8 h-8" />
                        <span className="font-bold text-xl tracking-tight text-white">Recruiter<span className="text-blue-500">Eye</span></span>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6">
                <div className="absolute inset-0 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                            <Clock className="w-4 h-4" />
                            <span>Average scan time: 7.4 seconds</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                            Survive the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                6-Second Scan
                            </span>
                        </h1>

                        <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
                            See your resume through the eyes of a recruiter. Get instant feedback on what pops, what flops, and what gets you shortlisted.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={() => navigate('/analyze')}
                                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 group"
                            >
                                Analyze My Resume
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => navigate('/analyze?demo=true')}
                                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold text-lg transition-all border border-slate-700"
                            >
                                View Sample Report
                            </button>
                        </div>
                    </motion.div>

                    {/* Abstract Visual - The Eye Scanning */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[500px] w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl group"
                    >
                        <div className="absolute inset-0 bg-grid-slate-800/[0.2] bg-[size:24px_24px]" />

                        {/* Resume Mockup */}
                        <div className="absolute inset-x-12 top-12 bottom-0 bg-slate-950 rounded-t-xl border-x border-t border-slate-800 p-8 space-y-6 opacity-80">
                            <div className="h-4 w-32 bg-slate-800 rounded-full" />
                            <div className="space-y-3 pt-4">
                                <div className="h-2 w-full bg-slate-800/50 rounded-full" />
                                <div className="h-2 w-5/6 bg-slate-800/50 rounded-full" />
                                <div className="h-2 w-full bg-slate-800/50 rounded-full" />
                            </div>
                            <div className="pt-8 flex gap-4">
                                <div className="h-20 w-full bg-slate-800/30 rounded-lg border border-slate-800/50" />
                                <div className="h-20 w-full bg-slate-800/30 rounded-lg border border-slate-800/50" />
                            </div>
                        </div>

                        {/* Scan Beam */}
                        <motion.div
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.6)] z-10"
                        />
                        <motion.div
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-32 bg-gradient-to-b from-blue-500/20 to-transparent -translate-y-full z-10"
                        />

                        {/* Heatmap Hotspots (Animated) */}
                        <motion.div
                            animate={{ opacity: [0.2, 0.8, 0.2] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute top-24 left-20 w-32 h-12 bg-red-500/20 blur-xl rounded-full"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 0.6, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                            className="absolute top-48 right-20 w-40 h-20 bg-orange-500/20 blur-xl rounded-full"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Stats/Features */}
            <section className="py-20 border-t border-slate-800/50 bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <ScanLine className="w-6 h-6 text-blue-400" />,
                            title: "Visual Heatmaps",
                            desc: "See exactly which parts of your resume catch the recruiter's eye and which get ignored."
                        },
                        {
                            icon: <FileCheck className="w-6 h-6 text-emerald-400" />,
                            title: "Keyword Analysis",
                            desc: "Find out if your resume passes the ATS filters and hits the key job requirements."
                        },
                        {
                            icon: <Shield className="w-6 h-6 text-purple-400" />,
                            title: "Recruiter Logic",
                            desc: "Simulate the decision process with our proprietary scoring engine based on real hiring data."
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:bg-slate-800/50 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
