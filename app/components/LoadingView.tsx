"use client";

import { motion } from "framer-motion";
import { Carrot, ChevronsRight } from "lucide-react";

export default function LoadingView() {
    return (
        <div className="flex flex-col items-center justify-center h-screen w-full overflow-hidden bg-black relative">

            {/* Background Image with Zoom/Pan Effect */}
            <motion.div
                className="absolute inset-0 z-0 opacity-60"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 3, ease: "linear" }}
            >
                <img
                    src="/images/race-bg.jpg"
                    alt="Race Scene"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
            </motion.div>

            {/* Speed Lines Overlay */}
            <motion.div
                className="absolute inset-0 z-10 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 0.2, repeat: Infinity }}
            >
                <div
                    className="w-full h-full"
                    style={{
                        background: "repeating-linear-gradient(90deg, transparent 0, transparent 40px, rgba(255, 255, 255, 0.1) 40px, rgba(255, 255, 255, 0.1) 41px)"
                    }}
                />
            </motion.div>

            <div className="relative z-20 flex flex-col items-center w-full max-w-md px-6">

                {/* Running Character - We overlay Umakichi to look like he's leading the pack */}
                <div className="relative mb-12">
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 0.4, ease: "easeInOut" }}
                        className="relative z-10"
                    >
                        <div className="w-40 h-40 rounded-full border-4 border-primary shadow-[0_0_50px_rgba(255,215,0,0.8)] overflow-hidden bg-black">
                            <img
                                src="/images/uma-icon.jpg"
                                alt="Umakichi"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* "Leader" Badge */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-4 -right-4 bg-primary text-black font-bold px-3 py-1 rounded-full border-2 border-white shadow-lg z-20"
                    >
                        Leading!
                    </motion.div>
                </div>

                <motion.h2
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-2xl font-bold text-white italic tracking-widest mb-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                    運命のラストスパート...！
                </motion.h2>

                {/* Intense Progress Bar */}
                <div className="w-full relative">
                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">
                        <span>Start</span>
                        <span>Goal</span>
                    </div>
                    <div className="h-6 w-full bg-zinc-800/80 backdrop-blur rounded-full border border-white/20 relative overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-yellow-600 via-primary to-yellow-200"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3, ease: "circOut" }}
                        />
                        {/* Sparkle on bar tip */}
                        <motion.div
                            className="absolute top-0 h-full w-2 bg-white blur-sm"
                            initial={{ left: "0%" }}
                            animate={{ left: "100%" }}
                            transition={{ duration: 3, ease: "circOut" }}
                        />
                    </div>
                    <div className="mt-2 text-right">
                        <span className="text-primary text-xs font-bold flex justify-end items-center gap-1">
                            <Carrot className="w-3 h-3" /> Turbo Mode ON
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
