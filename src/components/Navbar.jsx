import { Link, NavLink } from 'react-router-dom'
import {  GitCompare, Settings } from 'lucide-react'
import gitLogo from '../assets/git.png'
import SearchB from './Search.jsx'
const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-23 max-w-7xl items-center gap-6 px-4 sm:px-6">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src={gitLogo} alt="Logo" className="sm:h-15 sm:w-40 h-10 w-20" />
        </Link>

        {/* Search */}
        <SearchB/>

        {/* Navigation */}
        <div className="flex shrink-0 items-center gap-1">

          <NavLink
            to="/compare"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gray-100 text-gray-950'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-950'
              }`
            }
          >
            <GitCompare size={18} />
            <span className="hidden sm:inline">Compare</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gray-100 text-gray-950'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-950'
              }`
            }
          >
            <Settings size={18} />
            <span className="hidden sm:inline">Settings</span>
          </NavLink>

        </div>
      </nav>
    </header>
  )
}

export default Navbar