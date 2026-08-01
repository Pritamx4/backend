import React from 'react'
import Notes from '../components/Notes'
import SearchBar from '../components/SearchBar'
import CreateNote from '../components/CreateNote'

const Home = () => {
  return (
    <div className="bg-black text-white h-screen w-screen">
        <div className='flex items-center justify-between'>
            <SearchBar/>
            <CreateNote/>
        </div>
        <Notes/>
    </div>
  )
}

export default Home