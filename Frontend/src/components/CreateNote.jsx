import React from "react";

const CreateNote = () => {
  return (
    <div className="min-h-16 w-2/3 flex items-center justify-center p-2">
      <form>
        <input
          type="text"
          className="h-12 w-96 m-2 outline-none border-b border-zinc-300"
          placeholder="Title"
        />
        <input
          type="text"
          className="h-12 w-96 m-2 outline-none border-b border-zinc-300"
          placeholder="Description"
        />
        <button className="h-12 w-24 bg-blue-900 rounded-2xl" type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateNote;
