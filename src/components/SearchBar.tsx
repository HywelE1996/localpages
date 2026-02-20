"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface SearchBarProps {
  large?: boolean;
  placeholder?: string;
  defaultValue?: string;
}

export default function SearchBar({
  large = false,
  placeholder = "Search for a business or service...",
  defaultValue = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`relative flex items-center ${
          large ? "max-w-2xl" : "max-w-xl"
        } mx-auto`}
      >
        <Search
          className={`absolute left-4 text-foreground/40 ${
            large ? "w-5 h-5" : "w-4 h-4"
          }`}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-white border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${
            large
              ? "pl-12 pr-32 py-4 text-lg"
              : "pl-10 pr-24 py-3 text-base"
          }`}
        />
        <button
          type="submit"
          className={`absolute right-2 bg-primary text-white rounded-full hover:bg-primary-light transition-colors font-medium ${
            large ? "px-6 py-2.5 text-base" : "px-4 py-2 text-sm"
          }`}
        >
          Search
        </button>
      </div>
    </form>
  );
}
