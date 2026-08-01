
const SearchBar = () => {
  return (
    <div className='min-h-16 w-1/3 flex items-center justify-center p-2'>
        <form>
            <input type="text" className='h-12 w-96 m-2 outline-none border-b border-zinc-300' placeholder='Search here..' />
        </form>
    </div>
  )
}

export default SearchBar