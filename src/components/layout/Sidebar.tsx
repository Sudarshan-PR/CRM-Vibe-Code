import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-2xl px-4 py-2 text-sm transition ${isActive ? 'bg-black text-white' : 'text-black/70 hover:bg-black/5'}`;

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-black/10 bg-white p-4 md:block">
      <div className="mb-8 px-4 text-lg font-semibold">Tribal Tattoo Booking App</div>
      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/clients" className={linkClass}>Clients</NavLink>
        <NavLink to="/artists" className={linkClass}>Artists</NavLink>
        <NavLink to="/appointments" className={linkClass}>Appointments</NavLink>
        <NavLink to="/calendar" className={linkClass}>Calendar</NavLink>
      </nav>
    </aside>
  );
}
