"use client";

import { useEffect, useState } from "react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface Props {
  pendingCount: number;
}

export default function SyncStatusBar({ pendingCount }: Props) {
  const isOnline = useOnlineStatus();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (isOnline && pendingCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-full bg-black px-4 py-2 text-sm text-white shadow-lg">
        <span
          className={`h-2.5 w-2.5 rounded-full ring-1 ring-white/70 ${
            isOnline ? "bg-yellow-400" : "bg-red-500"
          }`}
        />
        <span>
          {!isOnline
            ? "Offline — changes will sync automatically"
            : `${pendingCount} change${pendingCount > 1 ? "s" : ""} pending sync`}
        </span>
      </div>
    </div>
  );
}
