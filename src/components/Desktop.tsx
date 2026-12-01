import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store';
import { MenuBar } from './MenuBar';
import { Dock } from './Dock';
import { WindowManager } from './WindowManager';
import { Spotlight } from './Spotlight';
import { BootScreen } from './BootScreen';
import macFolder from '../assets/icons8-mac-folder-48.png';

export function Desktop() {
  const { booted, wallpaper, theme } = useAppStore();

  if (!booted) {
    return <BootScreen />;
  }

  return (
    <div
      className="relative h-screen w-screen overflow-hidden"
      style={{
        backgroundImage: `url(${wallpaper})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Desktop background overlay for dark/light */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          backgroundColor:
            theme === 'dark'
              ? 'rgba(0,0,0,0.25)'
              : 'rgba(255,255,255,0.1)',
        }}
      />

      {/* Desktop Icons */}
      <DesktopIcons />

      {/* Menu Bar */}
      <MenuBar />

      {/* Windows */}
      <WindowManager />

      {/* Spotlight */}
      <Spotlight />

      {/* Dock */}
      <Dock />

      {/* Keyboard shortcut hint */}
      <ShortcutHint />
    </div>
  );
}

function DesktopIcons() {
  const { openWindow } = useAppStore();

  const desktopItems = [
    {
      id: 'about' as const,
      label: 'About Me',
      icon: macFolder,
    },
    {
      id: 'projects' as const,
      label: 'Projects',
      icon: macFolder,
    },
    {
      id: 'resume' as const,
      label: 'My_Resume.pdf',
      icon: macFolder,
    },
  ];

  return (
    <div className="absolute top-10 z-10 flex flex-col gap-3">
      {desktopItems.map((item) => (
        <button
          key={item.id}
          onDoubleClick={() => openWindow(item.id, item.label)}
          className="
            group
            flex
            flex-col
            items-center
            gap-1.5
            w-24
            p-2
            rounded-xl
            transition-all
            duration-200
            hover:bg-white/10
            active:scale-95
            focus:outline-none
          "
          aria-label={`Open ${item.label}`}
        >
          {/* Folder Icon */}
          <div
            className="
              w-16
              h-16
              flex
              items-center
              justify-center
              transition-transform
              duration-200
              group-hover:scale-110
            "
          >
            <img
              src={item.icon}
              alt={`${item.label} folder`}
              className="
                w-14
                h-14
                object-contain
                drop-shadow-lg
              "
            />
          </div>

          {/* Folder Name */}
          <span
            className="
              text-xs
              font-medium
              text-white/90
              text-center
              leading-tight
              drop-shadow-md
              max-w-full
            "
          >
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}

function ShortcutHint() {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handler = () => setVisible(false);

    window.addEventListener('keydown', handler, { once: true });

    const timer = setTimeout(() => {
      setVisible(false);
    }, 8000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handler);
    };
  }, []);

  if (!mounted || !visible) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={`
        fixed
        bottom-24
        left-1/2
        -translate-x-1/2
        z-30
        px-5
        py-2.5
        rounded-full
        text-xs
        font-medium
        ${isDark
          ? 'bg-white/10 text-white/70'
          : 'bg-black/10 text-gray-600'
        }
        glass
        backdrop-blur-xl
        border
        border-white/10
      `}
    >
      Press{' '}
      <kbd
        className={`
          px-1.5
          py-0.5
          rounded
          text-[10px]
          ${isDark
            ? 'bg-white/15'
            : 'bg-black/10'
          }
        `}
      >
        Ctrl+K
      </kbd>{' '}
      to search
    </motion.div>
  );
}

