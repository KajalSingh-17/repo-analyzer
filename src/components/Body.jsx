import React from 'react'
import logo from '../assets/images.png'
import { Search } from 'lucide-react'

const Body = () => {
  return (
    <div className="min-w-screen min-h-screen px-5">
      <div className="flex flex-col items-center pt-28">

        <span className="flex items-center gap-3 justify-center border border-gray-200 rounded-full bg-gray-50 px-6 py-2 text-sm font-medium text-gray-700 shadow-sm">
          <img src={logo} alt="" className="h-6 w-6" />
          Explore <span className="text-gray-300">|</span>
          Analyze <span className="text-gray-300">|</span>
          Compare
        </span>

        <p className="pt-8 text-4xl md:text-5xl tracking-tight font-bold text-gray-900 text-center">
          Analyze Github Profiles & Repositories
        </p>

        <p className="text-gray-500 pt-4 text-lg text-center max-w-xl">
          Get insights into developers, repositories & projects
          with clear, visual and meaningful analytics.
        </p>

        <div className="mx-auto flex w-full max-w-xl mt-10 h-14 items-center gap-3 border border-black bg-white px-4 shadow-sm transition-all focus-within:border-gray-400 focus-within:shadow-md">

          <Search size={20} className="text-black shrink-0" />

          <input
            type="text"
            placeholder="Enter a Github username or repository"
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
          />

          <kbd className="hidden rounded-md border border-black bg-gray-50 px-2 py-1 text-xs text-black sm:block">
            /
          </kbd>

        </div>
        {/* Feature Cards */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-5xl mt-20 mb-10">

  <div className="border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
    <h3 className="text-lg font-semibold text-gray-900">
      Explore Profiles
    </h3>
    <p className="text-sm text-gray-500 mt-3">
      Discover developer profiles, repositories, contributions and activity.
    </p>
  </div>

  <div className="border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
    <h3 className="text-lg font-semibold text-gray-900">
      Repository Analytics
    </h3>
    <p className="text-sm text-gray-500 mt-3">
      Analyze stars, forks, languages, commits and repository performance.
    </p>
  </div>

  <div className="border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
    <h3 className="text-lg font-semibold text-gray-900">
      Compare Developers
    </h3>
    <p className="text-sm text-gray-500 mt-3">
      Compare GitHub developers based on contributions and coding activity.
    </p>
  </div>

</div>
      </div>
    </div>
  )
}

export default Body