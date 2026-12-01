import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCommand } from 'react-icons/fi';
import { useAppStore } from '@/store';

export function BootScreen() {
  const theme = useAppStore((s) => s.theme);
  const setBooted = useAppStore((s) => s.setBooted);
  const isDark = theme === 'dark';

  useEffect(() => {
    const bootTimer = setTimeout(() => setBooted(true), 2800);

    const skipBoot = () => setBooted(true);
    window.addEventListener('keydown', skipBoot);

    return () => {
      clearTimeout(bootTimer);
      window.removeEventListener('keydown', skipBoot);
    };
  }, [setBooted]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center ${
        isDark ? 'bg-[#1d1d1f]' : 'bg-[#f5f5f7]'
      }`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-7"
      >
        {/* Logo */}
        <div
          className={`w-20 h-20 rounded-[20px] flex items-center justify-center ${
            isDark
              ? 'bg-[#2c2c2e] border border-white/10'
              : 'bg-white border border-black/5'
          }`}
          style={{
            boxShadow: isDark
              ? '0 12px 40px rgba(0,0,0,0.35)'
              : '0 12px 40px rgba(0,0,0,0.08)',
          }}
        >
          <FiCommand
            className={`w-9 h-9 ${
              isDark ? 'text-white/80' : 'text-[#1d1d1f]'
            }`}
          />
        </div>

        {/* Progress Bar */}
        <div className="w-52">
          <div
            className={`h-1 rounded-full overflow-hidden ${
              isDark ? 'bg-white/10' : 'bg-black/10'
            }`}
          >
            <motion.div
              className={`h-full rounded-full ${
                isDark ? 'bg-white/70' : 'bg-[#1d1d1f]'
              }`}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.5,
                ease: [0.4, 0, 0.2, 1],
              }}
            />
          </div>
        </div>

        {/* Status */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className={`text-xs ${
            isDark ? 'text-white/45' : 'text-black/45'
          }`}
        >
          Starting up...
        </motion.p>
      </motion.div>

      {/* Skip */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className={`absolute bottom-10 text-xs ${
          isDark ? 'text-white/25' : 'text-black/30'
        }`}
      >
        Press any key to skip
      </motion.p>
    </div>
  );
}