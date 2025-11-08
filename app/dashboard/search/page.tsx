"use client";

import { useState } from "react";
import SearchFilters, { SearchFiltersData } from "@/components/search/SearchFilters";
import HostCard from "@/components/search/HostCard";

interface Host {
  id: string;
  user: {
    id: string;
    name: string | null;
    role: string | null;
    university: {
      name: string;
    } | null;
  };
  city: string | null;
  state: string | null;
  bio: string | null;
  maxGuests: number;
  isAvailable: boolean;
}

export default function SearchPage() {
  const [hosts, setHosts] = useState<Host[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters: SearchFiltersData) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.city) params.append("city", filters.city);
      if (filters.state) params.append("state", filters.state);
      if (filters.universityId) params.append("universityId", filters.universityId);
      if (filters.role) params.append("role", filters.role);
      if (filters.isAvailable !== undefined) {
        params.append("isAvailable", filters.isAvailable.toString());
      }

      const response = await fetch(`/api/search?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        console.error(data.error);
        return;
      }

      setHosts(data);
    } catch (error) {
      console.error("Error searching hosts:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-2xl font-bold mb-6">Search Hosts</h1>

      <div className="mb-6">
        <SearchFilters onSearch={handleSearch} />
      </div>

      {loading ? (
        <div>Searching...</div>
      ) : hosts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No hosts found. Try adjusting your search filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hosts.map((host) => (
            <HostCard key={host.id} host={host} />
          ))}
        </div>
      )}
    </div>
  );
}

