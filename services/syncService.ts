import { SyncAction } from "@/types/note";

export async function syncAction(_: SyncAction) {
  await new Promise(res => setTimeout(res, 600));
  return { success: true };
}
