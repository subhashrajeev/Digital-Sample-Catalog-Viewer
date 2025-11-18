"use client";

import { Sample } from "@/types/catalog";
import Image from "next/image";
import { useEffect } from "react";

interface CompareModeProps {
  samples: Sample[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export default function CompareMode({ samples, onClose, onRemove }: CompareModeProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (samples.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
      <div className="min-h-screen p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">
            Compare Samples ({samples.length}/4)
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            aria-label="Close comparison"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Comparison Grid */}
        <div className={`grid grid-cols-1 ${samples.length === 2 ? 'md:grid-cols-2' : samples.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'} gap-6`}>
          {samples.map((sample) => (
            <div
              key={sample.id}
              className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden"
            >
              {/* Remove Button */}
              <div className="relative">
                <button
                  onClick={() => onRemove(sample.id)}
                  className="absolute top-2 right-2 z-10 w-8 h-8 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center text-white transition-colors"
                  aria-label="Remove from comparison"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Image */}
                <div className="relative h-64 bg-gray-800">
                  <Image
                    src={sample.image}
                    alt={sample.description}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full mb-2">
                    {sample.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">{sample.brand}</h3>
                  <p className="text-gray-400 text-sm">{sample.sku}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Color</p>
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-6 h-6 rounded border-2 border-white/20"
                        style={{
                          backgroundColor: sample.colorCode.match(/#[0-9A-Fa-f]{6}/)?.[0] || "#ccc",
                        }}
                      />
                      <span className="text-white text-sm">{sample.colorCode}</span>
                    </div>
                  </div>

                  {sample.cost && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Price</p>
                      <p className="text-2xl font-bold text-green-400">${sample.cost.toFixed(2)}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Description</p>
                    <p className="text-white text-sm leading-relaxed">{sample.description}</p>
                  </div>

                  {sample.tags && sample.tags.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Tags</p>
                      <div className="flex flex-wrap gap-1">
                        {sample.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-white/10 text-white text-xs rounded"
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
          ))}
        </div>

        {/* Helper Text */}
        <div className="text-center mt-8 text-white/60 text-sm">
          Press ESC to exit comparison mode
        </div>
      </div>
    </div>
  );
}
