'use client';

import { useState, useEffect, useCallback, Children, isValidElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Minimize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PresentationContainerProps {
    children: React.ReactNode;
}

export function PresentationContainer({ children }: PresentationContainerProps) {
    const [isPresenting, setIsPresenting] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Filter to only valid React elements (removes whitespace, comments, nulls)
    const slides = Children.toArray(children).flat().filter(isValidElement);
    const totalSlides = slides.length;

    // Toggle Presentation Mode
    const togglePresentation = () => {
        setIsPresenting(!isPresenting);
        if (!isPresenting) {
            document.documentElement.requestFullscreen().catch((e) => {
                console.error("Fullscreen failed:", e);
            });
        } else {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
        }
    };

    // Keyboard Navigation
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!isPresenting) return;

        if (e.key === 'ArrowRight' || e.key === 'Space') {
            setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
        } else if (e.key === 'ArrowLeft') {
            setCurrentSlide((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Escape') {
            setIsPresenting(false);
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
        }
    }, [isPresenting, totalSlides]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    if (isPresenting) {
        return (
            <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black">
                {/* Slide Controls Overlay */}
                <div className="absolute top-4 right-4 z-50 flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
                    <button onClick={togglePresentation} className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Main Slide Area */}
                <div className="w-full h-full relative flex items-center justify-center bg-zinc-950">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.4 }}
                            className="w-full h-full flex items-center justify-center overflow-hidden"
                        >
                            {/* Inject a 'data-slide-active' prop or similar if needed, or just render */}
                            <div className="w-full h-full overflow-y-auto">
                                {slides[currentSlide]}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Bottom Navigation Bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-black/80 backdrop-blur-md rounded-full border border-white/10 z-50">
                    <button
                        onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
                        disabled={currentSlide === 0}
                        className="p-2 text-white/70 hover:text-white disabled:opacity-30"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-mono text-white/70">
                        {currentSlide + 1} / {totalSlides}
                    </span>
                    <button
                        onClick={() => setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1))}
                        disabled={currentSlide === totalSlides - 1}
                        className="p-2 text-white/70 hover:text-white disabled:opacity-30"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            {/* Floating Presentation Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={togglePresentation}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-full shadow-xl transition-all font-bold group"
                >
                    <Maximize2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Start Presentation
                </button>
            </div>

            {/* Normal Scroll Flow */}
            <div className="flex flex-col">
                {slides}
            </div>
        </div>
    );
}
