import { markOf } from './brand.js';

// Download card for the native apps. The APK files live in public/downloads/.
const APPS = {
  driver: { role: 'driver', file: 'UniBus-Driver.apk', title: 'Driver & Admin app', text: 'Run your bus trip with live GPS, even offline.', size: 'Android · APK' },
  student: { role: 'student', file: 'UniBus-Student.apk', title: 'UniBus student app', text: 'Live buses, stops and ride times on your phone.', size: 'Android · APK' },
};

export default function AppDownload({ kind }) {
  const app = APPS[kind];
  return (
    <a className="app-download" href={`${import.meta.env.BASE_URL}downloads/${app.file}`} download>
      <img className="app-download-logo" src={markOf(app.role)} alt="" />
      <span className="app-download-text">
        <strong>{app.title}</strong>
        <small>{app.text}</small>
        <em>{app.size}</em>
      </span>
      <span className="app-download-get" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11" /><path d="M7 10l5 5 5-5" /><path d="M5 20h14" /></svg>
        Get
      </span>
    </a>
  );
}
