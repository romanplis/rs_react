import { useTheme } from '../context/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span> {isDark ? 'Dark theme' : 'Light theme'}
    </button>
  );
}
