import { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMinus, FiSquare, FiX } from 'react-icons/fi';
import { useAppStore, WindowState } from '@/store';
import { cn } from '@/utils/cn';

interface WindowProps {
  windowState: WindowState;
  children: React.ReactNode;
}

export function Window({ windowState, children }: WindowProps) {
  const { id, title, zIndex, position, size, isMaximized, isMinimized } = windowState;
  const {
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    moveWindow,
    resizeWindow,
    theme,
    transparency,
  } = useAppStore();

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  // Bring to front on click
  const handleFocus = useCallback(() => {
    focusWindow(id);
  }, [focusWindow, id]);

  // Window dragging
  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      if (isMaximized) return;
      e.stopPropagation();
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
      focusWindow(id);
    },
    [position, isMaximized, focusWindow, id]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      moveWindow(id, {
        x: Math.max(-100, e.clientX - dragStart.x),
        y: Math.max(0, e.clientY - dragStart.y),
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart, id, moveWindow]);

  // Resize
  const handleResizeStart = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      setIsResizing(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      focusWindow(id);
    },
    [focusWindow, id]
  );

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      resizeWindow(id, {
        width: Math.max(400, size.width + dx),
        height: Math.max(300, size.height + dy),
      });
      setDragStart({ x: e.clientX, y: e.clientY });
    };

    const handleMouseUp = () => setIsResizing(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, dragStart, id, size, resizeWindow]);

  const bgOpacity = transparency / 100;
  const bgColor = isDark
    ? `rgba(30, 30, 35, ${0.7 + bgOpacity * 0.25})`
    : `rgba(245, 245, 247, ${0.7 + bgOpacity * 0.25})`;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={
        isMinimized
          ? { opacity: 0, scale: 0.5, y: 100 }
          : isMaximized
          ? { opacity: 1, scale: 1, x: 0, y: 0, width: '100vw', height: 'calc(100vh - 56px)' }
          : {
              opacity: 1,
              scale: 1,
              x: position.x,
              y: position.y,
              width: size.width,
              height: size.height,
            }
      }
      exit={{ opacity: 0, scale: 0.85, y: 20, transition: { duration: 0.15 } }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 28,
        mass: 0.8,
      }}
      className={cn(
        'fixed rounded-xl overflow-hidden flex flex-col border border-white/10',
        isDragging && 'cursor-grabbing',
        !isMaximized && 'shadow-2xl'
      )}
      style={{
        zIndex,
        backgroundColor: bgColor,
        backdropFilter: `blur(${20 + bgOpacity * 10}px) saturate(180%)`,
        WebkitBackdropFilter: `blur(${20 + bgOpacity * 10}px) saturate(180%)`,
        boxShadow: isMaximized
          ? 'none'
          : '0 25px 80px rgba(0,0,0,0.5), 0 0 1px rgba(255,255,255,0.1)',
      }}
      onClick={handleFocus}
      role="dialog"
      aria-label={title}
    >
      {/* Title Bar */}
      <div
        className="flex items-center h-10 px-3 select-none cursor-grab active:cursor-grabbing"
        onMouseDown={handleDragStart}
        onDoubleClick={() => maximizeWindow(id)}
      >
        {/* Traffic Lights */}
        <div className="flex items-center gap-2 mr-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors flex items-center justify-center group"
            aria-label="Close window"
          >
            <FiX className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors flex items-center justify-center group"
            aria-label="Minimize window"
          >
            <FiMinus className="w-2 h-2 text-yellow-900 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              maximizeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors flex items-center justify-center group"
            aria-label="Maximize window"
          >
            <FiSquare className="w-1.5 h-1.5 text-green-900 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Title */}
        <div className="flex-1 text-center">
          <span
            className={`text-xs font-semibold ${isDark ? 'text-white/80' : 'text-gray-700'}`}
          >
            {title}
          </span>
        </div>

        <div className="w-14" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">{children}</div>

      {/* Resize handle */}
      {!isMaximized && (
        <div
          className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize"
          onMouseDown={handleResizeStart}
        />
      )}
    </motion.div>
  );
}
