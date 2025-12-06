"use client";

import { useEffect, useState } from "react";

interface Notice {
  _id: string;
  title: string;
  description?: string;
}

export default function NoticeBar() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    async function fetchNotice() {
      try {
        const res = await fetch("/api/notices");
        const data = await res.json();
        const activeNotices = data.filter((n: Notice & { status: boolean }) => n.status);
        if (activeNotices.length > 0) {
          const latestNotice = activeNotices[0];
          const dismissed = localStorage.getItem(`notice-${latestNotice._id}`);
          if (!dismissed) {
            setNotice(latestNotice);
          }
        }
      } catch (error) {
        console.error("Error fetching notice:", error);
      }
    }

    fetchNotice();
  }, []);

  function handleClose() {
    if (notice) {
      localStorage.setItem(`notice-${notice._id}`, "dismissed");
      setIsVisible(false);
    }
  }

  if (!notice || !isVisible) {
    return null;
  }

  return (
    <div className="bg-yellow-500 text-white py-2 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <div>
            <span className="font-semibold">{notice.title}</span>
            {notice.description && (
              <span className="ml-2">{notice.description}</span>
            )}
          </div>
        </div>
        <button
          onClick={handleClose}
          className="hover:bg-yellow-600 rounded p-1 transition-colors"
          aria-label="Close notice"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

