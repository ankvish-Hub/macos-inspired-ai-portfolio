import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiFolder, FiMessageSquare, FiGrid, FiTerminal, FiFileText, FiMail, FiSettings } from 'react-icons/fi';
import { VscVscode } from 'react-icons/vsc';
import { useAppStore, WindowId } from '@/store';

interface SpotlightItem {
  id: WindowId | string;
  label: string;
  icon: React.ReactNode;
  keywords: string[];
}

export function Spotlight() {
  const { spotlightOpen, closeSpotlight, openWindow, theme } = useAppStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const isDark = theme === 'dark';

  const items: SpotlightItem[] = [
    { id: 'finder', label: 'Finder', icon: <FiFolder className="w-5 h-5" />, keywords: ['finder', 'files', 'folders'] },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <FiMessageSquare className="w-5 h-5" />, keywords: ['ai', 'assistant', 'chat', 'gpt'] },
    { id: 'projects', label: 'Projects', icon: <FiGrid className="w-5 h-5" />, keywords: ['projects', 'portfolio', 'work'] },
    { id: 'vscode', label: 'VS Code', icon: <VscVscode className="w-5 h-5" />, keywords: ['code', 'editor', 'vscode'] },
    { id: 'terminal', label: 'Terminal', icon: <FiTerminal className="w-5 h-5" />, keywords: ['terminal', 'console', 'shell'] },
    { id: 'resume', label: 'Resume', icon: <FiFileText className="w-5 h-5" />, keywords: ['resume', 'cv', 'pdf'] },
    { id: 'contact', label: 'Contact', icon: <FiMail className="w-5 h-5" />, keywords: ['contact', 'mail', 'email', 'message'] },
    { id: 'about', label: 'About Me', icon: <FiFolder className="w-5 h-5" />, keywords: ['about', 'profile', 'bio'] },
    { id: 'settings', label: 'Settings', icon: <FiSettings className="w-5 h-5" />, keywords: ['settings', 'preferences', 'config'] },
  ];

  const filteredItems = query.trim()
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase()))
      )
    : items;

  useEffect(() => {
    if (spotlightOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [spotlightOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          handleSelect(filteredItems[selectedIndex]);
        }
      } else if (e.key === 'Escape') {
        closeSpotlight();
      }
    },
    [filteredItems, selectedIndex, closeSpotlight]
  );

  const handleSelect = (item: SpotlightItem) => {
    if (item.id === 'settings') {
      openWindow('settings', 'Settings');
    } else {
      openWindow(item.id as WindowId, item.label);
    }
    closeSpotlight();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === ' ')) {
        e.preventDefault();
        useAppStore.getState().toggleSpotlight();
      }
      if (e.key === 'Escape' && spotlightOpen) {
        closeSpotlight();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [spotlightOpen, closeSpotlight]);

  return (
    <AnimatePresence>
      {spotlightOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] spotlight-backdrop bg-black/40"
            onClick={closeSpotlight}
          />

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className={`fixed top-[25%] left-1/2 -translate-x-1/2 z-[61] w-full max-w-xl ${
              isDark ? 'bg-gray-900/80 text-white' : 'bg-white/80 text-gray-900'
            } glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden`}
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <FiSearch className={`w-5 h-5 ${isDark ? 'text-white/50' : 'text-gray-400'}`} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Spotlight Search"
                className={`flex-1 bg-transparent text-base outline-none placeholder:${
                  isDark ? 'text-white/30' : 'text-gray-400'
                }`}
                aria-label="Spotlight search"
              />
              <kbd className={`text-xs px-2 py-0.5 rounded ${
                isDark ? 'bg-white/10 text-white/40' : 'bg-gray-100 text-gray-500'
              }`}>
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-8 text-center text-sm text-white/40">No results found</div>
              ) : (
                filteredItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    onClick={() => handleSelect(item)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors ${
                      index === selectedIndex
                        ? isDark
                          ? 'bg-blue-500/30 text-white'
                          : 'bg-blue-500/20 text-gray-900'
                        : isDark
                        ? 'text-white/70 hover:bg-white/5'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`${index === selectedIndex ? 'text-blue-400' : isDark ? 'text-white/50' : 'text-gray-400'}`}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="ml-auto text-xs text-white/30">{item.id}</span>
                  </motion.button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className={`px-5 py-2.5 border-t border-white/10 text-xs ${
              isDark ? 'text-white/30' : 'text-gray-400'
            } flex items-center justify-between`}>
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>Esc Dismiss</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
