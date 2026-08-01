const CreateNote = ({
  title,
  setTitle,
  description,
  setDescription,
  createNote,
  updateNote,
  editingId,
}) => {

  const submithandler=(e)=>{
    e.preventDefault();
    if (editingId) {
      updateNote();
    } else {
      createNote();
    }
  }
  return (
    <div className="min-h-16 lg:w-2/3 w-80 flex flex-col lg:flex-row items-center justify-center p-2">
      <form onSubmit={submithandler}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="h-12 w-80 lg:w-96 m-2 outline-none border border-zinc-300/10 rounded-full px-6"
          placeholder="Title"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          type="text"
          className="h-12 w-80 lg:w-96 m-2 outline-none border border-zinc-300/10 rounded-full px-6"
          placeholder="Description"
        />
        <button
          onClick={editingId ? updateNote : createNote}
          className="h-12 lg:w-24 w-80 m-2 text-center bg-blue-900 rounded-full"
          type="submit"
        >
          {editingId ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default CreateNote;
