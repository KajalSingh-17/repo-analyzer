import React, { useEffect } from 'react'
import { Search } from 'lucide-react'
import { useState } from 'react'
import { parseGitHubInput } from '../utils/parse.js'
import { useNavigate } from 'react-router-dom'
import { fetchUser } from '../api/github.js'

const SearchB = () => {
  const [search, setSearch] = useState("")
  const [error, setError] = useState("")
  const [auto,setAuto]  = useState([])

  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    try {
      setError("")

      const result = parseGitHubInput(search)

      if (result.type === "user") {
        navigate(`/user/${result.username}`)
      } else {
        navigate(`/repo/${result.owner}/${result.repo}`)
      }

      console.log("submitted")
      setSearch("")

    } catch (err) {
      setError(err.message)
      console.log(err)
    }
  }

  useEffect(()=>{
    if(!search.trim()){
        setAuto([])
        return
    }
   const fetch = async() =>{
   const endpoint = `/search/users?q=${search}`
   const result = await fetchUser(endpoint);
   setAuto(result?.items);
   console.log(result.items);

    }
    fetch();
  },[search]);

  return (
  <div className="mx-auto w-full max-w-md">

    <form
      onSubmit={handleSearch}
      className="flex items-center gap-2 border border-gray-600 bg-white px-3 py-3 transition-all duration-200 focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-200"
    >
      <Search size={16} className="shrink-0 text-black" />

      <input
        type="text"
        placeholder="Enter a Github username or repository"
        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        value={search}
        onChange={(e) => {
            setSearch(e.target.value)
             setError("")}}
      />

      <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-xs text-gray-400 sm:block">
        /
      </kbd>
    </form>
       <div className="relative">
  <div className="flex items-center gap-2 border border-gray-600 bg-white px-3 transition-all duration-200 focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-200">
    {/* your existing input and button stay here */}
  </div>

  {auto.length > 0 && (
    <ul className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-y-auto border border-gray-300 bg-white shadow-lg">
      {auto.map((element) => (
        <li key={element.id}>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setAuto([]);
              navigate(`/user/${element.login}`);
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-black hover:bg-gray-100"
          >
            <img src={element.avatar_url} alt="" className="h-6 w-6 rounded-full" />
            {element.login}
          </button>
        </li>
      ))}
    </ul>
  )}
</div>
       
    

    {error && (
      <p className="text-sm  text-red-500 text-left">
        {error}
      </p>
    )}

  </div>
)
}

export default SearchB
