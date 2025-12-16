"use client";

import { useEffect } from "react";
import { useSyncQueue } from "./useSyncQueue";
import { syncAction } from "@/services/syncService";
import { useOnlineStatus } from "./useOnlineStatus";

export function useSyncRunner(onSynced: (id: string) => void) {
  const { getQueue, remove } = useSyncQueue();
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (!isOnline) return;

    const run = async () => {
      const queue = getQueue();
      if (!queue.length) return;

      for (const action of queue) {
        await syncAction(action);
        onSynced(action.payload.id);
        remove(action.actionId);
      }
    };

    run();
  });
}
