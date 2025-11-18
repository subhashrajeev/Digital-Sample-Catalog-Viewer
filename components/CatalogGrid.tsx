"use client";

import { Sample } from "@/types/catalog";
import Image from "next/image";
import { motion } from "framer-motion";

interface CatalogGridProps {
  samples: Sample[];
  onSelectSample: (sample: Sample) => void;
  compareMode: boolean;
  compareSamples: Sample[];
}

export default function CatalogGrid({
  samples,
  onSelectSample,
  compareMode,
  compareSamples,
}: CatalogGridProps) {
  const isSelected = (sample: Sample) => compareSamples.some((s) => s.id === sample.id);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {samples.map((sample, index) => (
        <motion.div
          key={sample.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className={`group cursor-pointer bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
            compareMode && isSelected(sample) ? "ring-4 ring-purple-500" : ""
          }`}
          onClick={() => onSelectSample(sample)}
        >
          <div className="relative h-64 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <Image
              src={sample.image}
              alt={sample.description}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            />
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
              {sample.category}
            </div>
            {compareMode && (
              <div className="absolute top-2 left-2">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isSelected(sample)
                      ? "bg-purple-600 border-purple-600"
                      : "bg-white/80 border-gray-300"
                  }`}
                >
                  {isSelected(sample) && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {sample.brand}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{sample.sku}</p>
              </div>
              {sample.cost && (
                <span className="text-lg font-bold text-green-600 dark:text-green-400">
                  ${sample.cost}
                </span>
              )}
            </div>

            <div className="mb-2">
              <div className="flex items-center space-x-2">
                <div
                  className="w-4 h-4 rounded-full border border-gray-300"
                  style={{
                    backgroundColor: sample.colorCode.match(/#[0-9A-Fa-f]{6}/)?.[0] || "#ccc",
                  }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">{sample.colorCode}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {sample.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
