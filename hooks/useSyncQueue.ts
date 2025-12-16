"use client";

import { SyncAction, Note } from "@/types/note";
import { v4 as uuid } from "uuid";

const KEY = "syncQueue";

export function useSyncQueue() {
  const getQueue = (): SyncAction[] =>
    JSON.parse(localStorage.getItem(KEY) || "[]");

  const saveQueue = (queue: SyncAction[]) =>
    localStorage.setItem(KEY, JSON.stringify(queue));

  const enqueue = (type: SyncAction["type"], payload: Note) => {
    const queue = getQueue();
    queue.push({
      actionId: uuid(),
      type,
      payload,
      timestamp: Date.now(),
    });
    saveQueue(queue);
  };

  const remove = (id: string) => {
    saveQueue(getQueue().filter(a => a.actionId !== id));
  };

  return { getQueue, enqueue, remove };
}
