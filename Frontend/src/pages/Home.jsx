import Notes from "../components/Notes";
import SearchBar from "../components/SearchBar";
import CreateNote from "../components/CreateNote";
import { useEffect, useState } from "react";
import API from "../services/api";

const Home = () => {
  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // GET Notes

  const fetchNotes = async () => {
    try {
      const response = await API.get("/notes");
      setNotes(response.data.notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };
  useEffect(() => {
    fetchNotes();
  }, []);

  // Create Note

  const createNote = async () => {
    try {
      await API.post("/notes", { title, description });
      fetchNotes();
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };


  // Edit Note
  const editNote = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditingId(note._id);
  };

  // update Note
  const updateNote = async () => {
    try {
      await API.patch(`/notes/${editingId}`, { title, description });
      fetchNotes();
      setTitle("");
      setDescription("");
      setEditingId(null);
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  // delete Note
  const deleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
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
          description={description}
          setTitle={setTitle}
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
