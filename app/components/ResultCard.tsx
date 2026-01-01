"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FortuneResult } from "@/lib/fortune";
import { RotateCcw, Download, Briefcase, Heart, Lightbulb, Sparkles, Camera } from "lucide-react";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import FaceGenerator from "./FaceGenerator";

interface ResultCardProps {
    result: FortuneResult;
    onRetry: () => void;
}

export default function ResultCard({ result, onRetry }: ResultCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [showFaceGen, setShowFaceGen] = useState(false);

    const handleDownload = async () => {
        if (!cardRef.current) return;

        try {
            const dataUrl = await toPng(cardRef.current, {
                cacheBust: true,
                filter: (node) => {
                    // Exclude elements with 'no-capture' class
                    return !node.classList?.contains("no-capture");
                },
                pixelRatio: 2 // Higher resolution
            });

            const link = document.createElement("a");
            link.href = dataUrl;
            link.download = `michishirube-2026-${result.rank}.png`;
            link.click();
        } catch (error) {
            console.error("Failed to download image", error);
        }
    };

    return (
        <>
            <AnimatePresence>
                {showFaceGen && <FaceGenerator onClose={() => setShowFaceGen(false)} />}
            </AnimatePresence>

            <div className="w-full max-w-md mx-auto p-0 md:p-4 flex flex-col items-center h-screen md:h-[90vh] justify-center">
                <motion.div
                    ref={cardRef}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="w-full h-full md:h-auto md:aspect-[9/16] bg-black rounded-none md:rounded-[2.5rem] shadow-[0_0_50px_rgba(255,215,0,0.2)] overflow-hidden border-0 md:border-2 border-primary/50 relative flex flex-col"
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: "radial-gradient(#FFD700 1px, transparent 1px)", backgroundSize: "30px 30px" }}
                    />

                    {/* Confetti Effect (Simple Circles) */}
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 rounded-full bg-primary"
                            initial={{ x: "50%", y: "50%", opacity: 0 }}
                            animate={{
                                x: `${Math.random() * 100 - 50}%`,
                                y: `${Math.random() * 100 - 50}%`,
                                opacity: [0, 1, 0],
                                scale: [0, 1.5, 0]
                            }}
                            transition={{
                                delay: 0.5,
                                duration: 2,
                                repeat: Infinity,
                                repeatDelay: Math.random() * 3
                            }}
                            style={{ left: "50%", top: "30%" }}
                        />
                    ))}

                    <div className="flex-1 w-full overflow-y-auto no-scrollbar p-6 pt-12 pb-32 text-center flex flex-col items-center">

                        {/* Character & Title Section */}
                        <div className="relative mb-8 w-full flex flex-col items-center">
                            <div className="w-40 h-40 rounded-full border-4 border-primary shadow-[0_0_30px_rgba(255,215,0,0.6)] overflow-hidden relative z-10 bg-black group">
                                <img
                                    src="/images/uma-icon.jpg"
                                    alt="Umakichi"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay Button for Face Gen */}
                                <button
                                    onClick={() => setShowFaceGen(true)}
                                    className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer no-capture"
                                >
                                    <Camera className="w-8 h-8 text-white mb-1" />
                                    <span className="text-white text-xs font-bold">変身する！</span>
                                </button>
                            </div>

                            <button
                                onClick={() => setShowFaceGen(true)}
                                className="mt-4 bg-zinc-800/80 hover:bg-zinc-700 border border-primary/30 text-primary text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-2 transition-all no-capture"
                            >
                                <Camera className="w-3 h-3" />
                                自分の顔でウマ吉を作る
                            </button>

                            <div className="relative mt-2 z-20 bg-gradient-to-r from-yellow-100 via-yellow-300 to-yellow-100 text-black px-8 py-2 rounded-full shadow-lg border-2 border-white transform rotate-[-2deg]">
                                <h2 className="text-lg font-bold tracking-widest">2026年 開運！</h2>
                            </div>
                        </div>

                        {/* Rank Display */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, type: "spring" }}
                            className="mb-8 relative"
                        >
                            <div className="absolute inset-0 bg-primary blur-[60px] opacity-20 animate-pulse" />
                            <h2 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600 drop-shadow-sm relative z-10">
                                {result.rank}
                            </h2>
                        </motion.div>

                        {/* Theme Box */}
                        <div className="w-full bg-zinc-900 border border-primary/50 rounded-xl p-6 mb-8 relative overflow-hidden group">
                            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
                            <p className="text-gray-400 text-xs font-bold tracking-widest mb-2 uppercase">2026 Theme</p>
                            <p className="text-2xl font-bold text-white leading-relaxed">
                                {result.theme}
                            </p>
                        </div>

                        {/* Detail Cards */}
                        <div className="w-full space-y-5 text-left">
                            {/* Overall */}
                            <div className="relative bg-zinc-900/80 rounded-2xl border border-white/10 p-5 pt-7">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-yellow-600 text-black text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                                    総合運
                                </div>
                                <div className="flex gap-3">
                                    <Sparkles className="w-6 h-6 text-primary shrink-0 mt-1" />
                                    <p className="text-gray-300 text-sm leading-7 font-medium">
                                        {result.general}
                                    </p>
                                </div>
                            </div>

                            {/* Work */}
                            <div className="relative bg-zinc-900/80 rounded-2xl border border-white/10 p-5 pt-7">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-700 text-sky-300 text-xs font-bold px-4 py-1 rounded-full border border-sky-500/30">
                                    仕事・活動
                                </div>
                                <div className="flex gap-3">
                                    <Briefcase className="w-6 h-6 text-sky-400 shrink-0 mt-1" />
                                    <p className="text-gray-300 text-sm leading-7 font-medium">
                                        {result.work}
                                    </p>
                                </div>
                            </div>

                            {/* Mindset */}
                            <div className="relative bg-zinc-900/80 rounded-2xl border border-white/10 p-5 pt-7">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-700 text-purple-300 text-xs font-bold px-4 py-1 rounded-full border border-purple-500/30">
                                    思考のクセ
                                </div>
                                <div className="flex gap-3">
                                    <Lightbulb className="w-6 h-6 text-purple-400 shrink-0 mt-1" />
                                    <p className="text-gray-300 text-sm leading-7 font-medium">
                                        {result.mindset}
                                    </p>
                                </div>
                            </div>

                            {/* Advice */}
                            <div className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl border-2 border-primary/30 p-6 pt-8 shadow-[inset_0_0_20px_rgba(255,215,0,0.05)]">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-primary text-xs font-bold px-6 py-1 rounded-full border border-primary shadow-lg">
                                    <span className="mr-2">✨</span>一言アドバイス<span className="ml-2">✨</span>
                                </div>
                                <p className="text-center text-xl font-bold text-white">
                                    {result.advice}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div data-html2canvas-ignore className="absolute bottom-0 left-0 w-full bg-black/90 backdrop-blur-xl p-4 border-t border-white/5 flex gap-4 justify-center z-30 pb-8 md:pb-4 no-capture">
                        <button
                            onClick={onRetry}
                            className="group flex flex-col items-center text-gray-400 hover:text-primary transition-all gap-2"
                        >
                            <div className="p-4 bg-zinc-800 rounded-full border border-white/10 group-hover:border-primary group-hover:bg-zinc-700 transition-all">
                                <RotateCcw className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold tracking-widest">RETRY</span>
                        </button>
                        <button
                            onClick={handleDownload}
                            className="group flex flex-col items-center text-gray-400 hover:text-sky-400 transition-all gap-2"
                        >
                            <div className="p-4 bg-zinc-800 rounded-full border border-white/10 group-hover:border-sky-400 group-hover:bg-zinc-700 transition-all">
                                <Download className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold tracking-widest">SAVE</span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </>
    );
}
