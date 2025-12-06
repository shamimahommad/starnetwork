"use client";

import { useEffect, useState } from "react";

interface FAQ {
  _id: string;
  question: string;
  answer: string;
  category?: string;
}

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    async function fetchFAQs() {
      try {
        const res = await fetch("/api/faqs");
        const data = await res.json();
        setFaqs(data);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFAQs();
  }, []);

  const groupedFAQs = faqs.reduce((acc, faq) => {
    const category = faq.category || "General";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(faq);
    return acc;
  }, {} as Record<string, FAQ[]>);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our services
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading FAQs...</div>
        ) : faqs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No FAQs available at the moment.
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedFAQs).map(([category, categoryFaqs]) => (
              <div key={category}>
                <h2 className="text-2xl font-semibold mb-4 text-primary">
                  {category}
                </h2>
                <div className="space-y-4">
                  {categoryFaqs.map((faq, index) => {
                    const globalIndex = faqs.indexOf(faq);
                    return (
                      <div
                        key={faq._id}
                        className="collapse collapse-plus bg-base-100 shadow-md"
                      >
                        <input
                          type="checkbox"
                          checked={openIndex === globalIndex}
                          onChange={() =>
                            setOpenIndex(openIndex === globalIndex ? null : globalIndex)
                          }
                        />
                        <div className="collapse-title text-xl font-medium">
                          {faq.question}
                        </div>
                        <div className="collapse-content">
                          <p className="text-gray-600 whitespace-pre-line">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
