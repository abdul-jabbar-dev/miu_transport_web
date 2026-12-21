import { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { auth, session } from './api.js';
import { ORG_NAME, markOf, wear } from './brand.js';
import Login from './Login.jsx';
import StudentMap from './StudentMap.jsx';
import Driver from './Driver.jsx';
import Timetable from './Timetable.jsx';
import History from './History.jsx';
import Dashboard from './Dashboard.jsx';
import AppDownload from './AppDownload.jsx';
import { LiveProvider } from './useLiveBuses.jsx';

// Students and drivers never need the admin code, so it is downloaded only when used.
const Admin = lazy(() => import('./Admin.jsx'));
const DeveloperLog = lazy(() => import('./DeveloperLog.jsx'));

const MENU = {
  student: [['map', '🗺️', 'Live Map'], ['home', '📅', 'Bus Schedule'], ['timetable', '🛣️', 'Routes']],
  driver: [['map', '🚌', 'My Trip'], ['home', '📅', 'Bus Schedule'], ['history', '📋', 'My History'], ['timetable', '🛣️', 'Routes']],
  admin: [['home', '📅', 'Dashboard'], ['trips', '🚦', 'Active Trips'], ['routes', '🛣️', 'Routes & Stops'], ['buses', '🚌', 'Buses'], ['users', '👥', 'Users'], ['history', '📋', 'Trip History']],
};

export default function App() {
  const [user, setUser] = useState(() => session.get()?.user || null);
  useLayoutEffect(() => wear(user?.role), [user?.role]);
  const [page, setPage] = useState(null);
  const [devLog, setDevLog] = useState(() => window.location.pathname === '/developer-log');
  const [focus, setFocus] = useState(null); // trip to show on the map, from the dashboard
  const [newTrip, setNewTrip] = useState(0);
  const [open, setOpen] = useState(() => window.innerWidth > 760);

  if (!user) {
    return <Login onLogin={(s) => { session.set(s); setUser(s.user); setPage(null); }} />;
  }
  const logout = () => { auth.logout(); setUser(null); };
  const menu = MENU[user.role] ?? [];
  const current = page ?? menu[0]?.[0];
  const go = (p) => {
    if (devLog) { window.history.replaceState(null, '', '/'); setDevLog(false); }
    setPage(p);
    if (window.innerWidth <= 760) setOpen(false);
  };

  const showOnMap = (trip) => { setFocus({ busId: trip.active ? trip.busId : null, routeId: trip.routeId }); go(user.role === 'admin' ? 'trips' : 'map'); };

  return (
    <LiveProvider>
    <div className="app">
      <header className="topbar">
        <button className="ghost burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <img className="logo" src={markOf(user.role)} alt="" />
        <div className="brand"><strong>{ORG_NAME}</strong><span>UniBus Tracker</span></div>
        <div className="user">
          <span className="avatar">{user.name.slice(0, 1)}</span>
          <div><strong>{user.name}</strong><span>{user.role}</span></div>
        </div>
      </header>
      <div className="body">
        {open && (
          <nav className="sidebar">
            {menu.map(([id, icon, label]) => (
              <button key={id} className={current === id ? 'item active' : 'item'} onClick={() => go(id)}>
                <span>{icon}</span> {label}
              </button>
            ))}
            <button className="item" onClick={logout}><span>🚪</span> Logout</button>
          </nav>
        )}
        <main>
          {/* The map stays mounted under the timetable, so a driver's trip keeps running. */}
          {user.role === 'driver' && <Driver focus={focus} />}
          {user.role === 'student' && <StudentMap focus={focus} onSchedule={() => go('home')} />}
          {user.role === 'admin' && <Suspense fallback={<p className="muted page">Loading…</p>}><Admin tab={current} go={setPage} focus={focus} newTrip={newTrip} /></Suspense>}
          {current === 'home' && !devLog && <div className="overlay"><Dashboard isAdmin={user.role === 'admin'} onMap={showOnMap} onNewTrip={user.role === 'admin' ? () => { setNewTrip((n) => n + 1); go('trips'); } : null} />{user.role === 'student' && <AppDownload kind="student" />}</div>}
          {current === 'history' && !devLog && <div className="overlay"><History isAdmin={user.role === 'admin'} /></div>}
          {current === 'timetable' && !devLog && <div className="overlay"><Timetable /></div>}
          {devLog && user.role === 'admin' && <div className="overlay"><Suspense fallback={<p className="muted page">Loading…</p>}><DeveloperLog onBack={() => go(menu[0]?.[0])} /></Suspense></div>}
        </main>
        {open && <div className="scrim" onClick={() => setOpen(false)} />}
      </div>
    </div>
    </LiveProvider>
  );
}
