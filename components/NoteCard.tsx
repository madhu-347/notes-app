import { Note } from "@/types/note";
import { Pin , PinOff, Trash2 } from "lucide-react"
import { toast } from "sonner";

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onPin,
}: {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
  onPin: () => void;
}) {

    const STATUS_DOT: Record<
        "synced" | "pending" | "error",
        { color: string; label: string }
        > = {
        synced: {
            color: "bg-green-500",
            label: "Synced",
        },
        pending: {
            color: "bg-yellow-500 animate-pulse",
            label: "Syncing",
        },
        error: {
            color: "bg-red-500",
            label: "Sync failed",
        },
        };

        const status = STATUS_DOT[note.syncStatus];
  return (
    <div
      onClick={onEdit}
      className={`relative cursor-pointer rounded-2xl p-5 pr-15 shadow-sm transition 
                  hover:-translate-y-1 hover:shadow-md min-h-55  ${note.color}`}
    >
      {/* Pin */}
      <button
        onClick={e => {
          e.stopPropagation();
          onPin();
        }}
        className="absolute right-3 top-3 rounded-full bg-black px-2 py-2 text-xs hover:bg-black/80"
      >
        {note.pinned ? <PinOff className="text-white"/> : <Pin className="text-white"/>}
      </button>

      {/* Title */}
      <h3 className="mb-2 line-clamp-2 font-semibold text-gray-900">
        {note.title || "Untitled"}
      </h3>

      {/* Content */}
      <p className="line-clamp-4 text-sm text-gray-700">
        {note.content}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-600">
            {/* Status dot */}
            <div title={status.label} className={` absolute bottom-5 h-3 w-3 rounded-full ${status.color} ring-3 ring-black/60 shadow-sm`}/>

        <button
          onClick={e => {
            e.stopPropagation();
            onDelete();
            toast.error("Note deleted", { icon: <Trash2 className="w-5 h-5 text-black"/> });
          }}
          className="absolute right-3 bottom-3 rounded-full bg-black px-2 py-2 text-xs hover:bg-black/80"
        >
          <Trash2 className="text-white"/>
        </button>
      </div>
    </div>
  );
}
