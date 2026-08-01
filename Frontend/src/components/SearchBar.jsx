const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="min-h-16 w-1/3 flex items-center justify-center p-2">
      <form>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          className="h-12 w-80 lg:w-96 m-2 outline-none border border-zinc-300/10 rounded-full px-6"
          placeholder="🔎Search here.."
        />
      </form>
    </div>
  );
};

export default SearchBar;
