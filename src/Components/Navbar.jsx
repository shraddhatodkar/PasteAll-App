import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-indigo-400/15 text-indigo-200'
      : 'text-slate-400 hover:bg-white/5 hover:text-white'
  }`

const Navbar = () => (
  <header className="flex items-center justify-between border-b border-white/10 py-5">
    <NavLink to="/" className="flex items-center gap-3 text-lg font-bold tracking-tight text-white">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-400 text-lg text-slate-950">
        P
      </span>
      Paste<span className="text-indigo-300">box</span>
    </NavLink>
    <nav aria-label="Main navigation" className="flex items-center gap-1">
      <NavLink to="/" end className={linkClass}>
        Create
      </NavLink>
      <NavLink to="/pastes" className={linkClass}>
        My pastes
      </NavLink>
    </nav>
  </header>
)

export default Navbar
