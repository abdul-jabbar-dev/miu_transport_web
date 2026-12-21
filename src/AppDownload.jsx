// Download box for the native apps. The APK files live in public/downloads/.
const APPS = {
  driver: { file: 'UniBus-Driver.apk', title: 'Driver & Admin app', text: 'Run your bus trip on Android, with live GPS and offline saving.' },
  student: { file: 'UniBus-Student.apk', title: 'UniBus student app', text: 'See live buses, stops and your ride time on your phone.' },
};

export default function AppDownload({ kind }) {
  const app = APPS[kind];
  return (
    <a className="app-download" href={`${import.meta.env.BASE_URL}downloads/${app.file}`} download>
      <strong>⬇ Download the {app.title} (Android)</strong>
      <span>{app.text}</span>
    </a>
  );
}
