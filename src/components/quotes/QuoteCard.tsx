"use client";

import React from "react";
import { Quote } from "@/types";

interface QuoteCardProps {
  quote: Quote;
  onVote?: (quoteId: string) => void;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, onVote }) => {
  const handleVoteClick = () => {
    if (onVote && !quote.hasVoted) {
      // Only call onVote if not already voted
      onVote(quote.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out border border-gray-200 flex flex-col">
      <p className="text-xl font-semibold text-gray-800 leading-relaxed mb-3 flex-grow">
        &quot;{quote.content}&quot;
      </p>
      {quote.author && (
        <p className="text-gray-600 text-right italic mb-4">- {quote.author}</p>
      )}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        <span className="text-blue-700 font-bold text-lg">
          Votes: {quote.votes}
        </span>
        <button
          onClick={handleVoteClick}
          disabled={quote.hasVoted} // <-- DISABLE BUTTON IF HASVOTED IS TRUE
          className={`
            px-4 py-2 rounded-full font-medium text-sm transition-colors duration-200 ease-in-out
            ${
              quote.hasVoted // <-- CONDITIONAL STYLING
                ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 text-white"
            }
          `}
        >
          {quote.hasVoted ? "Voted" : "Vote Up"}
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2 text-right">
        Created: {new Date(quote.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
};

export default QuoteCard;
