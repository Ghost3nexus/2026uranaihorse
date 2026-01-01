"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Camera, Check, RotateCcw, Download } from "lucide-react";
import { toPng } from "html-to-image";

interface FaceGeneratorProps {
    onClose: () => void;
}

export default function FaceGenerator({ onClose }: FaceGeneratorProps) {
    const [userImage, setUserImage] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Position controls
    const [scale, setScale] = useState(1);
    const [posX, setPosX] = useState(0);
    const [posY, setPosY] = useState(0);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setUserImage(e.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        if (!previewRef.current) return;
        setIsGenerating(true);

        // Delay for dramatic effect
        setTimeout(async () => {
            try {
                if (previewRef.current) {
                    const dataUrl = await toPng(previewRef.current, { pixelRatio: 2 });
                    setGeneratedImage(dataUrl);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setIsGenerating(false);
            }
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
            <div className="w-full max-w-sm bg-zinc-900 rounded-3xl border border-primary/20 overflow-hidden relative flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="p-4 flex justify-between items-center border-b border-white/10">
                    <h3 className="text-white font-bold text-lg">ウマ吉に変身！</h3>
                    <button onClick={onClose} className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center">

                    {!userImage ? (
                        <div className="flex flex-col items-center justify-center h-64 w-full border-2 border-dashed border-zinc-700 rounded-2xl bg-zinc-800/50 gap-4">
                            <div className="p-4 bg-primary/10 rounded-full">
                                <Camera className="w-8 h-8 text-primary" />
                            </div>
                            <p className="text-gray-400 text-sm">顔写真をアップロード</p>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="bg-primary text-black font-bold px-6 py-2 rounded-full hover:scale-105 transition-transform"
                            >
                                写真を選ぶ
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </div>
                    ) : !generatedImage ? (
                        <div className="w-full flex flex-col items-center gap-4">
                            <p className="text-gray-400 text-xs mb-2">顔の位置を調整してね</p>

                            {/* Preview Area */}
                            <div
                                ref={previewRef}
                                className="relative w-64 h-64 bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/30"
                            >
                                {/* User Image (Behind) */}
                                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                                    <img
                                        src={userImage}
                                        alt="User"
                                        className="max-w-none"
                                        style={{
                                            transform: `translate(${posX}px, ${posY}px) scale(${scale})`,
                                            width: "200px" // Base size
                                        }}
                                    />
                                </div>

                                {/* Frame (Front) */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <img
                                        src="/images/horse-frame.png"
                                        alt="Frame"
                                        className="w-full h-full object-cover"
                                        style={{
                                            // Mask to cut out the face area (fixing fake transparency)
                                            // Center is roughly 50% x 32%, radius about 23%
                                            maskImage: "radial-gradient(circle at 50% 32%, transparent 23%, black 24%)",
                                            WebkitMaskImage: "radial-gradient(circle at 50% 32%, transparent 23%, black 24%)"
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="w-full space-y-3 bg-zinc-800 p-4 rounded-xl">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400 w-8">Zoom</span>
                                    <input
                                        type="range" min="0.5" max="3" step="0.1"
                                        value={scale}
                                        onChange={(e) => setScale(parseFloat(e.target.value))}
                                        className="flex-1 accent-primary"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400 w-8">X</span>
                                    <input
                                        type="range" min="-100" max="100"
                                        value={posX}
                                        onChange={(e) => setPosX(parseFloat(e.target.value))}
                                        className="flex-1 accent-primary"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400 w-8">Y</span>
                                    <input
                                        type="range" min="-100" max="100"
                                        value={posY}
                                        onChange={(e) => setPosY(parseFloat(e.target.value))}
                                        className="flex-1 accent-primary"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className="w-full py-3 bg-gradient-to-r from-primary to-yellow-600 text-black font-bold rounded-full shadow-lg hover:scale-105 transition-all disabled:opacity-50"
                            >
                                {isGenerating ? "生成中..." : "これで変身！"}
                            </button>
                        </div>
                    ) : (
                        <div className="w-full flex flex-col items-center gap-6">
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="relative p-2 bg-gradient-to-r from-primary to-yellow-500 rounded-full shadow-[0_0_30px_rgba(255,215,0,0.5)]"
                            >
                                <img
                                    src={generatedImage}
                                    className="w-64 h-64 rounded-full border-4 border-black bg-black"
                                    alt="Generated"
                                />
                            </motion.div>

                            <h3 className="text-xl font-bold text-white">あなたのウマ吉が完成！</h3>

                            <div className="flex gap-4 w-full">
                                <button
                                    onClick={() => {
                                        setGeneratedImage(null);
                                        // Keep user image to allow quick adjustments
                                    }}
                                    className="flex-1 py-3 bg-zinc-800 text-gray-300 font-bold rounded-xl flex items-center justify-center gap-2"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    やり直す
                                </button>
                                <a
                                    href={generatedImage}
                                    download="my-umakichi.png"
                                    className="flex-1 py-3 bg-primary text-black font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-yellow-400"
                                >
                                    <Download className="w-4 h-4" />
                                    保存
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                {/* Loading Overlay */}
                {isGenerating && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                        <p className="text-primary font-bold animate-pulse">魔法をかけています...</p>
                    </div>
                )}

            </div>
        </motion.div>
    );
}
