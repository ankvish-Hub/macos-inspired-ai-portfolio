import { useEffect } from 'react';
import { Desktop } from '@/components/Desktop';
import { useAppStore } from '@/store';

export default function App() {
  const booted = useAppStore((s) => s.booted);
  const openWindow = useAppStore((s) => s.openWindow);

  useEffect(() => {
    if (booted) {
      // Auto-open Finder on boot
      const timer = setTimeout(() => {
        openWindow('finder', 'Finder');
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [booted, openWindow]);

  return <Desktop />;
}
