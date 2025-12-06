export default function SupportPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Support Center</h1>
        <p className="text-center text-gray-600 mb-12">
          Find answers to common questions and get help
        </p>

        <div className="space-y-6">
          <div className="card-rounded bg-white p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">
                  How do I check my internet speed?
                </h3>
                <p className="text-gray-600">
                  You can check your internet speed by visiting speed test
                  websites like speedtest.net or fast.com. Make sure to close
                  other applications that might be using bandwidth for accurate
                  results.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  What should I do if my internet is slow?
                </h3>
                <p className="text-gray-600">
                  First, try restarting your router. If the problem persists,
                  check if other devices are using the network, ensure your
                  router is in a central location, and contact our support team
                  for assistance.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  How can I pay my bill?
                </h3>
                <p className="text-gray-600">
                  You can pay your bill online through our payment portal, or
                  use mobile banking services like bKash, Nagad, or Rocket. Visit
                  our Pay Bill page for more information.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  How long does installation take?
                </h3>
                <p className="text-gray-600">
                  Installation typically takes 1-2 hours depending on your
                  location and the complexity of the setup. Our technicians will
                  schedule a convenient time for you.
                </p>
              </div>
            </div>
          </div>

          <div className="card-rounded bg-white p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Troubleshooting Tips
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Restart your router and modem</li>
              <li>Check all cable connections</li>
              <li>Update your router firmware</li>
              <li>Check for service outages in your area</li>
              <li>Clear your browser cache</li>
              <li>Try connecting with a different device</li>
            </ul>
          </div>

          <div className="card-rounded bg-white p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Need More Help?
            </h2>
            <p className="text-gray-600 mb-4">
              If you couldn't find the answer you're looking for, please contact
              our support team. We're here to help!
            </p>
            <a
              href="/contact"
              className="gradient-button text-white px-6 py-3 rounded-xl inline-block"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

