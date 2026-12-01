import { useEffect, useState } from 'react';
import {
  FiWifi,
  FiBattery,
  FiSearch,
  FiSun,
  FiMoon,
  FiUser,
} from 'react-icons/fi';
import { FaApple } from 'react-icons/fa';
import { useAppStore } from '@/store';

const menuItems = ['File', 'Edit', 'View', 'Go', 'Window', 'Help'];

export function MenuBar() {
  const { theme, setTheme, toggleSpotlight } = useAppStore();
  const [time, setTime] = useState(new Date());

  const isDark = theme === 'dark';

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header
      className={`
        fixed top-0 left-0 right-0
        z-50
        h-7
        px-3
        flex items-center justify-between
        text-xs font-medium
        glass-light
        ${
          isDark
            ? 'bg-black/25 text-white/90'
            : 'bg-white/25 text-gray-800'
        }
      `}
      role="menubar"
      aria-label="Menu Bar"
    >
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Apple */}
        <button
          type="button"
          className="flex items-center hover:opacity-70 transition-opacity"
          aria-label="Apple menu"
        >
          <FaApple className="w-3.5 h-3.5" />
        </button>

        {/* Portfolio name */}
        <span className="font-semibold tracking-tight">
          Ankitttt
        </span>

        {/* Menu items */}
        <nav className="hidden sm:flex items-center gap-3">
          {menuItems.map((item) => (
            <button
              key={item}
              type="button"
              className="px-1.5 py-0.5 rounded hover:bg-white/10 transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Spotlight */}
        <button
          type="button"
          onClick={toggleSpotlight}
          className="flex items-center hover:opacity-70 transition-opacity"
          aria-label="Spotlight Search"
          title="Spotlight Search (Ctrl+K)"
        >
          <FiSearch className="w-3.5 h-3.5" />
        </button>

        {/* Theme */}
        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="flex items-center hover:opacity-70 transition-opacity"
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? (
            <FiSun className="w-3.5 h-3.5" />
          ) : (
            <FiMoon className="w-3.5 h-3.5" />
          )}
        </button>

        {/* System icons */}
        <FiWifi className="w-3.5 h-3.5" />
        <FiBattery className="w-3.5 h-3.5" />

        {/* Time */}
        <span className="tabular-nums">
          {formattedTime}
        </span>

        {/* Date */}
        <span
          className={`
            hidden sm:inline
            ${isDark ? 'text-white/60' : 'text-gray-500'}
          `}
        >
          {formattedDate}
        </span>

        {/* User */}
        <FiUser className="w-3.5 h-3.5" />
      </div>
    </header>
  );
}

