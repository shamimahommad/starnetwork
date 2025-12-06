"use client";

import { useEffect, useState } from "react";

interface ContactInfo {
  _id?: string;
  hotline?: string;
  support?: string;
  email?: string;
  address?: string;
  whatsapp?: string;
  mapEmbed?: string;
}

export default function AdminContactPage() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<ContactInfo>({
    hotline: "",
    support: "",
    email: "",
    address: "",
    whatsapp: "",
    mapEmbed: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  async function fetchContactInfo() {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      setContactInfo(data);
      setFormData(data);
    } catch (error) {
      console.error("Error fetching contact info:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      await fetchContactInfo();
      alert("Contact information updated successfully!");
    } catch (error) {
      console.error("Error saving contact info:", error);
      alert("Error saving contact information");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Contact Information</h1>

      <div className="card-rounded bg-white p-6 shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Hotline</label>
              <input
                type="text"
                value={formData.hotline || ""}
                onChange={(e) =>
                  setFormData({ ...formData, hotline: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Support</label>
              <input
                type="text"
                value={formData.support || ""}
                onChange={(e) =>
                  setFormData({ ...formData, support: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={formData.email || ""}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">WhatsApp</label>
              <input
                type="text"
                value={formData.whatsapp || ""}
                onChange={(e) =>
                  setFormData({ ...formData, whatsapp: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <textarea
              value={formData.address || ""}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Map Embed (HTML)
            </label>
            <textarea
              value={formData.mapEmbed || ""}
              onChange={(e) =>
                setFormData({ ...formData, mapEmbed: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg font-mono text-sm"
              rows={5}
              placeholder='<iframe src="..."></iframe>'
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="gradient-button text-white px-6 py-3 rounded-xl disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

