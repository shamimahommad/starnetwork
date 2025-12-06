"use client";

import { useEffect, useState } from "react";

interface Setting {
  key: string;
  value: string;
  type: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, Setting>>({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    key: "",
    value: "",
    type: "text",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      setSettings(data);
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      fetchSettings();
      resetForm();
    } catch (error) {
      console.error("Error saving setting:", error);
      alert("Error saving setting");
    }
  }

  async function handleDelete(key: string) {
    if (!confirm(`Are you sure you want to delete the setting "${key}"?`))
      return;
    try {
      await fetch(`/api/settings/${encodeURIComponent(key)}`, {
        method: "DELETE",
      });
      fetchSettings();
    } catch (error) {
      console.error("Error deleting setting:", error);
      alert("Error deleting setting");
    }
  }

  function resetForm() {
    setFormData({
      key: "",
      value: "",
      type: "text",
    });
    setShowForm(false);
  }

  function handleEdit(key: string, setting: Setting) {
    setFormData({
      key: setting.key,
      value: setting.value,
      type: setting.type,
    });
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Settings</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="gradient-button text-white px-6 py-3 rounded-xl"
        >
          + Add Setting
        </button>
      </div>

      {showForm && (
        <div className="card-rounded bg-white p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4">Add/Update Setting</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Key</label>
                <input
                  type="text"
                  required
                  value={formData.key}
                  onChange={(e) =>
                    setFormData({ ...formData, key: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g., site_title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="text">Text</option>
                  <option value="image">Image</option>
                  <option value="url">URL</option>
                  <option value="json">JSON</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Value</label>
              {formData.type === "json" ? (
                <textarea
                  required
                  value={formData.value}
                  onChange={(e) =>
                    setFormData({ ...formData, value: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg font-mono"
                  rows={5}
                  placeholder='{"key": "value"}'
                />
              ) : (
                <input
                  type={formData.type === "url" ? "url" : "text"}
                  required
                  value={formData.value}
                  onChange={(e) =>
                    setFormData({ ...formData, value: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter value"
                />
              )}
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="gradient-button text-white px-6 py-2 rounded-xl"
              >
                Save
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
                  Key
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {Object.entries(settings).map(([key, setting]) => (
                <tr key={key}>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-sm">
                    {key}
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-md truncate">
                      {setting.type === "image" || setting.type === "url" ? (
                        <a
                          href={setting.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {setting.value}
                        </a>
                      ) : (
                        <span className="text-sm">{setting.value}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {setting.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap space-x-2">
                    <button
                      onClick={() => handleEdit(key, setting)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(key)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {Object.keys(settings).length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No settings found. Add your first setting above.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

