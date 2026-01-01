"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import clsx from "clsx";

interface WizardProps {
    onComplete: (data: { year: number; blood: string; gender: string }) => void;
}

const BLOOD_TYPES = ["A", "B", "O", "AB"];
const GENDERS = [
    { value: "male", label: "男性" },
    { value: "female", label: "女性" },
    { value: "other", label: "その他" },
];
const YEARS = Array.from({ length: 81 }, (_, i) => 2020 - i); // 2020 down to 1940

export default function Wizard({ onComplete }: WizardProps) {
    const [year, setYear] = useState<number | "">("");
    const [blood, setBlood] = useState<string>("");
    const [gender, setGender] = useState<string>("");

    const isValid = year !== "" && blood !== "" && gender !== "";

    const handleSubmit = () => {
        if (isValid) {
            onComplete({ year: Number(year), blood, gender });
        }
    };

    return (
        <div className="w-full max-w-md mx-auto p-6 flex flex-col gap-8 min-h-[80vh] justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-4"
            >
                <h2 className="text-2xl font-bold text-primary">あなたについて教えてね</h2>
                <p className="text-gray-400 text-sm mt-1">ウマ吉が運勢を占うよ！</p>
            </motion.div>

            {/* Year Input */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-zinc-900/80 p-6 rounded-3xl shadow-[0_0_15px_rgba(255,215,0,0.1)] border border-white/10"
            >
                <label className="block text-sm font-bold text-gray-400 mb-2">
                    生まれ年
                </label>
                <div className="relative">
                    <select
                        value={year}
                        onChange={(e) => setYear(Number(e.target.value))}
                        className="w-full appearance-none bg-zinc-800 border border-gray-600 text-white py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-zinc-700 focus:border-primary"
                    >
                        <option value="" disabled>
                            選択してください
                        </option>
                        {YEARS.map((y) => (
                            <option key={y} value={y}>
                                {y}年
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-primary">
                        <ChevronDown className="h-4 w-4" />
                    </div>
                </div>
            </motion.div>

            {/* Blood Type Input */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-zinc-900/80 p-6 rounded-3xl shadow-[0_0_15px_rgba(255,215,0,0.1)] border border-white/10"
            >
                <label className="block text-sm font-bold text-gray-400 mb-3">
                    血液型
                </label>
                <div className="grid grid-cols-4 gap-2">
                    {BLOOD_TYPES.map((Type) => (
                        <button
                            key={Type}
                            onClick={() => setBlood(Type)}
                            className={clsx(
                                "py-3 rounded-xl font-bold transition-all transform active:scale-95",
                                blood === Type
                                    ? "bg-primary text-black shadow-md scale-105"
                                    : "bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white"
                            )}
                        >
                            {Type}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Gender Input */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-zinc-900/80 p-6 rounded-3xl shadow-[0_0_15px_rgba(255,215,0,0.1)] border border-white/10"
            >
                <label className="block text-sm font-bold text-gray-400 mb-3">
                    性別
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {GENDERS.map((item) => (
                        <button
                            key={item.value}
                            onClick={() => setGender(item.value)}
                            className={clsx(
                                "py-3 rounded-xl font-bold transition-all transform active:scale-95",
                                gender === item.value
                                    ? "bg-sky-500 text-black shadow-md scale-105"
                                    : "bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white"
                            )}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
            >
                <button
                    onClick={handleSubmit}
                    disabled={!isValid}
                    className={clsx(
                        "w-full py-4 text-xl font-bold rounded-full shadow-lg flex items-center justify-center gap-2 transition-all",
                        isValid
                            ? "bg-primary text-black hover:bg-yellow-400 shadow-primary/30"
                            : "bg-zinc-800 text-gray-500 cursor-not-allowed"
                    )}
                >
                    <Check className="w-6 h-6" />
                    OK！これで占う
                </button>
            </motion.div>
        </div>
    );
}
