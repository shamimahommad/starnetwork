import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speed Test | " + (process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"),
  description: "Test your internet speed with our Ookla Speedtest integration",
};

export default function SpeedTestPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Internet Speed Test
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Test your internet connection speed with Ookla Speedtest. Check your
            download and upload speeds to ensure you're getting the performance
            you're paying for.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-4">
            <iframe
              src="https://www.speedtest.net/"
              className="w-full h-[600px] rounded-xl border"
              title="Speed Test"
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600 mb-4">
              If the speed test widget doesn't load, you can{" "}
              <a
                href="https://www.speedtest.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                open Speedtest.net in a new tab
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
