// Theme context and hook for dark mode
export const THEME_KEY = 'krishi_theme';

export function getStoredTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    root.style.setProperty('--bg-primary',    '#0d1b14');
    root.style.setProperty('--bg-secondary',  '#152a1f');
    root.style.setProperty('--bg-card',       '#1a3528');
    root.style.setProperty('--bg-input',      '#1a3528');
    root.style.setProperty('--text-primary',  '#e8f5e9');
    root.style.setProperty('--text-secondary','#95d5b2');
    root.style.setProperty('--text-muted',    '#52796f');
    root.style.setProperty('--border',        '#2d4a3e');
    root.style.setProperty('--green-mid',     '#2d6a4f');
    root.style.setProperty('--green-bright',  '#40916c');
    root.style.setProperty('--green-pale',    '#1a3528');
    root.style.setProperty('--shadow',        '0 4px 24px rgba(0,0,0,0.4)');
    root.style.setProperty('--cream',         '#0d1b14');
    document.body.style.background = '#0d1b14';
    document.body.style.color = '#e8f5e9';
  } else {
    root.setAttribute('data-theme', 'light');
    root.style.setProperty('--bg-primary',    '#ffffff');
    root.style.setProperty('--bg-secondary',  '#f8fdf9');
    root.style.setProperty('--bg-card',       '#ffffff');
    root.style.setProperty('--bg-input',      '#fafafa');
    root.style.setProperty('--text-primary',  '#1a1a2e');
    root.style.setProperty('--text-secondary','#374151');
    root.style.setProperty('--text-muted',    '#6b7280');
    root.style.setProperty('--border',        '#e5e7eb');
    root.style.setProperty('--green-mid',     '#2d6a4f');
    root.style.setProperty('--green-bright',  '#40916c');
    root.style.setProperty('--green-pale',    '#f0fdf4');
    root.style.setProperty('--shadow',        '0 4px 24px rgba(27,67,50,0.10)');
    root.style.setProperty('--cream',         '#fefae0');
    document.body.style.background = '#f8fdf9';
    document.body.style.color = '#1a1a2e';
  }
  localStorage.setItem(THEME_KEY, theme);
}
