"use client";

import { Sample } from "@/types/catalog";
import { useEffect } from "react";
import Image from "next/image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface SampleViewerProps {
  sample: Sample;
  onClose: () => void;
  allSamples: Sample[];
  onNavigate: (sample: Sample) => void;
}

export default function SampleViewer({ sample, onClose, allSamples, onNavigate }: SampleViewerProps) {
  const currentIndex = allSamples.findIndex((s) => s.id === sample.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allSamples.length - 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(allSamples[currentIndex - 1]);
      if (e.key === "ArrowRight" && hasNext) onNavigate(allSamples[currentIndex + 1]);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, hasPrev, hasNext, currentIndex, allSamples, onNavigate]);

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
        aria-label="Close viewer"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Navigation Buttons */}
      {hasPrev && (
        <button
          onClick={() => onNavigate(allSamples[currentIndex - 1])}
          className="absolute left-4 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          aria-label="Previous sample"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {hasNext && (
        <button
          onClick={() => onNavigate(allSamples[currentIndex + 1])}
          className="absolute right-4 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          aria-label="Next sample"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      <div className="w-full h-full flex flex-col lg:flex-row gap-4 max-w-7xl">
        {/* Image Viewer with Zoom */}
        <div className="flex-1 flex items-center justify-center">
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={4}
            centerOnInit
          >
            {({ zoomIn, zoomOut, resetTransform }) => (
              <div className="relative w-full h-full flex flex-col">
                {/* Zoom Controls */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  <button
                    onClick={() => zoomIn()}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white transition-colors"
                    aria-label="Zoom in"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  <button
                    onClick={() => zoomOut()}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white transition-colors"
                    aria-label="Zoom out"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <button
                    onClick={() => resetTransform()}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white transition-colors"
                    aria-label="Reset zoom"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>

                <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                  <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
                    <Image
                      src={sample.image}
                      alt={sample.description}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 100vw, 80vw"
                      priority
                    />
                  </div>
                </TransformComponent>
              </div>
            )}
          </TransformWrapper>
        </div>

        {/* Sample Details */}
        <div className="lg:w-96 bg-white/5 backdrop-blur-sm rounded-lg p-6 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full mb-2">
                {sample.category}
              </span>
              <h2 className="text-2xl font-bold text-white mb-1">{sample.brand}</h2>
              <p className="text-gray-400">{sample.sku}</p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Color</h3>
              <div className="flex items-center space-x-3">
                <div
                  className="w-8 h-8 rounded-lg border-2 border-white/20"
                  style={{
                    backgroundColor: sample.colorCode.match(/#[0-9A-Fa-f]{6}/)?.[0] || "#ccc",
                  }}
                />
                <span className="text-white">{sample.colorCode}</span>
              </div>
            </div>

            {sample.cost && (
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-medium text-gray-400 mb-2">Price</h3>
                <p className="text-3xl font-bold text-green-400">${sample.cost.toFixed(2)}</p>
              </div>
            )}

            <div className="border-t border-white/10 pt-4">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Description</h3>
              <p className="text-white leading-relaxed">{sample.description}</p>
            </div>

            {sample.tags && sample.tags.length > 0 && (
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-medium text-gray-400 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {sample.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 text-white text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Helper Text */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/60 text-sm">
        Use arrow keys to navigate • ESC to close • Scroll or pinch to zoom
      </div>
    </div>
  );
}
