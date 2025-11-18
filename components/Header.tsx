"use client";

import { Sample } from "@/types/catalog";
import Link from "next/link";
import { useState } from "react";
import { generateCatalogPDF, generatePrintableSheet } from "@/utils/pdfGenerator";

interface HeaderProps {
  compareMode: boolean;
  toggleCompareMode: () => void;
  compareCount: number;
  samples: Sample[];
}

export default function Header({ compareMode, toggleCompareMode, compareCount, samples }: HeaderProps) {
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  const handleDownloadPDF = () => {
    generateCatalogPDF(samples, "Sample Catalog");
    setShowDownloadMenu(false);
  };

  const handleDownloadSheet = () => {
    generatePrintableSheet(samples);
    setShowDownloadMenu(false);
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SC</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Sample Catalog
              </h1>
            </Link>
          </div>

          <nav className="flex items-center space-x-4">
            {/* Download Menu */}
            <div className="relative">
              <button
                onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download</span>
              </button>

              {showDownloadMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowDownloadMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-700 rounded-lg shadow-xl z-20 overflow-hidden">
                    <button
                      onClick={handleDownloadPDF}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-center space-x-3"
                    >
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                      </svg>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Catalog PDF</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Detailed list format</p>
                      </div>
                    </button>
                    <button
                      onClick={handleDownloadSheet}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex items-center space-x-3"
                    >
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                      </svg>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Printable Sheet</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Grid layout format</p>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={toggleCompareMode}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                compareMode
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {compareMode ? `Comparing (${compareCount})` : "Compare Mode"}
            </button>

            <Link
              href="/admin"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
