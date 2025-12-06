"use client";

import { useEffect, useState } from "react";

interface CoverageArea {
  _id: string;
  name: string;
  lat?: number;
  lng?: number;
  description?: string;
}

export default function CoveragePage() {
  const [areas, setAreas] = useState<CoverageArea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCoverage() {
      try {
        const res = await fetch("/api/coverage");
        const data = await res.json();
        setAreas(data);
      } catch (error) {
        console.error("Error fetching coverage areas:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCoverage();
  }, []);

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Coverage Areas</h1>
        <p className="text-center text-gray-600 mb-12">
          We provide high-speed internet services in the following areas
        </p>

        {loading ? (
          <div className="text-center py-12">Loading coverage areas...</div>
        ) : areas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <div
                key={area._id}
                className="card-rounded bg-white p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  {area.name}
                </h3>
                {area.description && (
                  <p className="text-gray-600">{area.description}</p>
                )}
                {area.lat && area.lng && (
                  <p className="text-sm text-gray-500 mt-2">
                    Coordinates: {area.lat.toFixed(4)}, {area.lng.toFixed(4)}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No coverage areas listed at the moment.
          </div>
        )}
      </div>
    </div>
  );
}

