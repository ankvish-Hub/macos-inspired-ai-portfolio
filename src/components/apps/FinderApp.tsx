import { useState } from 'react';
import { FiChevronRight, FiFolder, FiHome } from 'react-icons/fi';
import { useAppStore } from '@/store';

import folderIcon from '../../assets/icons8-mac-folder-48.png';

const folders = [
  {
    id: 'about' as const,
    label: 'About Me',
  },
  {
    id: 'projects' as const,
    label: 'Projects',
  },
  {
    id: 'ai-assistant' as const,
    label: 'AI Assistant',
  },
  {
    id: 'resume' as const,
    label: 'Resume',
  },
];

export function FinderApp({ id: _id }: { id: string }) {
  const { openWindow, theme } = useAppStore();
  const isDark = theme === 'dark';

  const [selected, setSelected] = useState<string | null>(null);

  const openFolder = (
    id: (typeof folders)[number]['id'],
    label: string
  ) => {
    openWindow(id, label);
  };

  return (
    <div
      className={`
        flex h-full w-full overflow-hidden
        ${
          isDark
            ? 'bg-[#1e1e1e] text-white'
            : 'bg-[#f5f5f7] text-gray-900'
        }
      `}
    >
      {/* ============================== */}
      {/* Sidebar                         */}
      {/* ============================== */}

      <aside
        className={`
          hidden w-44 shrink-0
          border-r
          md:block
          ${
            isDark
              ? 'border-white/10 bg-white/[0.03]'
              : 'border-black/10 bg-black/[0.02]'
          }
        `}
      >
        <div className="px-4 pt-5">
          <p
            className={`
              mb-2
              px-2
              text-[11px]
              font-semibold
              uppercase
              tracking-wide
              ${
                isDark
                  ? 'text-white/35'
                  : 'text-gray-400'
              }
            `}
          >
            Favorites
          </p>

          <button
            type="button"
            className={`
              flex w-full items-center gap-2
              rounded-md
              px-2 py-1.5
              text-left
              text-xs
              ${
                isDark
                  ? 'bg-white/10 text-white'
                  : 'bg-black/5 text-gray-800'
              }
            `}
          >
            <FiHome
              className={`
                h-3.5 w-3.5
                ${
                  isDark
                    ? 'text-white/60'
                    : 'text-gray-500'
                }
              `}
            />

            Home
          </button>

          <p
            className={`
              mb-2 mt-6
              px-2
              text-[11px]
              font-semibold
              uppercase
              tracking-wide
              ${
                isDark
                  ? 'text-white/35'
                  : 'text-gray-400'
              }
            `}
          >
            Locations
          </p>

          <div className="space-y-0.5">
            <SidebarItem
              icon={<FiFolder />}
              label="Portfolio"
              isDark={isDark}
              active
            />

            <SidebarItem
              icon={<FiFolder />}
              label="Projects"
              isDark={isDark}
            />

            <SidebarItem
              icon={<FiFolder />}
              label="Documents"
              isDark={isDark}
            />
          </div>
        </div>
      </aside>

      {/* ============================== */}
      {/* Main Finder Area               */}
      {/* ============================== */}

      <main className="flex min-w-0 flex-1 flex-col">
        {/* Toolbar */}
        <div
          className={`
            flex h-12 shrink-0
            items-center
            justify-between
            border-b
            px-4
            ${
              isDark
                ? 'border-white/10'
                : 'border-black/10'
            }
          `}
        >
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={`
                flex h-7 w-7
                items-center justify-center
                rounded-md
                ${
                  isDark
                    ? 'text-white/40 hover:bg-white/10 hover:text-white/80'
                    : 'text-gray-400 hover:bg-black/5 hover:text-gray-700'
                }
              `}
              aria-label="Back"
            >
              ‹
            </button>

            <button
              type="button"
              className={`
                flex h-7 w-7
                items-center justify-center
                rounded-md
                ${
                  isDark
                    ? 'text-white/40 hover:bg-white/10 hover:text-white/80'
                    : 'text-gray-400 hover:bg-black/5 hover:text-gray-700'
                }
              `}
              aria-label="Forward"
            >
              ›
            </button>
          </div>

          <div
            className={`
              absolute left-1/2
              -translate-x-1/2
              text-xs
              font-medium
              ${
                isDark
                  ? 'text-white/75'
                  : 'text-gray-700'
              }
            `}
          >
            Portfolio
          </div>

          <div className="w-16" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5">
            {/* Section heading */}
            <div className="mb-5">
              <h2
                className={`
                  text-sm
                  font-semibold
                  ${
                    isDark
                      ? 'text-white/90'
                      : 'text-gray-800'
                  }
                `}
              >
                Portfolio
              </h2>

              <p
                className={`
                  mt-0.5
                  text-xs
                  ${
                    isDark
                      ? 'text-white/40'
                      : 'text-gray-400'
                  }
                `}
              >
                {folders.length} items
              </p>
            </div>

            {/* Folder Grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {folders.map((folder) => {
                const isSelected =
                  selected === folder.id;

                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() =>
                      setSelected(folder.id)
                    }
                    onDoubleClick={() =>
                      openFolder(
                        folder.id,
                        folder.label
                      )
                    }
                    className={`
                      group
                      flex
                      min-h-[120px]
                      flex-col
                      items-center
                      justify-center
                      rounded-lg
                      px-3
                      py-4
                      transition-colors
                      ${
                        isSelected
                          ? isDark
                            ? 'bg-blue-500/20'
                            : 'bg-blue-500/10'
                          : isDark
                            ? 'hover:bg-white/[0.06]'
                            : 'hover:bg-black/[0.04]'
                      }
                    `}
                    aria-label={`Open ${folder.label}`}
                  >
                    <img
                      src={folderIcon}
                      alt=""
                      className="
                        h-12
                        w-12
                        object-contain
                        transition-transform
                        duration-150
                        group-hover:scale-105
                      "
                    />

                    <span
                      className={`
                        mt-2
                        max-w-full
                        truncate
                        text-xs
                        ${
                          isSelected
                            ? 'font-medium text-blue-500'
                            : isDark
                              ? 'text-white/75'
                              : 'text-gray-700'
                        }
                      `}
                    >
                      {folder.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div
          className={`
            flex h-7
            shrink-0
            items-center
            border-t
            px-4
            ${
              isDark
                ? 'border-white/10 text-white/30'
                : 'border-black/10 text-gray-400'
            }
          `}
        >
          <span className="text-[10px]">
            {folders.length} items
          </span>
        </div>
      </main>
    </div>
  );
}

/* ================================= */
/* Sidebar Item                      */
/* ================================= */

function SidebarItem({
  icon,
  label,
  isDark,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  isDark: boolean;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      className={`
        flex w-full
        items-center gap-2
        rounded-md
        px-2 py-1.5
        text-left
        text-xs
        ${
          active
            ? isDark
              ? 'bg-white/10 text-white'
              : 'bg-black/5 text-gray-800'
            : isDark
              ? 'text-white/50 hover:bg-white/5 hover:text-white/80'
              : 'text-gray-500 hover:bg-black/5 hover:text-gray-800'
        }
      `}
    >
      <span
        className={`
          ${
            isDark
              ? 'text-white/40'
              : 'text-gray-400'
          }
        `}
      >
        {icon}
      </span>

      {label}
    </button>
  );
}