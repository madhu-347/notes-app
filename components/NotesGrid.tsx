import { Note } from "@/types/note";
import NoteCard from "./NoteCard";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

export default function NotesGrid({
  notes,
  onEdit,
  onDelete,
  onPin,
}: {
  notes: Note[];
  onEdit: (n: Note) => void;
  onDelete: (id: string) => void;
  onPin: (id: string) => void;
}) {
  return (
    <motion.div
      key={notes.map(n => n.id).join("-")}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
    >
      {notes.map(n => (
        <motion.div key={n.id} variants={cardVariants}>
          <NoteCard
            note={n}
            onEdit={() => onEdit(n)}
            onDelete={() => onDelete(n.id)}
            onPin={() => onPin(n.id)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
