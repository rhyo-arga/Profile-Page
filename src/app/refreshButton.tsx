'use client';

import { useRouter } from 'next/navigation';

export default function RefreshButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.refresh()}
      className="w-full bg-sky-500 text-white font-semibold py-3 px-4 
                 hover:bg-sky-600 transition-colors duration-200 rounded-lg shadow-md flex items-center justify-center"
    >
      🔄 Refresh
    </button>
  );
}