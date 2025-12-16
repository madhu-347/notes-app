export type SyncStatus = "pending" | "synced";

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  syncStatus: "pending" | "synced";
}


export interface SyncAction {
  actionId: string;
  type: "CREATE" | "UPDATE" | "DELETE";
  payload: Note;
  timestamp: number;
}
