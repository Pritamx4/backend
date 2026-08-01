import Notes from "../components/Notes";
import SearchBar from "../components/SearchBar";
import CreateNote from "../components/CreateNote";
import { useState } from "react";

const Home = () => {
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Create Note

  const createNote = () => {
    if (!title.trim() || !description.trim()) return;
    const newNote = {
      id: notes.length + 1,
      title,
      description,
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setDescription("");
  };

  // Edit Note
  const editNote = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditingId(note.id);
  };

  // update Note
  const updateNote = () => {
    const updatedNotes = notes.map((note) =>
      note.id === editingId ? { ...note, title, description } : note,
    );
    setNotes(updatedNotes);
    setTitle("");
    setDescription("");
    setEditingId(null);
  };

  // Search Note
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="bg-zinc-950 flex flex-col text-white h-screen w-screen">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <SearchBar search={search} setSearch={setSearch} />
        <CreateNote
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          createNote={createNote}
          updateNote={updateNote}
          editingId={editingId}
        />
      </div>
      <div className="flex-1 overflow-y-auto overflow-hidden scrollbar-none">
        <Notes
          notes={filteredNotes}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      </div>
    </div>
  );
};

export default Home;
