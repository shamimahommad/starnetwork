"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Middleware handles auth, so we just need to check if we're on login page
    if (pathname === "/admin/login") {
      setLoading(false);
    } else {
      // For other admin pages, middleware will redirect if not authenticated
      setLoading(false);
      setIsAuthenticated(true);
    }
  }, [pathname]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/admin/packages", label: "Packages", icon: "📦" },
    { href: "/admin/coverage", label: "Coverage", icon: "📍" },
    { href: "/admin/contact", label: "Contact Info", icon: "📞" },
    { href: "/admin/payment-methods", label: "Payment Methods", icon: "💳" },
    { href: "/admin/testimonials", label: "Testimonials", icon: "⭐" },
    { href: "/admin/notices", label: "Notices", icon: "📢" },
    { href: "/admin/offer-banners", label: "Offer Banners", icon: "🎯" },
    { href: "/admin/faqs", label: "FAQs", icon: "❓" },
    { href: "/admin/blog", label: "Blog", icon: "📝" },
    { href: "/admin/subscriptions", label: "Subscriptions", icon: "📋" },
    { href: "/admin/ftp", label: "FTP Manager", icon: "🔗" },
    { href: "/admin/settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-40">
        <div className="flex flex-col h-full">
          <div className="flex items-center space-x-3 p-6 border-b">
            <Image
              src="/star-logo.png"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-xl font-bold text-primary">Admin Panel</span>
          </div>
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  pathname === item.href
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t">
            <Link
              href="/"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              <span>🏠</span>
              <span>View Site</span>
            </Link>
            <button
              onClick={async () => {
                await fetch("/api/logout", { method: "POST" });
                router.push("/admin/login");
              }}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full mt-2"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}

