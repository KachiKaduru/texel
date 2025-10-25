"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ReportsPage() {
  const router = useRouter();
  const [summary, setSummary] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In future: send summary to API for report generation
    router.push("/reports");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gray-50">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mb-16">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          Welcome to <span className="text-blue-600">Texel</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Generate polished reports from your summaries — instantly and in any format you prefer.
        </p>
      </section>

      {/* Input Section */}
      <section className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-6 border border-gray-100">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label htmlFor="summary" className="text-sm font-medium text-gray-700">
            Enter your summary
          </label>
          <textarea
            id="summary"
            className="w-full min-h-[150px] p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Write or paste your summary here..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />

          <button
            type="submit"
            disabled={!summary.trim()}
            className="w-full py-3 mt-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
          >
            Generate Report
          </button>
        </form>
      </section>

      {/* Future Features Section */}
      <section className="mt-16 text-center text-gray-500">
        <p>Coming soon: Paraphrasing, Email Builder, and more!</p>
      </section>
    </main>
  );
}
