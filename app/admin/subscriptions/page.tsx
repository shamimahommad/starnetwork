"use client";

import { useEffect, useState } from "react";

interface SubscriptionRequest {
  _id: string;
  name: string;
  email?: string;
  contactNo: string;
  district: string;
  thana: string;
  house?: string;
  flat?: string;
  installationDate: string;
  packageName: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export default function AdminSubscriptionsPage() {
  const [requests, setRequests] = useState<SubscriptionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<SubscriptionRequest | null>(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  async function fetchRequests() {
    try {
      const res = await fetch("/api/subscriptions");
      const data = await res.json();
      setRequests(data);
    } catch (error) {
      console.error("Error fetching subscription requests:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id: string, newStatus: string) {
    try {
      const res = await fetch(`/api/subscriptions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        fetchRequests();
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("An error occurred");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this request?")) return;

    try {
      const res = await fetch(`/api/subscriptions/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchRequests();
      } else {
        alert("Failed to delete request");
      }
    } catch (error) {
      console.error("Error deleting request:", error);
      alert("An error occurred");
    }
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Subscription Requests</h1>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <>
          <div className="overflow-x-auto mb-8">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Location</th>
                  <th>Package</th>
                  <th>Installation Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td>{request.name}</td>
                    <td>{request.contactNo}</td>
                    <td>
                      {request.thana}, {request.district}
                    </td>
                    <td>{request.packageName}</td>
                    <td>
                      {new Date(request.installationDate).toLocaleDateString()}
                    </td>
                    <td>
                      <select
                        value={request.status}
                        onChange={(e) =>
                          handleStatusChange(request._id, e.target.value)
                        }
                        className={`select select-sm ${
                          request.status === "Installed"
                            ? "select-success"
                            : request.status === "Rejected"
                            ? "select-error"
                            : request.status === "Contacted"
                            ? "select-warning"
                            : "select-info"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Installed">Installed</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          className="btn btn-sm btn-primary"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(request._id)}
                          className="btn btn-sm btn-error"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedRequest && (
            <div className="modal modal-open">
              <div className="modal-box">
                <h3 className="font-bold text-lg mb-4">
                  Subscription Request Details
                </h3>
                <div className="space-y-2">
                  <p>
                    <strong>Name:</strong> {selectedRequest.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedRequest.email || "N/A"}
                  </p>
                  <p>
                    <strong>Contact No:</strong> {selectedRequest.contactNo}
                  </p>
                  <p>
                    <strong>District:</strong> {selectedRequest.district}
                  </p>
                  <p>
                    <strong>Thana:</strong> {selectedRequest.thana}
                  </p>
                  {selectedRequest.house && (
                    <p>
                      <strong>House:</strong> {selectedRequest.house}
                    </p>
                  )}
                  {selectedRequest.flat && (
                    <p>
                      <strong>Flat:</strong> {selectedRequest.flat}
                    </p>
                  )}
                  <p>
                    <strong>Installation Date:</strong>{" "}
                    {new Date(selectedRequest.installationDate).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Package:</strong> {selectedRequest.packageName}
                  </p>
                  {selectedRequest.notes && (
                    <p>
                      <strong>Notes:</strong> {selectedRequest.notes}
                    </p>
                  )}
                  <p>
                    <strong>Status:</strong> {selectedRequest.status}
                  </p>
                  <p>
                    <strong>Submitted:</strong>{" "}
                    {new Date(selectedRequest.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="modal-action">
                  <button
                    onClick={() => setSelectedRequest(null)}
                    className="btn"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
