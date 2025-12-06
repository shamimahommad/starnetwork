export default function AboutPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>

        <div className="card-rounded bg-white p-8 shadow-md space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Welcome to {process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are a leading internet service provider dedicated to delivering
              high-speed, reliable internet connectivity to homes and businesses
              across our coverage areas. With years of experience in the
              telecommunications industry, we pride ourselves on providing
              exceptional service and cutting-edge technology.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to bridge the digital divide by providing
              affordable, high-quality internet services that empower
              individuals and businesses to thrive in the digital age. We are
              committed to customer satisfaction and continuous improvement of
              our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Why Choose Us?
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>High-speed internet with reliable connectivity</li>
              <li>Competitive pricing with flexible packages</li>
              <li>24/7 customer support</li>
              <li>Wide coverage area</li>
              <li>Easy payment methods</li>
              <li>Quick installation and setup</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Our Services
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We offer a range of internet packages tailored to meet different
              needs, from basic home internet to high-speed business connections.
              Our services include residential internet, business internet, and
              dedicated support for all our customers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

