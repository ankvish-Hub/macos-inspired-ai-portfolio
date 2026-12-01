import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode } from 'react-icons/fi';
import { useAppStore } from '@/store';

import finderIcon from '../assets/finder-48.png';
import safariIcon from '../assets/safari-48.png';
import contactsIcon from '../assets/contacts-48.png';
import terminalIcon from '../assets/terminal-icon.png';

interface DockItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  action: () => void;
}

export function Dock() {
  const { openWindow, dockPosition, theme } = useAppStore();
  const isDark = theme === 'dark';
  const isHorizontal = dockPosition === 'bottom';

  const dockItems: DockItem[] = [
    {
      id: 'finder',
      icon: (
        <img
          src={finderIcon}
          alt="Finder"
          className="h-full w-full object-contain"
        />
      ),
      label: 'Finder',
      action: () => openWindow('finder', 'Finder'),
    },

    {
      id: 'safari',
      icon: (
        <img
          src={safariIcon}
          alt="Safari"
          className="h-full w-full object-contain"
        />
      ),
      label: 'Safari',
      action: () => openWindow('safari', 'Safari'),
    },

    {
      id: 'contacts',
      icon: (
        <img
          src={contactsIcon}
          alt="Contacts"
          className="h-full w-full object-contain"
        />
      ),
      label: 'Contacts',
      action: () => openWindow('contact', 'Contact'),
    },

    // VS Code
    {
      id: 'vscode',
      icon: <FiCode className="h-10 w-10 text-blue-500" />,
      label: 'VS Code',
      action: () => openWindow('vscode', 'VS Code'),
    },

    {
      id: 'terminal',
      icon: (
        <img
          src={terminalIcon}
          alt="Terminal"
          className="h-full w-full object-contain"
        />
      ),
      label: 'Terminal',
      action: () => openWindow('terminal', 'Terminal'),
    },
  ];

  return (
    <div
      className={`
        fixed z-40
        ${
          isHorizontal
            ? 'bottom-3 left-1/2 -translate-x-1/2'
            : dockPosition === 'left'
              ? 'left-3 top-1/2 -translate-y-1/2'
              : 'right-3 top-1/2 -translate-y-1/2'
        }
      `}
      role="navigation"
      aria-label="Application Dock"
    >
      <motion.div
        className={`
          flex items-center
          ${isHorizontal ? 'flex-row' : 'flex-col'}
          gap-2
          rounded-[22px]
          border border-white/20
          px-3 py-2.5
          backdrop-blur-2xl
          ${isDark ? 'bg-black/25' : 'bg-white/35'}
        `}
        style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        }}
      >
        {dockItems.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            isDark={isDark}
          />
        ))}

        {/* Divider */}
        <div
          className={`
            ${isHorizontal ? 'h-10 w-px' : 'h-px w-10'}
            ${isDark ? 'bg-white/20' : 'bg-black/10'}
          `}
        />

        {/* AI Assistant */}
        <AskMeButton isDark={isDark} />
      </motion.div>
    </div>
  );
}

/* ================================= */
/* Dock Icon                         */
/* ================================= */

function DockIcon({
  item,
  isDark,
}: {
  item: DockItem;
  isDark: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={item.action}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        scale: 1.25,
        y: -6,
      }}
      whileTap={{ scale: 0.92 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
      }}
      className="relative flex h-12 w-12 items-center justify-center"
      aria-label={item.label}
      title={item.label}
    >
      <div className="h-12 w-12 flex items-center justify-center">
        {item.icon}
      </div>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 5,
        }}
        transition={{ duration: 0.15 }}
        className={`
          pointer-events-none
          absolute -top-10
          whitespace-nowrap
          rounded-lg
          px-3 py-1.5
          text-xs font-medium
          shadow-lg
          backdrop-blur-xl
          ${
            isDark
              ? 'bg-black/75 text-white'
              : 'bg-white/90 text-gray-800'
          }
        `}
      >
        {item.label}
      </motion.div>

      {/* Active Indicator */}
      <motion.span
        className={`
          absolute -bottom-1
          h-1 w-1 rounded-full
          ${isDark ? 'bg-white/70' : 'bg-black/50'}
        `}
        animate={{
          opacity: hovered ? 1 : 0.2,
          scale: hovered ? 1.2 : 1,
        }}
      />
    </motion.button>
  );
}

/* ================================= */
/* Ask Me AI                         */
/* ================================= */

function AskMeButton({ isDark }: { isDark: boolean }) {
  const { openWindow } = useAppStore();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => openWindow('ai-assistant', 'AI Assistant')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        scale: 1.06,
        y: -4,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
      }}
      className={`
        relative flex h-12
        items-center gap-2
        rounded-xl
        border border-white/30
        px-3
        shadow-lg
        backdrop-blur-xl
        ${
          isDark
            ? 'bg-white/85 text-gray-900'
            : 'bg-white/80 text-gray-800'
        }
      `}
      aria-label="Ask Me"
      title="Ask Me"
    >
      <div className="relative flex h-8 w-8 items-center justify-center">
        <span className="text-3xl leading-none text-blue-500">
          ✦
        </span>

        <span className="absolute -right-0.5 -top-0.5 text-xs text-blue-500">
          ✦
        </span>
      </div>

      <span className="whitespace-nowrap text-sm font-semibold">
        Ask Me
      </span>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : 5,
        }}
        transition={{ duration: 0.15 }}
        className={`
          pointer-events-none
          absolute -top-10 left-1/2
          -translate-x-1/2
          whitespace-nowrap
          rounded-lg
          px-3 py-1.5
          text-xs
          shadow-lg
          ${
            isDark
              ? 'bg-black/75 text-white'
              : 'bg-white/90 text-gray-800'
          }
        `}
      >
        AI Assistant
      </motion.div>
    </motion.button>
  );
}