"use client";

import { useEffect, useState } from "react";

interface PaymentMethod {
  _id: string;
  name: string;
  account?: string;
  paymentLink?: string;
  qrCode?: string;
  instructions?: string;
}

export default function AdminPaymentMethodsPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PaymentMethod | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    account: "",
    paymentLink: "",
    qrCode: "",
    instructions: "",
  });

  useEffect(() => {
    fetchMethods();
  }, []);

  async function fetchMethods() {
    try {
      const res = await fetch("/api/payment-methods");
      const data = await res.json();
      setMethods(data);
    } catch (error) {
      console.error("Error fetching methods:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await fetch(`/api/payment-methods/${editing._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch("/api/payment-methods", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      fetchMethods();
      resetForm();
    } catch (error) {
      console.error("Error saving method:", error);
      alert("Error saving payment method");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/payment-methods/${id}`, { method: "DELETE" });
      fetchMethods();
    } catch (error) {
      console.error("Error deleting method:", error);
    }
  }

  function resetForm() {
    setFormData({
      name: "",
      account: "",
      paymentLink: "",
      qrCode: "",
      instructions: "",
    });
    setEditing(null);
    setShowForm(false);
  }

  function handleEdit(method: PaymentMethod) {
    setEditing(method);
    setFormData({
      name: method.name,
      account: method.account || "",
      paymentLink: method.paymentLink || "",
      qrCode: method.qrCode || "",
      instructions: method.instructions || "",
    });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Payment Methods</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="gradient-button text-white px-6 py-3 rounded-xl"
        >
          + Add Method
        </button>
      </div>

      {showForm && (
        <div className="card-rounded bg-white p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4">
            {editing ? "Edit Method" : "Add New Method"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="e.g., bKash, Nagad, Rocket"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Account</label>
              <input
                type="text"
                value={formData.account}
                onChange={(e) =>
                  setFormData({ ...formData, account: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Payment Link
              </label>
              <input
                type="url"
                value={formData.paymentLink}
                onChange={(e) =>
                  setFormData({ ...formData, paymentLink: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                QR Code URL
              </label>
              <input
                type="url"
                value={formData.qrCode}
                onChange={(e) =>
                  setFormData({ ...formData, qrCode: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Instructions
              </label>
              <textarea
                value={formData.instructions}
                onChange={(e) =>
                  setFormData({ ...formData, instructions: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                rows={3}
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="gradient-button text-white px-6 py-2 rounded-xl"
              >
                {editing ? "Update" : "Create"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="card-rounded bg-white shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Account
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {methods.map((method) => (
                <tr key={method._id}>
                  <td className="px-6 py-4">{method.name}</td>
                  <td className="px-6 py-4">{method.account || "N/A"}</td>
                  <td className="px-6 py-4 space-x-2">
                    <button
                      onClick={() => handleEdit(method)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(method._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

