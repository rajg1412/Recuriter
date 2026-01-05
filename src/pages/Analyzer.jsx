import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, XCircle, AlertCircle, RefreshCw, Play } from 'lucide-react';
import { analyzeResume } from '../utils/analyzer';

import { useSearchParams } from 'react-router-dom';

const Analyzer = () => {
    const [searchParams] = useSearchParams();
    const [step, setStep] = useState('input'); // input, scanning, results
    const [resumeText, setResumeText] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [scanTime, setScanTime] = useState(6.0);

    // Mock PDF Upload
    // Mock PDF Upload
    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const mockContent = `
[SIMULATED CONTENT FROM: ${file.name}]

John Doe
Senior Software Engineer

Summary
Experienced developer with 8+ years in building scalable web applications. Decreased revenue churn by 20%.

Experience
Senior Developer | Tech Corp | 2020 - Present
- Led a team of 5 engineers to deliver a new SaaS platform.
- Optimized API response times by 40%.
- Managed cloud infrastructure on AWS.

Skills
JavaScript, React, Node.js, AWS, Python, SQL
            `;
            setResumeText(mockContent.trim());
            alert(`File "${file.name}" uploaded! \n\nNOTE: Since this is a frontend-only demo without a PDF parser, we have populated the text area with sample analyzable content. \n\nYou can edit this text before scanning.`);
        }
    };

    const startScan = (text = resumeText) => {
        if (!text.trim()) return;
        setAnalysis(analyzeResume(text));
        setStep('scanning');
    };

    useEffect(() => {
        if (searchParams.get('demo') === 'true' && step === 'input') {
            const demoText = `
Jane Smith
Senior Product Manager

Summary
Results-oriented Product Manager with 7 years of experience driving product strategy and execution for SaaS platforms. decreased churn by 15% and drove $2M in annual recurring revenue (ARR).

Experience
Product Lead | InnovateTech | 2021 - Present
- Spearheaded the launch of a new AI-driven analytics dashboard, resulting in a 30% increase in customer retention.
- Managed a cross-functional team of 10 engineers and designers using Agile methodologies.
- Conducted market research and user interviews to identify key pain points, leading to a 15% improvement in NPS score.

Product Manager | DataFlow Solutions | 2018 - 2021
- Defined product roadmap and prioritized backlog for a data visualization tool used by 50k+ users.
- Collaborated with sales and marketing teams to execute go-to-market strategies, achieving 120% of sales targets.
- Analyzed user behavior data using SQL and Python to optimize onboarding flows.

Skills
Product Management, Agile/Scrum, SQL, Python, Jira, Tableau, Google Analytics, A/B Testing, Strategic Planning
             `;
            setResumeText(demoText.trim());
            startScan(demoText.trim());
        }
    }, [searchParams]);

    useEffect(() => {
        let interval;
        if (step === 'scanning') {
            setScanTime(6.0);
            interval = setInterval(() => {
                setScanTime(prev => {
                    if (prev <= 0.1) {
                        clearInterval(interval);
                        setStep('results');
                        return 0;
                    }
                    return (prev - 0.1);
                });
            }, 100);
        }
        return () => clearInterval(interval);
    }, [step]);

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">

            {/* HEADER */}
            <header className="fixed top-0 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur z-40 h-16 flex items-center px-6">
                <div className="font-bold text-xl tracking-tight">Recruiter<span className="text-blue-500">Eye</span> Simulator</div>
            </header>

            <main className="pt-24 pb-12 px-6 max-w-6xl mx-auto">

                {/* STEP 1: INPUT */}
                {step === 'input' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid lg:grid-cols-2 gap-12"
                    >
                        <div className="space-y-6">
                            <h1 className="text-4xl font-bold leading-tight">Paste your resume content</h1>
                            <p className="text-slate-400">
                                Don't worry about formatting for now. We care about the content density and key metrics.
                            </p>

                            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 border-dashed hover:border-blue-500/50 transition-colors cursor-pointer group relative">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handleFileUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="flex flex-col items-center gap-3 text-center">
                                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors text-slate-400">
                                        <Upload className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <span className="font-semibold text-white">Upload PDF</span>
                                        <p className="text-sm text-slate-500">or Drag and Drop</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <textarea
                                value={resumeText}
                                onChange={(e) => setResumeText(e.target.value)}
                                placeholder="Or paste text here..."
                                className="w-full h-[500px] bg-slate-900/50 border border-slate-700 rounded-xl p-6 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-300 font-mono text-sm resize-none"
                            />
                            <button
                                onClick={() => startScan()}
                                disabled={!resumeText.trim()}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                            >
                                <Play className="w-5 h-5" /> Start 6-Second Scan
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* STEP 2: SCANNING SIMULATION */}
                {step === 'scanning' && (
                    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center">
                        {/* Scan Beam Effect */}
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <motion.div
                                animate={{ top: ['-20%', '120%'] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-40 bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-blue-500/0 w-full blur-sm"
                            />
                        </div>

                        <div className="relative z-10 text-center space-y-4">
                            <div className="text-7xl font-mono font-bold text-blue-500 tabular-nums">
                                {scanTime.toFixed(1)}s
                            </div>
                            <div className="text-xl text-slate-400 animate-pulse">
                                Scanning for keywords & metrics...
                            </div>
                        </div>

                        {/* Background Blurred Text */}
                        <div className="absolute inset-0 p-20 opacity-20 blur-sm pointer-events-none overflow-hidden select-none whitespace-pre-wrap font-mono text-xs">
                            {resumeText}
                        </div>
                    </div>
                )}

                {/* STEP 3: RESULTS */}
                {step === 'results' && analysis && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid lg:grid-cols-3 gap-8"
                    >
                        {/* Left: Highlighted Resume */}
                        <div className="lg:col-span-2 bg-white text-slate-900 rounded-xl p-8 shadow-2xl overflow-hidden relative min-h-[600px]">
                            <div className="prose max-w-none whitespace-pre-wrap font-serif">
                                {resumeText.split(/\s+/).map((word, i) => {
                                    const cleanWord = word.toLowerCase().replace(/[.,]/g, '');
                                    const isKeyword = analysis.metrics.keywordsFound.includes(cleanWord);
                                    const isMetric = word.match(/[\d$%]/);

                                    if (isKeyword) {
                                        return <span key={i} className="bg-green-200 border-b-2 border-green-500 px-0.5 mx-0.5 rounded">{word} </span>
                                    }
                                    if (isMetric) {
                                        return <span key={i} className="bg-orange-100 border-b-2 border-orange-400 px-0.5 mx-0.5 rounded font-bold">{word} </span>
                                    }
                                    return <span key={i} className="opacity-80">{word} </span>
                                })}
                            </div>

                            {/* Heatmap Overlay */}
                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-red-500/5 to-transparent mix-blend-multiply" />
                        </div>

                        {/* Right: Dashboard */}
                        <div className="space-y-6">
                            <div className={`p-6 rounded-2xl border ${analysis.score > 70 ? 'bg-green-500/10 border-green-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-semibold text-slate-200">Shortlist Probability</h2>
                                    {analysis.score > 70 ? <CheckCircle className="text-green-400" /> : <XCircle className="text-red-400" />}
                                </div>
                                <div className="text-5xl font-bold mb-2">{analysis.score}%</div>
                                <div className="text-sm font-medium uppercase tracking-wider opacity-80">Status: {analysis.status}</div>
                            </div>

                            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
                                <h3 className="font-semibold flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5 text-blue-400" /> Scan Findings
                                </h3>

                                <div className="space-y-3">
                                    {analysis.feedback.issues.map((issue, i) => (
                                        <div key={i} className="flex gap-3 text-sm text-red-300">
                                            <span className="mt-1 block">×</span>
                                            <span>{issue}</span>
                                        </div>
                                    ))}
                                    {analysis.feedback.strengths.map((str, i) => (
                                        <div key={i} className="flex gap-3 text-sm text-green-300">
                                            <span className="mt-1 block">✓</span>
                                            <span>{str}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
                                <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase">Recruiter Attention Metrics</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Keywords Found</span>
                                            <span>{analysis.metrics.keywordsFound.length}</span>
                                        </div>
                                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500" style={{ width: `${Math.min(analysis.metrics.keywordsFound.length * 10, 100)}%` }} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Hard Metrics (Quantifiable)</span>
                                            <span>{analysis.metrics.quantifiableMetrics}</span>
                                        </div>
                                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500" style={{ width: `${Math.min(analysis.metrics.quantifiableMetrics * 20, 100)}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => { setStep('input'); setResumeText(''); }}
                                className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                            >
                                <RefreshCw className="w-4 h-4" /> Scan Another Resume
                            </button>
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
};

export default Analyzer;
