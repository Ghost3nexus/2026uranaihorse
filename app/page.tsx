"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/app/components/Hero";
import Wizard from "@/app/components/Wizard";
import LoadingView from "@/app/components/LoadingView";
import ResultCard from "@/app/components/ResultCard";
import { calculateFortune, FortuneResult } from "@/lib/fortune";

type ViewState = "hero" | "input" | "loading" | "result";

export default function Home() {
  const [view, setView] = useState<ViewState>("hero");
  const [inputData, setInputData] = useState<{
    year: number;
    blood: string;
    gender: string;
  } | null>(null);
  const [result, setResult] = useState<FortuneResult | null>(null);

  const handleStart = () => {
    setView("input");
  };

  const handleInputComplete = (data: { year: number; blood: string; gender: string }) => {
    setInputData(data);
    setView("loading");
  };

  useEffect(() => {
    if (view === "loading" && inputData) {
      const fetchFortune = async () => {
        const res = await calculateFortune(inputData.year, inputData.blood, inputData.gender);
        setResult(res);
        setView("result");
      };
      fetchFortune();
    }
  }, [view, inputData]);

  const handleRetry = () => {
    setInputData(null);
    setResult(null);
    setView("hero");
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-paper">
      {/* Background Decor (optional context) */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#E64B4B_1px,transparent_1px)] [background-size:20px_20px]" />

      <AnimatePresence mode="wait">
        {view === "hero" && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onStart={handleStart} />
          </motion.div>
        )}

        {view === "input" && (
          <motion.div
            key="input"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Wizard onComplete={handleInputComplete} />
          </motion.div>
        )}

        {view === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoadingView />
          </motion.div>
        )}

        {view === "result" && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            <ResultCard result={result} onRetry={handleRetry} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
