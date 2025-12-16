"use client";

import { useEffect, useState } from "react";
import { Note } from "@/types/note";
import { loadNotes, saveNotes } from "@/services/notesStorage";
import { useSyncQueue } from "./useSyncQueue";
import { getRandomNoteColor } from "@/utils/noteColors";
import { v4 as uuid } from "uuid";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { enqueue } = useSyncQueue();

  useEffect(() => {
    setNotes(loadNotes());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveNotes(notes);
  }, [notes, hydrated]);

  const createNote = (title: string, content: string) => {
    const now = new Date().toISOString();
    const note: Note = {
      id: uuid(),
      title,
      content,
      color: getRandomNoteColor(),
      pinned: false,
      createdAt: now,
      updatedAt: now,
      syncStatus: "pending",
    };
    setNotes(prev => [note, ...prev]);
    enqueue("CREATE", note);
  };

  const updateNote = (updated: Note) => {
  const note: Note = {
    ...updated,
    updatedAt: new Date().toISOString(),
    syncStatus: "pending",
  };

  setNotes(prev =>
    prev.map(n => (n.id === note.id ? note : n))
  );

  enqueue("UPDATE", note);
};


  const deleteNote = (id: string) => {
    const target = notes.find(n => n.id === id);
    if (!target) return;
    setNotes(prev => prev.filter(n => n.id !== id));
    enqueue("DELETE", target);
  };

  const togglePin = (id: string) => {
    setNotes(prev =>
        prev.map(note =>
        note.id === id
            ? {
                ...note,
                pinned: !note.pinned,
                updatedAt: new Date().toISOString(),
            }
            : note
        )
    );
    };


  const markAsSynced = (id: string) => {
    setNotes(prev =>
      prev.map(n =>
        n.id === id ? { ...n, syncStatus: "synced" } : n
      )
    );
  };

 const sortedNotes = [...notes].sort((a, b) => {
  // 1. Pinned notes first
    if (a.pinned !== b.pinned) {
        return a.pinned ? -1 : 1;
    }

    // 2. Newest updated first
    return (
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
    );
    });


  return {
    notes: sortedNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    markAsSynced,
  };
}
