"use client";

import { useState } from "react";

interface SearchFiltersProps {
  onSearch: (filters: SearchFiltersData) => void;
}

export interface SearchFiltersData {
  city?: string;
  state?: string;
  universityId?: string;
  role?: string;
  isAvailable?: boolean;
}

export default function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [filters, setFilters] = useState<SearchFiltersData>({
    isAvailable: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">City</label>
          <input
            type="text"
            value={filters.city || ""}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Boston"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">State</label>
          <input
            type="text"
            value={filters.state || ""}
            onChange={(e) => setFilters({ ...filters, state: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="MA"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Role</label>
          <select
            value={filters.role || ""}
            onChange={(e) =>
              setFilters({ ...filters, role: e.target.value || undefined })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="student">Student</option>
            <option value="alumni">Alumni</option>
          </select>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="isAvailable"
            checked={filters.isAvailable ?? true}
            onChange={(e) =>
              setFilters({ ...filters, isAvailable: e.target.checked })
            }
            className="mr-2"
          />
          <label htmlFor="isAvailable" className="text-sm font-medium">
            Available only
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}

