import { NotebookPen } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-30 text-center">
        <div className="mb-6 rounded-full bg-gray-100 p-4 text-2xl"><NotebookPen className="text-black" /></div>
        <h3 className="text-lg font-medium">No notes yet</h3>
        <p className="mt-1 max-w-sm text-md text-gray-500">
            Create your first note. Each note gets a unique color to help you
            visually organize ideas.
        </p>
    </div>

  );
}
