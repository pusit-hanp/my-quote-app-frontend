"use client";

import React, { useState, useEffect, memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Quote } from "@/types";
import QuoteCard from "@/components/quotes/QuoteCard";
import useDebounce from "@/hooks/useDebounce";

const QuotesPage: React.FC = memo(() => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500); // Debounce by 500ms

  const router = useRouter();

  // Function to fetch quotes
  const fetchQuotes = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        router.push("/login");
        return;
      }

      const url = new URL(`${process.env.NEXT_PUBLIC_BACKEND_URL}/quotes`);
      if (debouncedSearchTerm) {
        url.searchParams.append("q", debouncedSearchTerm);
      }
      console.log("[QuotesPage] Fetching quotes from:", url.toString());

      const response = await fetch(url.toString(), {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || `Failed to fetch quotes: ${response.statusText}`
        );
      }

      const data: Quote[] = await response.json();
      setQuotes(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
        if (
          err.message.includes("401") ||
          err.message.includes("Unauthorized")
        ) {
          localStorage.removeItem("authToken");
          router.push("/login");
        }
      } else {
        setError("An unexpected error occurred while fetching quotes.");
      }
    } finally {
      setLoading(false);
    }
    // Dependencies for useCallback: List everything from the outer scope that fetchQuotes uses
  }, [debouncedSearchTerm, router, setQuotes, setLoading, setError]);

  // Fetch quotes when the component mounts or debouncedSearchTerm changes
  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]); // Dependency array: fetch when debounced search term changes

  // Handles input change, updates searchTerm state immediately
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Function to handle a vote from a QuoteCard
  const handleVote = async (quoteId: string) => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/quotes/${quoteId}/vote`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || `Failed to vote: ${response.statusText}`
        );
      }

      const updatedQuote: Quote = await response.json(); // Backend sends back the updated quote

      // Update the local state to reflect the new vote count
      setQuotes((prevQuotes) =>
        prevQuotes.map((q) =>
          q.id === updatedQuote.id
            ? { ...updatedQuote, hasVoted: true } // Create new object with hasVoted: true
            : q
        )
      );
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
        // Handle specific errors, e.g., if user already voted
        if (err.message.includes("already voted")) {
          // This depends on your backend's error message
          alert("You have already voted for this quote!");
        } else {
          alert(`Error voting: ${err.message}`);
        }
      } else {
        setError("An unexpected error occurred during voting.");
      }
    }
  };

  return (
    <div className="container mx-auto p-4 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Quotes</h1>
        <button
          onClick={() => router.push("/quotes/create")} // Route to a new quote creation page
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-md font-medium transition duration-200"
        >
          Add New Quote
        </button>
      </div>

      {/* This search input field remains static in the DOM, which helps maintain focus */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search quotes by content or author..."
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm} // Input value directly tied to searchTerm
          onChange={handleSearchChange}
        />
      </div>

      {/* --- START: DYNAMIC CONTENT AREA (this section's content changes) --- */}
      {loading ? ( // If loading, show loading message
        <p className="text-gray-600 text-center text-lg mt-10">
          Loading quotes...
        </p>
      ) : error ? ( // Else if error, show error message
        <p className="text-red-500 text-center text-lg mt-10">Error: {error}</p>
      ) : quotes.length === 0 ? ( // Else if no quotes and no error, show empty message
        <p className="text-gray-600 text-center text-lg mt-10">
          No quotes found. Try adding some or adjusting your search!
        </p>
      ) : (
        // Else (quotes exist), show the list of quotes
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map((quote) => (
            <QuoteCard
              key={quote.id}
              quote={quote}
              onVote={handleVote} // Pass the vote handler to the card
            />
          ))}
        </div>
      )}
      {/* --- END: DYNAMIC CONTENT AREA --- */}
    </div>
  );
});

QuotesPage.displayName = "QuotesPage";

export default QuotesPage;
