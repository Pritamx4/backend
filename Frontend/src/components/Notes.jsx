import NoteCard from "./NoteCard";

const Notes = ({ notes }) => {
  return (
    <div className="w-screen p-12 flex flex-wrap gap-6 items-center justify-start">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
};

export default Notes;
