import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useAppStore } from '@/store';

const accentColors = [
  { name: 'Blue', value: '#0071e3' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Teal', value: '#14b8a6' },
];

const wallpapers = [
  {
    name: 'Mountain Night',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
    type: 'dark' as const,
  },
  {
    name: 'Ocean View',
    url: 'https://images.unsplash.com/photo-1618588507085-c79565432917?w=1920&q=80',
    type: 'light' as const,
  },
  {
    name: 'Northern Lights',
    url: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1920&q=80',
    type: 'dark' as const,
  },
  {
    name: 'Desert Dunes',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80',
    type: 'light' as const,
  },
  {
    name: 'Night City',
    url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1920&q=80',
    type: 'dark' as const,
  },
  {
    name: 'Cherry Blossom',
    url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1920&q=80',
    type: 'light' as const,
  },
];

export function SettingsApp({ id: _id }: { id: string }) {
  const {
    theme,
    setTheme,
    accentColor,
    setAccentColor,
    wallpaper,
    setWallpaper,
    animationSpeed,
    setAnimationSpeed,
    dockPosition,
    setDockPosition,
    transparency,
    setTransparency,
    soundEnabled,
    setSoundEnabled,
  } = useAppStore();

  const isDark = theme === 'dark';

  const labelClass = `text-xs font-semibold mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`;

  return (
    <div className={`h-full overflow-y-auto ${isDark ? 'bg-gray-900/60' : 'bg-gray-100/60'}`}>
      <div className="max-w-lg mx-auto p-6 space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Settings
        </motion.h2>

        {/* Theme */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <h3 className={labelClass}>Appearance</h3>
          <div className="flex gap-2">
            {[
              { value: 'dark' as const, label: 'Dark', icon: <FiMoon className="w-4 h-4" /> },
              { value: 'light' as const, label: 'Light', icon: <FiSun className="w-4 h-4" /> },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setTheme(opt.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  theme === opt.value
                    ? 'bg-blue-500 text-white'
                    : isDark
                    ? 'bg-white/10 text-white/60 hover:bg-white/15'
                    : 'bg-black/5 text-gray-600 hover:bg-black/10'
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Accent Color */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className={labelClass}>Accent Color</h3>
          <div className="flex gap-2 flex-wrap">
            {accentColors.map((color) => (
              <button
                key={color.value}
                onClick={() => setAccentColor(color.value)}
                className="w-8 h-8 rounded-full transition-transform hover:scale-110 active:scale-95"
                style={{
                  backgroundColor: color.value,
                  boxShadow:
                    accentColor === color.value ? `0 0 0 3px ${isDark ? 'white' : 'black'}, 0 0 0 5px ${color.value}40` : 'none',
                }}
                title={color.name}
                aria-label={`Set accent color to ${color.name}`}
              />
            ))}
          </div>
        </motion.section>

        {/* Wallpaper */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <h3 className={labelClass}>Wallpaper</h3>
          <div className="grid grid-cols-3 gap-2">
            {wallpapers.map((wp) => (
              <button
                key={wp.name}
                onClick={() => setWallpaper(wp.url)}
                className={`relative h-20 rounded-xl overflow-hidden transition-all hover:scale-105 ${
                  wallpaper === wp.url ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-transparent' : ''
                }`}
                title={wp.name}
                aria-label={`Set wallpaper: ${wp.name}`}
              >
                <img src={wp.url} alt={wp.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-black/50">
                  <span className="text-[9px] text-white truncate block">{wp.name}</span>
                </div>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Animation Speed */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className={labelClass}>Animation Speed</h3>
          <div className="flex items-center gap-3">
            <span className={`text-xs ${isDark ? 'text-white/40' : 'text-gray-500'}`}>Slow</span>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.25"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              className="flex-1 accent-blue-500"
            />
            <span className={`text-xs ${isDark ? 'text-white/40' : 'text-gray-500'}`}>Fast</span>
          </div>
        </motion.section>

        {/* Dock Position */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className={labelClass}>Dock Position</h3>
          <div className="flex gap-2">
            {(['bottom', 'left', 'right'] as const).map((pos) => (
              <button
                key={pos}
                onClick={() => setDockPosition(pos)}
                className={`px-4 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                  dockPosition === pos
                    ? 'bg-blue-500 text-white'
                    : isDark
                    ? 'bg-white/10 text-white/60 hover:bg-white/15'
                    : 'bg-black/5 text-gray-600 hover:bg-black/10'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Transparency */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className={labelClass}>Window Transparency</h3>
          <input
            type="range"
            min="0"
            max="100"
            value={transparency}
            onChange={(e) => setTransparency(parseInt(e.target.value))}
            className="w-full accent-blue-500"
          />
        </motion.section>

        {/* Sound */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex items-center justify-between"
        >
          <h3 className={labelClass}>Sound Effects</h3>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`relative w-10 h-6 rounded-full transition-colors ${
              soundEnabled ? 'bg-blue-500' : isDark ? 'bg-white/20' : 'bg-gray-300'
            }`}
            role="switch"
            aria-checked={soundEnabled}
            aria-label="Toggle sound effects"
          >
            <motion.div
              className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
              animate={{ left: soundEnabled ? 'calc(100% - 22px)' : '2px' }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
        </motion.section>
      </div>
    </div>
  );
}
