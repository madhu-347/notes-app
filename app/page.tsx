"use client";

import { useState, useMemo } from "react";
import { useNotes } from "@/hooks/useNotes";
import { useSyncRunner } from "@/hooks/useSyncRunner";
import PageContainer from "@/components/PageContainer";
import PageHeader from "@/components/PageHeader";
import NotesToolbar from "@/components/NotesToolBar";
import SyncStatusBar from "@/components/SyncStatusBar";
import NotesGrid from "@/components/NotesGrid";
import EmptyState from "@/components/EmptyState";
import NoteEditorModal from "@/components/NoteEditorModal";
import { Note } from "@/types/note";
import { useSyncQueue } from "@/hooks/useSyncQueue";
import ConfirmDeleteModal from "@/components/ConfirmDeleteModal";
import {Plus , PencilLine, Pencil, SquarePen , Trash2} from "lucide-react";
import { toast } from "sonner";


export default function HomePage() {
  const {
    notes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    markAsSynced,
  } = useNotes();

  useSyncRunner(markAsSynced);

  // modal state
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);

  //const { queue } = useSyncQueue();
  const pendingCount = notes.filter(
    n => n.syncStatus === "pending"
  ).length;
  // toolbar state
  const [query, setQuery] = useState("");
  const [filter, setFilter] =
    useState<"all" | "pinned" | "recent">("all");
  const [sort, setSort] =
    useState<"newest" | "oldest">("newest");

  // derived view state
  const visibleNotes = useMemo(() => {
  let result = notes;

  // Search
  if (query.trim()) {
    const q = query.toLowerCase();
    result = result.filter(
      n =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    );
  }

  // Filters
  if (filter === "pinned") {
    result = result.filter(n => n.pinned);
  }

  if (filter === "recent") {
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    result = result.filter(
      n => new Date(n.updatedAt).getTime() >= cutoff
    );
  }

  // SORT BY DATE
  return result.toSorted((a, b) => {
    // 1. Pinned notes always first
    if (a.pinned !== b.pinned) {
      return a.pinned ? -1 : 1;
    }

    // 2. Then sort by updated time
    const aTime = new Date(a.updatedAt).getTime();
    const bTime = new Date(b.updatedAt).getTime();

    return sort === "newest"
      ? bTime - aTime
      : aTime - bTime;
  });
}, [notes, query, filter, sort]);


  return (
    <PageContainer>
      {/* Header */}
      <PageHeader
        title="Notes"
        subtitle="Capture, organize, and sync your thoughts"
        action={
          <button
            onClick={() => {
              setEditingNote(null);
              setIsModalOpen(true);
            }}
            className="rounded-full bg-black px-2 py-2 text-sm font-medium text-white shadow hover:bg-gray-800"
          >
          <Plus className="w-6 h-6"/> 
          </button>
        }
      />

      {/* Toolbar */}
      <NotesToolbar
        query={query}
        onQueryChange={setQuery}
        filter={filter}
        onFilterChange={setFilter}
        sort={sort}
        onSortChange={setSort}
      />

      {/* Content */}
      {visibleNotes.length === 0 ? (
        <EmptyState />
      ) : (
        <NotesGrid
          notes={visibleNotes}
          onEdit={note => {
            setEditingNote(note);
            setIsModalOpen(true);
          }}
          onDelete={id => {
            const target = notes.find(n => n.id === id);
            if (target) setNoteToDelete(target);
          }}
          onPin={togglePin}
        />
      )}

      {/* Editor Modal */}
      <NoteEditorModal
        open={isModalOpen}
        note={editingNote}
        onClose={() => setIsModalOpen(false)}
        onSave={({ title, content }) => {
          if (editingNote) {
            updateNote({ ...editingNote, title, content });
            toast.success("Note updated" ,{ icon: <SquarePen className="w-5 h-5 text-black"/> });
          } else {
            createNote(title, content);
            toast.success("Note created",{ icon: <PencilLine className="w-5 h-5 text-black"/> });
          }
        }}
      />

      <ConfirmDeleteModal
          open={!!noteToDelete}
          title="Delete note?"
          description="Are you sure you want to delete this note? This action cannot be undone."
          onCancel={() => setNoteToDelete(null)}
          onConfirm={() => {
            if (!noteToDelete) return;
            deleteNote(noteToDelete.id);
            toast.error("Note deleted", { icon: <Trash2 className="w-5 h-5 text-black"/> });
            setNoteToDelete(null);
          }}
        />
      <SyncStatusBar pendingCount={pendingCount} />
    </PageContainer>
  );
}
