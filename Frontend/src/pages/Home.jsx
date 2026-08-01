import Notes from "../components/Notes";
import SearchBar from "../components/SearchBar";
import CreateNote from "../components/CreateNote";

const Home = () => {
  const notes = [
    {
      id: 1,
      title: "React",
      description: "learn useState",
    },
    {
      id: 2,
      title: "MongoDB",
      description: "create account in atlas",
    },
  ];
  return (
    <div className="bg-zinc-950 flex flex-col text-white h-screen w-screen">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <SearchBar />
        <CreateNote />
      </div>
      <div className="flex-1 overflow-y-auto overflow-hidden scrollbar-none">
        <Notes notes={notes} />
      </div>
    </div>
  );
};

export default Home;
