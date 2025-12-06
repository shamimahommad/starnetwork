"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface FTP {
  _id: string;
  name: string;
  url: string;
  description?: string;
  logo?: string;
  active: boolean;
}

export default function FTPPage() {
  const [ftps, setFtps] = useState<FTP[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFTPs() {
      try {
        const res = await fetch("/api/ftp");
        const data = await res.json();
        setFtps(data);
      } catch (error) {
        console.error("Error fetching FTPs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFTPs();
  }, []);

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">FTP Services</h1>
        <p className="text-center text-gray-600 mb-12">
          Access our recommended FTP services
        </p>

        {loading ? (
          <div className="text-center py-12">Loading FTP services...</div>
        ) : ftps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ftps.map((ftp) => (
              <div
                key={ftp._id}
                className="card-rounded bg-white p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  {ftp.logo ? (
                    <Image
                      src={ftp.logo}
                      alt={ftp.name}
                      width={50}
                      height={50}
                      className="rounded-lg mr-4 object-contain"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold mr-4">
                      {ftp.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-xl font-semibold text-primary">
                    {ftp.name}
                  </h3>
                </div>
                {ftp.description && (
                  <p className="text-gray-600 mb-4">{ftp.description}</p>
                )}
                <a
                  href={ftp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-button text-white px-4 py-2 rounded-xl inline-block text-center w-full"
                >
                  Visit Website →
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No FTP services available at the moment.
          </div>
        )}
      </div>
    </div>
  );
}

