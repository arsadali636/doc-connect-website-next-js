'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to error monitoring service (not console in production)
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={32} className="text-[#D92D20]" />
        </div>
        <h1 className="text-2xl font-bold text-[#101828] mb-3">Something Went Wrong</h1>
        <p className="text-[#667085] mb-8 leading-relaxed">
          We encountered an unexpected error. This has been noted and our team
          will look into it. Please try again or navigate back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="btn-primary text-base px-7 py-3.5 inline-flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Try Again
          </button>
          <Link href="/" className="btn-secondary text-base px-7 py-3.5 inline-flex items-center gap-2">
            <Home size={18} />
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
