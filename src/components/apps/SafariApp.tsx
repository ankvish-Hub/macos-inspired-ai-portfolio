import { useState } from 'react';
import {
  FiHome, FiExternalLink, FiSearch,} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { useAppStore } from '@/store';
import leetcodeIcon from '@/assets/leetcode.svg';

export function SafariApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';

  const [url, setUrl] = useState('');

  const openUrl = (value: string) => {
    let target = value.trim();

    if (!target) return;

    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = `https://${target}`;
    }

    window.open(target, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    openUrl(url);
  };

  const favorites = [
    {
      name: 'Google',
      icon: <span className="text-3xl font-bold text-blue-500">G</span>,
      url: 'https://www.google.com',
      className: isDark
        ? 'bg-white text-gray-800'
        : 'bg-white text-gray-800',
    },
    {
      name: 'GitHub',
      icon: <FaGithub className="h-8 w-8" />,
      url: 'https://github.com/ankvish-Hub',
      className: isDark
        ? 'bg-[#171717] text-white border border-white/10'
        : 'bg-[#171717] text-white',
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedinIn className="h-8 w-8" />,
      url: 'https://www.linkedin.com/in/ankit-vishwakarma-77ab89235',
      className: 'bg-[#0a8dd8] text-white',
    },
    {
      name: 'LeetCode',
      icon: (
        <img
          src={leetcodeIcon}
          alt="LeetCode"
          className="w-8 h-8 object-contain"
        />
      ),
      url: 'https://leetcode.com/u/_Ankit_Vishwakarma/',
      className: 'bg-[#FFA116] text-white',
    },
  ];

  return (
    <div
      className={`
        h-full w-full
        flex flex-col
        overflow-hidden
        ${isDark
          ? 'bg-[#151516] text-white'
          : 'bg-[#f5f5f7] text-gray-900'
        }
      `}
    >
      {/* Safari Toolbar */}
      <div
        className={`
          h-14
          shrink-0
          flex items-center
          gap-4
          px-4
          border-b
          ${isDark
            ? 'bg-[#242426] border-white/10'
            : 'bg-[#e9e9eb] border-black/10'
          }
        `}
      >
        {/* Traffic Light */}
        <div className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
        </div>

        {/* Home */}
        <button
          type="button"
          className={`
            flex h-8 w-8
            items-center justify-center
            rounded-lg
            transition-colors
            ${isDark
              ? 'text-white/60 hover:bg-white/10 hover:text-white'
              : 'text-gray-500 hover:bg-black/5 hover:text-gray-900'
            }
          `}
          aria-label="Home"
        >
          <FiHome className="h-4 w-4" />
        </button>

        {/* Address Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex-1"
        >
          <div
            className={`
              mx-auto
              flex h-8
              max-w-xl
              items-center
              rounded-lg
              px-3
              ${isDark
                ? 'bg-black/30'
                : 'bg-white/70'
              }
            `}
          >
            <FiSearch
              className={`
                mr-2
                h-3.5 w-3.5
                ${isDark
                  ? 'text-white/35'
                  : 'text-gray-400'
                }
              `}
            />

            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Safari Start Page"
              className={`
                w-full
                bg-transparent
                text-center
                text-xs
                outline-none
                ${isDark
                  ? 'text-white placeholder:text-white/60'
                  : 'text-gray-700 placeholder:text-gray-500'
                }
              `}
            />
          </div>
        </form>

        {/* New Tab */}
        <button
          type="button"
          className={`
            flex h-8 w-8
            items-center justify-center
            rounded-lg
            transition-colors
            ${isDark
              ? 'text-white/60 hover:bg-white/10'
              : 'text-gray-500 hover:bg-black/5'
            }
          `}
          aria-label="New Tab"
        >
          <span className="text-lg">＋</span>
        </button>
      </div>

      {/* Start Page */}
      <main
        className={`
          flex-1
          overflow-y-auto
          ${isDark
            ? 'bg-[#151516]'
            : 'bg-[#f5f5f7]'
          }
        `}
      >
        <div className="flex min-h-full items-center justify-center px-6 py-16">
          <div className="w-full max-w-2xl text-center">

            {/* Title */}
            <h1
              className={`
                mb-10
                text-3xl
                font-normal
                tracking-tight
                ${isDark
                  ? 'text-white/90'
                  : 'text-gray-800'
                }
              `}
            >
              Favorites
            </h1>

            {/* Favorites */}
            <div className="flex flex-wrap justify-center gap-8">
              {favorites.map((favorite) => (
                <button
                  key={favorite.name}
                  type="button"
                  onClick={() => openUrl(favorite.url)}
                  className="group flex w-24 flex-col items-center gap-3"
                >
                  {/* Icon */}
                  <div
                    className={`
                      flex
                      h-18 w-18
                      h-[72px] w-[72px]
                      items-center justify-center
                      rounded-[18px]
                      shadow-sm
                      transition-transform
                      duration-200
                      group-hover:scale-105
                      ${favorite.className}
                    `}
                  >
                    {favorite.icon}
                  </div>

                  {/* Label */}
                  <span
                    className={`
                      text-sm
                      ${isDark
                        ? 'text-white/65'
                        : 'text-gray-600'
                      }
                    `}
                  >
                    {favorite.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Tip */}
            <p
              className={`
                mx-auto
                mt-20
                max-w-lg
                text-sm
                leading-relaxed
                ${isDark
                  ? 'text-white/35'
                  : 'text-gray-400'
                }
              `}
            >
              Tip: Enter any web URL in the address bar
              at the top, or click Google to perform
              custom queries.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}