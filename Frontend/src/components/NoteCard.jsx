const NoteCard = ({ note, deleteNote, editNote }) => {
  return (
    <div>
      <div className="min-h-80 w-80 relative lg:w-96 gap-4 m-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-lg ">
        <h1 className="text-lg font-semibold">{note.title}</h1>
        <p className="mt-2 text-sm text-zinc-400">{note.description}</p>
        <div className="absolute bottom-4 right-4 flex items-center gap-3">
          <button
            onClick={() => editNote(note)}
            className="h-12  rounded-2xl  bg-green-500 px-4 py-2"
          >
            Edit
          </button>
          <button
            onClick={() => {
              deleteNote(note._id);
            }}
            className="h-12  rounded-2xl  bg-red-500 px-4 py-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
