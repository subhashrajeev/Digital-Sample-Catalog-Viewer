"use client";

import { useState, useMemo } from "react";
import samplesData from "@/data/samples.json";
import { Sample, Category, FilterOptions } from "@/types/catalog";
import CatalogGrid from "@/components/CatalogGrid";
import FilterBar from "@/components/FilterBar";
import SampleViewer from "@/components/SampleViewer";
import CompareMode from "@/components/CompareMode";
import Header from "@/components/Header";

export default function Home() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [selectedSample, setSelectedSample] = useState<Sample | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareSamples, setCompareSamples] = useState<Sample[]>([]);
  const samples = samplesData as Sample[];

  // Filter samples based on current filters
  const filteredSamples = useMemo(() => {
    return samples.filter((sample) => {
      if (filters.category && sample.category !== filters.category) return false;
      if (filters.brand && sample.brand !== filters.brand) return false;
      if (filters.colorCode && !sample.colorCode.toLowerCase().includes(filters.colorCode.toLowerCase())) return false;
      if (filters.minPrice && sample.cost && sample.cost < filters.minPrice) return false;
      if (filters.maxPrice && sample.cost && sample.cost > filters.maxPrice) return false;
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          sample.brand.toLowerCase().includes(query) ||
          sample.description.toLowerCase().includes(query) ||
          sample.colorCode.toLowerCase().includes(query) ||
          sample.sku.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [samples, filters]);

  const handleSelectSample = (sample: Sample) => {
    if (compareMode) {
      if (compareSamples.find((s) => s.id === sample.id)) {
        setCompareSamples(compareSamples.filter((s) => s.id !== sample.id));
      } else if (compareSamples.length < 4) {
        setCompareSamples([...compareSamples, sample]);
      }
    } else {
      setSelectedSample(sample);
    }
  };

  const toggleCompareMode = () => {
    setCompareMode(!compareMode);
    if (compareMode) {
      setCompareSamples([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Header
        compareMode={compareMode}
        toggleCompareMode={toggleCompareMode}
        compareCount={compareSamples.length}
        samples={filteredSamples}
      />

      <main className="container mx-auto px-4 py-8">
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          samples={samples}
        />

        <div className="mt-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Showing {filteredSamples.length} of {samples.length} samples
            {compareMode && ` (${compareSamples.length} selected for comparison)`}
          </p>

          <CatalogGrid
            samples={filteredSamples}
            onSelectSample={handleSelectSample}
            compareMode={compareMode}
            compareSamples={compareSamples}
          />
        </div>
      </main>

      {selectedSample && !compareMode && (
        <SampleViewer
          sample={selectedSample}
          onClose={() => setSelectedSample(null)}
          allSamples={filteredSamples}
          onNavigate={setSelectedSample}
        />
      )}

      {compareMode && compareSamples.length > 0 && (
        <CompareMode
          samples={compareSamples}
          onClose={() => {
            setCompareMode(false);
            setCompareSamples([]);
          }}
          onRemove={(id) => setCompareSamples(compareSamples.filter((s) => s.id !== id))}
        />
      )}
    </div>
  );
}
