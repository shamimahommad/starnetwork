"use client";

import { useEffect, useState } from "react";

interface Package {
  _id: string;
  name: string;
  speed: number;
  price: number;
  downloadSpeed?: number;
  uploadSpeed?: number;
  description?: string;
  status: boolean;
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPackages() {
      try {
        const res = await fetch("/api/packages");
        const data = await res.json();
        setPackages(data.filter((pkg: Package) => pkg.status));
      } catch (error) {
        console.error("Error fetching packages:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPackages();
  }, []);

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Internet Packages</h1>
        <p className="text-center text-gray-600 mb-12">
          Choose the perfect plan for your needs
        </p>

        {loading ? (
          <div className="text-center py-12">Loading packages...</div>
        ) : packages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className="card-rounded bg-white p-8 border-2 border-gray-100 hover:border-primary transition-all hover:shadow-xl"
              >
                <h3 className="text-2xl font-bold mb-4">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-primary">
                    {pkg.speed}
                  </span>
                  <span className="text-gray-600 ml-2 text-lg">Mbps</span>
                </div>
                {pkg.downloadSpeed && (
                  <p className="text-gray-600 mb-2">
                    Download: {pkg.downloadSpeed} Mbps
                  </p>
                )}
                {pkg.uploadSpeed && (
                  <p className="text-gray-600 mb-4">
                    Upload: {pkg.uploadSpeed} Mbps
                  </p>
                )}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ৳{pkg.price}
                  </span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                {pkg.description && (
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                )}
                <button className="gradient-button text-white px-6 py-3 rounded-xl w-full">
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No packages available at the moment.
          </div>
        )}
      </div>
    </div>
  );
}

