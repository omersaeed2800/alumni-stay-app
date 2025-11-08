"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface ProfileFormData {
  bio?: string;
  city: string;
  state: string;
  gender: "male" | "female" | "other";
  role: "student" | "alumni";
  maxGuests: number;
  isAvailable: boolean;
}

export default function ProfileForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ProfileFormData>({
    city: "",
    state: "",
    gender: "male",
    role: "student",
    maxGuests: 1,
    isAvailable: true,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load existing profile if available
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setFormData({
            bio: data.bio || "",
            city: data.city || "",
            state: data.state || "",
            gender: data.user?.gender || "male",
            role: data.user?.role || "student",
            maxGuests: data.maxGuests || 1,
            isAvailable: data.isAvailable ?? true,
          });
        }
      })
      .catch(() => {
        // Profile doesn't exist yet, that's okay
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to save profile");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div>
        <label htmlFor="gender" className="block text-sm font-medium mb-1">
          Gender *
        </label>
        <select
          id="gender"
          required
          value={formData.gender}
          onChange={(e) =>
            setFormData({
              ...formData,
              gender: e.target.value as "male" | "female" | "other",
            })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium mb-1">
          Role *
        </label>
        <select
          id="role"
          required
          value={formData.role}
          onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value as "student" | "alumni",
            })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="student">Student</option>
          <option value="alumni">Alumni</option>
        </select>
      </div>

      <div>
        <label htmlFor="city" className="block text-sm font-medium mb-1">
          City *
        </label>
        <input
          id="city"
          type="text"
          required
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="state" className="block text-sm font-medium mb-1">
          State *
        </label>
        <input
          id="state"
          type="text"
          required
          value={formData.state}
          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="maxGuests" className="block text-sm font-medium mb-1">
          Max Guests *
        </label>
        <input
          id="maxGuests"
          type="number"
          required
          min="1"
          max="10"
          value={formData.maxGuests}
          onChange={(e) =>
            setFormData({ ...formData, maxGuests: parseInt(e.target.value) })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium mb-1">
          Bio
        </label>
        <textarea
          id="bio"
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          rows={4}
        />
      </div>

      <div className="flex items-center">
        <input
          id="isAvailable"
          type="checkbox"
          checked={formData.isAvailable}
          onChange={(e) =>
            setFormData({ ...formData, isAvailable: e.target.checked })
          }
          className="mr-2"
        />
        <label htmlFor="isAvailable" className="text-sm font-medium">
          Available to host
        </label>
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
        {loading ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}

