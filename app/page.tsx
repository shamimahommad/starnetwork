"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Package {
  _id: string;
  name: string;
  speed: number;
  price: number;
  description?: string;
}

interface Notice {
  _id: string;
  title: string;
  description?: string;
}

interface Testimonial {
  _id: string;
  name: string;
  message: string;
  rating: number;
  photo?: string;
}

interface OfferBanner {
  _id: string;
  title: string;
  subtitle?: string;
  image?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export default function HomePage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [offerBanners, setOfferBanners] = useState<OfferBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const [pkgRes, noticeRes, testimonialRes, bannerRes] =
          await Promise.all([
            fetch("/api/packages"),
            fetch("/api/notices"),
            fetch("/api/testimonials"),
            fetch("/api/offer-banners"),
          ]);

        const [pkgData, noticeData, testimonialData, bannerData] =
          await Promise.all([
            pkgRes.json(),
            noticeRes.json(),
            testimonialRes.json(),
            bannerRes.json(),
          ]);

        setPackages(pkgData.slice(0, 3));
        setNotices(noticeData.slice(0, 3));
        setTestimonials(testimonialData);
        setOfferBanners(bannerData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setTestimonialIndex(
          (prev) => (prev + 1) % Math.min(testimonials.length, 10)
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials]);

  return (
    <div>
      {/* Offer Banners Section */}
      {offerBanners.length > 0 && (
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offerBanners.map((banner) => (
                <div
                  key={banner._id}
                  className="card bg-base-100 shadow-xl relative overflow-hidden"
                >
                  {banner.image && (
                    <figure className="absolute inset-0">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-full object-cover opacity-20"
                      />
                    </figure>
                  )}
                  <div className="card-body relative z-10">
                    <h2 className="card-title text-2xl">{banner.title}</h2>
                    {banner.subtitle && (
                      <p className="text-gray-600">{banner.subtitle}</p>
                    )}
                    {banner.buttonText && banner.buttonUrl && (
                      <div className="card-actions">
                        <a
                          href={banner.buttonUrl}
                          className="btn btn-primary"
                        >
                          {banner.buttonText}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to {process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            High-speed internet services for your home and business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/packages"
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              View Packages
            </Link>
            <Link
              href="/contact"
              className="bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-400 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Notices Section */}
      {notices.length > 0 && (
        <section className="py-12 bg-yellow-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-6 text-center">Notices</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {notices.map((notice) => (
                <div
                  key={notice._id}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <h3 className="text-xl font-semibold mb-2">{notice.title}</h3>
                  {notice.description && (
                    <p className="text-gray-600">{notice.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Packages Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Packages</h2>
          {loading ? (
            <div className="text-center">Loading packages...</div>
          ) : packages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div
                  key={pkg._id}
                  className="card-rounded bg-white p-8 border-2 border-gray-100 hover:border-primary transition-all hover:shadow-lg"
                >
                  <h3 className="text-2xl font-bold mb-4">{pkg.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">
                      {pkg.speed}
                    </span>
                    <span className="text-gray-600 ml-2">Mbps</span>
                  </div>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">
                      ৳{pkg.price}
                    </span>
                    <span className="text-gray-600 ml-2">/month</span>
                  </div>
                  {pkg.description && (
                    <p className="text-gray-600 mb-6">{pkg.description}</p>
                  )}
                  <Link
                    href="/packages"
                    className="gradient-button text-white px-6 py-3 rounded-xl block text-center"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500">
              No packages available at the moment.
            </div>
          )}
          <div className="text-center mt-8">
            <Link
              href="/packages"
              className="text-primary font-semibold hover:underline"
            >
              View All Packages →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">
              What Our Customers Say
            </h2>
            <div className="relative">
              <div className="carousel carousel-center w-full space-x-4">
                {testimonials.slice(0, 10).map((testimonial, index) => (
                  <div
                    key={testimonial._id}
                    className={`carousel-item ${
                      index === testimonialIndex ? "block" : "hidden"
                    } w-full md:w-1/3`}
                  >
                    <div className="card-rounded bg-white p-6 shadow-md w-full">
                      <div className="flex items-center mb-4">
                        {testimonial.photo ? (
                          <Image
                            src={testimonial.photo}
                            alt={testimonial.name}
                            width={50}
                            height={50}
                            className="rounded-full mr-4"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-4">
                            {testimonial.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <div className="flex text-yellow-400">
                            {"★".repeat(testimonial.rating)}
                            {"☆".repeat(5 - testimonial.rating)}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600">{testimonial.message}</p>
                    </div>
                  </div>
                ))}
              </div>
              {testimonials.length > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                  {testimonials.slice(0, 10).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setTestimonialIndex(index)}
                      className={`btn btn-sm ${
                        index === testimonialIndex ? "btn-primary" : "btn-ghost"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us today to find the perfect internet package for you
          </p>
          <Link
            href="/contact"
            className="bg-white text-primary px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
