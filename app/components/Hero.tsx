"use client";

import { motion } from "framer-motion";
import { Carrot } from "lucide-react";

interface HeroProps {
    onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-md mx-auto p-6 text-center">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                className="mb-8"
            >
                <h1 className="text-4xl font-bold text-white tracking-widest leading-relaxed drop-shadow-sm">
                    ミチシルベ
                    <br />
                    <span className="text-6xl text-primary drop-shadow-md inline-block mt-2">
                        2026
                    </span>
                </h1>
            </motion.div>

            {/* Illustration Placeholder */}
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="mb-12"
            >
                <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-primary shadow-[0_0_20px_rgba(255,215,0,0.5)]">
                    <img
                        src="/images/uma-icon.jpg"
                        alt="Umakichi"
                        className="w-full h-full object-cover"
                    />
                </div>
            </motion.div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                    scale: {
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                    },
                }}
                onClick={onStart}
                className="bg-primary text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg flex items-center gap-3 hover:bg-red-500 transition-colors"
            >
                <Carrot className="w-6 h-6 fill-orange-300 stroke-white" />
                さっそく占う！
            </motion.button>
        </div>
    );
}
