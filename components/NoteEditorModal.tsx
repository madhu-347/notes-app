"use client";

import { Note } from "@/types/note";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  open: boolean;
  note?: Note | null;
  onClose: () => void;
  onSave: (data: { title: string; content: string }) => void;
}

export default function NoteEditorModal({
  open,
  note,
  onClose,
  onSave,
}: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!open) return;

    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [note, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl"
          >
            {/* Header */}
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-gray-900">
                {note ? "Edit note" : "New note"}
              </h2>
              <p className="text-sm text-gray-500">
                {note
                  ? "Update your note"
                  : "Write something worth remembering"}
              </p>
            </div>

            {/* TITLE INPUT (clearly visible) */}
            <input
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="mb-4 w-full rounded-lg border border-gray-200 
                         bg-gray-50 px-4 py-3 text-lg font-semibold 
                         text-gray-900 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-black/10"
            />

            {/* CONTENT INPUT */}
            <textarea
              rows={8}
              placeholder="Start typing your note..."
              value={content}
              onChange={e => setContent(e.target.value)}
              className="w-full resize-none rounded-xl bg-gray-50 p-4 
                         text-sm text-gray-800 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-black/10"
            />

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-sm 
                           text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  onSave({ title, content });
                  onClose();
                }}
                className="rounded-lg bg-black px-5 py-2 
                           text-sm font-medium text-white 
                           hover:bg-gray-800"
              >
                Save note
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
