import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="/star-logo.png"
                alt="STAR NETWORK Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <span className="text-xl font-bold">
                {process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              High-speed internet services for your home and business.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/packages" className="hover:text-white">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/coverage" className="hover:text-white">
                  Coverage
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/subscribe" className="hover:text-white">
                  Subscribe
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/support" className="hover:text-white">
                  Support Center
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/speedtest" className="hover:text-white">
                  Speed Test
                </Link>
              </li>
              <li>
                <Link href="/pay-bill" className="hover:text-white">
                  Pay Bill
                </Link>
              </li>
              <li>
                <Link href="/ftp" className="hover:text-white">
                  FTP Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <p className="text-sm text-gray-400 mb-2">
              Follow us on social media for updates and offers.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()}{" "}
            {process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

