"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function RequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hostId = searchParams.get("hostId");

  const [formData, setFormData] = useState({
    hostId: hostId || "",
    message: "",
    numberOfGuests: 1,
    requestedDates: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          requestedDates: formData.requestedDates || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to create request");
        setLoading(false);
        return;
      }

      router.push("/dashboard/requests");
    } catch (err) {
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">
          Message *
        </label>
        <textarea
          id="message"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          rows={6}
          placeholder="Introduce yourself and explain your stay request..."
          minLength={10}
        />
        <p className="text-sm text-gray-500 mt-1">
          Minimum 10 characters
        </p>
      </div>

      <div>
        <label htmlFor="numberOfGuests" className="block text-sm font-medium mb-1">
          Number of Guests *
        </label>
        <input
          id="numberOfGuests"
          type="number"
          required
          min="1"
          max="10"
          value={formData.numberOfGuests}
          onChange={(e) =>
            setFormData({
              ...formData,
              numberOfGuests: parseInt(e.target.value),
            })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="requestedDates" className="block text-sm font-medium mb-1">
          Requested Dates (Optional)
        </label>
        <input
          id="requestedDates"
          type="text"
          value={formData.requestedDates}
          onChange={(e) =>
            setFormData({ ...formData, requestedDates: e.target.value })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., March 15-20, 2024"
        />
        <p className="text-sm text-gray-500 mt-1">
          Flexible dates are welcome in this favor-based system
        </p>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Sending request..." : "Send Request"}
      </button>
    </form>
  );
}

