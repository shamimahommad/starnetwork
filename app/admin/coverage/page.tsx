"use client";

import { useEffect, useState } from "react";

interface CoverageArea {
  _id: string;
  name: string;
  lat?: number;
  lng?: number;
  description?: string;
}

export default function AdminCoveragePage() {
  const [areas, setAreas] = useState<CoverageArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<CoverageArea | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    lat: "",
    lng: "",
    description: "",
  });

  useEffect(() => {
    fetchAreas();
  }, []);

  async function fetchAreas() {
    try {
      const res = await fetch("/api/coverage");
      const data = await res.json();
      setAreas(data);
    } catch (error) {
      console.error("Error fetching areas:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        lat: formData.lat ? Number(formData.lat) : undefined,
        lng: formData.lng ? Number(formData.lng) : undefined,
      };

      if (editing) {
        await fetch(`/api/coverage/${editing._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/coverage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      fetchAreas();
      resetForm();
    } catch (error) {
      console.error("Error saving area:", error);
      alert("Error saving coverage area");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/coverage/${id}`, { method: "DELETE" });
      fetchAreas();
    } catch (error) {
      console.error("Error deleting area:", error);
    }
  }

  function resetForm() {
    setFormData({ name: "", lat: "", lng: "", description: "" });
    setEditing(null);
    setShowForm(false);
  }

  function handleEdit(area: CoverageArea) {
    setEditing(area);
    setFormData({
      name: area.name,
      lat: area.lat?.toString() || "",
      lng: area.lng?.toString() || "",
      description: area.description || "",
    });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Coverage Areas</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="gradient-button text-white px-6 py-3 rounded-xl"
        >
          + Add Area
        </button>
      </div>

      {showForm && (
        <div className="card-rounded bg-white p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4">
            {editing ? "Edit Area" : "Add New Area"}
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
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Latitude
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.lat}
                  onChange={(e) =>
                    setFormData({ ...formData, lat: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Longitude
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.lng}
                  onChange={(e) =>
                    setFormData({ ...formData, lng: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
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
                  Coordinates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {areas.map((area) => (
                <tr key={area._id}>
                  <td className="px-6 py-4">{area.name}</td>
                  <td className="px-6 py-4">
                    {area.lat && area.lng
                      ? `${area.lat.toFixed(4)}, ${area.lng.toFixed(4)}`
                      : "N/A"}
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    <button
                      onClick={() => handleEdit(area)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(area._id)}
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

