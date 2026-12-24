import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
}

export function ThemeToggle({ theme, onToggle, compact = false }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light editorial mode' : 'Switch to dark slate mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#C88A36] transition-colors cursor-pointer ${
        compact ? 'w-10 h-10 rounded-full' : 'w-full px-3 py-2.5 rounded-lg text-[12px] font-medium'
      }`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 stroke-[1.6] text-[#C88A36] shrink-0" />
      ) : (
        <Moon className="w-4 h-4 stroke-[1.6] text-[#1B2A4A] shrink-0" />
      )}
      {!compact && (
        <span className="whitespace-nowrap truncate">
          {isDark ? 'Light Edition' : 'Dark Edition'}
        </span>
      )}
    </button>
  );
}
