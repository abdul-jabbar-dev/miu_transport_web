export const ORG_NAME = import.meta.env.VITE_ORG_NAME || 'Manarat International University';

/** Students see the yellow bus and its colours, drivers and admins the green one. */
export const themeOf = (role) => (role === 'driver' || role === 'admin' ? 'driver' : 'student');
export const markOf = (role) => `/${themeOf(role)}/mark.webp`;
export function wear(role) {
  const theme = themeOf(role);
  document.documentElement.dataset.theme = theme;
  document.querySelector('link[rel=icon]').href = `/${theme}/favicon.png`;
  document.querySelector('link[rel=apple-touch-icon]').href = `/${theme}/apple-touch.png`;
}
