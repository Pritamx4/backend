import NoteCard from "./NoteCard";

const Notes = ({ notes , deleteNote, editNote }) => {
  return (
    <div className="w-screen p-12 flex flex-wrap gap-6 items-center justify-start">
      {notes.map((note) => (
        <NoteCard key={note._id} note={note}
        deleteNote={deleteNote}
        editNote={editNote} />
      ))}
    </div>
  );
};

export default Notes;
