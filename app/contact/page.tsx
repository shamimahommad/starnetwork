"use client";

import { useEffect, useState } from "react";

interface ContactInfo {
  hotline?: string;
  support?: string;
  email?: string;
  address?: string;
  whatsapp?: string;
  mapEmbed?: string;
}

export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchContactInfo() {
      try {
        const res = await fetch("/api/contact");
        const data = await res.json();
        setContactInfo(data);
      } catch (error) {
        console.error("Error fetching contact info:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchContactInfo();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // In a real app, you'd send this to an API endpoint
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setSubmitting(false);
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Contact Us</h1>
        <p className="text-center text-gray-600 mb-12">
          Get in touch with us for any inquiries or support
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="card-rounded bg-white p-8 shadow-md">
            <h2 className="text-2xl font-semibold mb-6 text-primary">
              Contact Information
            </h2>
            <div className="space-y-4">
              {contactInfo.hotline && (
                <div>
                  <h3 className="font-semibold text-gray-700">Hotline</h3>
                  <a
                    href={`tel:${contactInfo.hotline}`}
                    className="text-primary hover:underline"
                  >
                    {contactInfo.hotline}
                  </a>
                </div>
              )}
              {contactInfo.support && (
                <div>
                  <h3 className="font-semibold text-gray-700">Support</h3>
                  <a
                    href={`tel:${contactInfo.support}`}
                    className="text-primary hover:underline"
                  >
                    {contactInfo.support}
                  </a>
                </div>
              )}
              {contactInfo.email && (
                <div>
                  <h3 className="font-semibold text-gray-700">Email</h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-primary hover:underline"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              )}
              {contactInfo.whatsapp && (
                <div>
                  <h3 className="font-semibold text-gray-700">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {contactInfo.whatsapp}
                  </a>
                </div>
              )}
              {contactInfo.address && (
                <div>
                  <h3 className="font-semibold text-gray-700">Address</h3>
                  <p className="text-gray-600">{contactInfo.address}</p>
                </div>
              )}
            </div>

            {contactInfo.mapEmbed && (
              <div className="mt-8">
                <h3 className="font-semibold text-gray-700 mb-4">Location</h3>
                <div
                  className="w-full h-64 rounded-lg overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: contactInfo.mapEmbed }}
                />
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="card-rounded bg-white p-8 shadow-md">
            <h2 className="text-2xl font-semibold mb-6 text-primary">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="gradient-button text-white px-6 py-3 rounded-xl w-full disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

