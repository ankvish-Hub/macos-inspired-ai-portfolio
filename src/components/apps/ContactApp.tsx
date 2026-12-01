import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiSend,
  FiMail,
  FiUser,
  FiMessageSquare,
  FiCheck,
} from 'react-icons/fi';
import { useAppStore } from '@/store';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: ContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';

  const [form, setForm] = useState<ContactForm>(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const updateField = (
    field: keyof ContactForm,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete the required fields.');
      return;
    }

    setIsSending(true);
    setError('');

    // Replace this with your EmailJS / backend request.
    await new Promise((resolve) =>
      setTimeout(resolve, 1200)
    );

    setIsSending(false);
    setSent(true);
    setForm(initialForm);
  };

  const colors = {
    text: isDark ? 'text-white' : 'text-gray-900',
    secondary: isDark ? 'text-white/55' : 'text-gray-500',
    muted: isDark ? 'text-white/35' : 'text-gray-400',
    border: isDark ? 'border-white/10' : 'border-black/10',
    input: isDark
      ? 'bg-black/10 border-white/10 text-white placeholder:text-white/25 focus:border-blue-500/70'
      : 'bg-white/50 border-black/10 text-gray-900 placeholder:text-gray-400 focus:border-blue-500/70',
  };

  /* -------------------------------- */
  /* Success State                    */
  /* -------------------------------- */

  if (sent) {
    return (
      <div
        className={`
          h-full flex items-center justify-center
          ${isDark ? 'bg-[#1e1e1e]' : 'bg-[#f5f5f7]'}
        `}
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm px-6"
        >
          <div
            className="
              mx-auto mb-4
              flex h-12 w-12
              items-center justify-center
              rounded-full
              bg-blue-500
            "
          >
            <FiCheck className="h-6 w-6 text-white" />
          </div>

          <h2
            className={`text-base font-semibold ${colors.text}`}
          >
            Message Sent
          </h2>

          <p
            className={`
              mt-1.5
              text-sm leading-relaxed
              ${colors.secondary}
            `}
          >
            Thanks for reaching out. I'll get back to you
            as soon as possible.
          </p>

          <button
            type="button"
            onClick={() => setSent(false)}
            className={`
              mt-5
              rounded-lg
              px-4 py-1.5
              text-sm
              transition-colors
              ${
                isDark
                  ? 'bg-white/10 text-white hover:bg-white/15'
                  : 'bg-black/5 text-gray-700 hover:bg-black/10'
              }
            `}
          >
            Send another message
          </button>
        </motion.div>
      </div>
    );
  }

  /* -------------------------------- */
  /* Contact App                      */
  /* -------------------------------- */

  return (
    <div
      className={`
        h-full
        flex flex-col
        ${isDark ? 'bg-[#1e1e1e]' : 'bg-[#f5f5f7]'}
      `}
    >
      {/* Toolbar */}
      <div
        className={`
          h-12
          shrink-0
          flex items-center
          px-5
          border-b
          ${colors.border}
        `}
      >
        <div>
          <h1
            className={`
              text-sm
              font-semibold
              ${colors.text}
            `}
          >
            Contact
          </h1>

          <p
            className={`
              text-[11px]
              ${colors.muted}
            `}
          >
            Get in touch
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl p-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[180px_1fr]">
            
            {/* Left Information */}
            <aside>
              <div
                className={`
                  mb-5
                  flex h-14 w-14
                  items-center justify-center
                  rounded-xl
                  ${
                    isDark
                      ? 'bg-white/10'
                      : 'bg-white'
                  }
                  border
                  ${colors.border}
                `}
              >
                <FiMail
                  className={`
                    h-6 w-6
                    ${
                      isDark
                        ? 'text-white/70'
                        : 'text-gray-500'
                    }
                  `}
                />
              </div>

              <h2
                className={`
                  text-sm font-semibold
                  ${colors.text}
                `}
              >
                Let's talk
              </h2>

              <p
                className={`
                  mt-1.5
                  text-xs
                  leading-relaxed
                  ${colors.secondary}
                `}
              >
                Have a project, idea, or opportunity?
                Feel free to send me a message.
              </p>

              <div className="mt-5 space-y-3">
                <ContactDetail
                  icon={<FiMail />}
                  text="Email me"
                  isDark={isDark}
                />

                <ContactDetail
                  icon={<FiMessageSquare />}
                  text="Open to opportunities"
                  isDark={isDark}
                />
              </div>
            </aside>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <MacInput
                label="Name"
                required
                icon={<FiUser />}
                value={form.name}
                placeholder="Your name"
                onChange={(value) =>
                  updateField('name', value)
                }
                colors={colors}
              />

              <MacInput
                label="Email"
                required
                icon={<FiMail />}
                type="email"
                value={form.email}
                placeholder="you@example.com"
                onChange={(value) =>
                  updateField('email', value)
                }
                colors={colors}
              />

              <MacInput
                label="Subject"
                icon={<FiMessageSquare />}
                value={form.subject}
                placeholder="Subject"
                onChange={(value) =>
                  updateField('subject', value)
                }
                colors={colors}
              />

              {/* Message */}
              <div>
                <label
                  className={`
                    mb-1.5
                    block
                    text-xs
                    font-medium
                    ${colors.secondary}
                  `}
                >
                  Message
                  <span className="ml-1 text-blue-500">
                    *
                  </span>
                </label>

                <textarea
                  value={form.message}
                  onChange={(e) =>
                    updateField(
                      'message',
                      e.target.value
                    )
                  }
                  placeholder="Write your message..."
                  rows={6}
                  required
                  className={`
                    w-full
                    resize-none
                    rounded-lg
                    border
                    px-3
                    py-2.5
                    text-sm
                    outline-none
                    transition-colors
                    ${colors.input}
                  `}
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-xs text-red-500">
                  {error}
                </p>
              )}

              {/* Footer */}
              <div
                className={`
                  flex items-center
                  justify-between
                  border-t
                  pt-4
                  ${colors.border}
                `}
              >
                <span
                  className={`
                    text-[11px]
                    ${colors.muted}
                  `}
                >
                  Fields marked * are required
                </span>

                <button
                  type="submit"
                  disabled={isSending}
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-lg
                    bg-blue-500
                    px-4
                    py-2
                    text-xs
                    font-medium
                    text-white
                    shadow-sm
                    transition-colors
                    hover:bg-blue-600
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  {isSending ? (
                    <>
                      <span
                        className="
                          h-3.5
                          w-3.5
                          animate-spin
                          rounded-full
                          border-2
                          border-white/30
                          border-t-white
                        "
                      />
                      Sending
                    </>
                  ) : (
                    <>
                      <FiSend className="h-3.5 w-3.5" />
                      Send
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================= */
/* Mac Input                         */
/* ================================= */

interface MacInputProps {
  label: string;
  value: string;
  placeholder: string;
  icon: React.ReactNode;
  type?: string;
  required?: boolean;
  onChange: (value: string) => void;
  colors: {
    secondary: string;
    input: string;
  };
}

function MacInput({
  label,
  value,
  placeholder,
  icon,
  type = 'text',
  required = false,
  onChange,
  colors,
}: MacInputProps) {
  return (
    <div>
      <label
        className={`
          mb-1.5
          block
          text-xs
          font-medium
          ${colors.secondary}
        `}
      >
        {label}

        {required && (
          <span className="ml-1 text-blue-500">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <span
          className={`
            pointer-events-none
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-gray-400
          `}
        >
          {icon}
        </span>

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          required={required}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className={`
            w-full
            rounded-lg
            border
            py-2.5
            pl-9
            pr-3
            text-sm
            outline-none
            transition-colors
            ${colors.input}
          `}
        />
      </div>
    </div>
  );
}

/* ================================= */
/* Contact Detail                    */
/* ================================= */

function ContactDetail({
  icon,
  text,
  isDark,
}: {
  icon: React.ReactNode;
  text: string;
  isDark: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`
          text-sm
          ${
            isDark
              ? 'text-white/40'
              : 'text-gray-400'
          }
        `}
      >
        {icon}
      </span>

      <span
        className={`
          text-xs
          ${
            isDark
              ? 'text-white/50'
              : 'text-gray-500'
          }
        `}
      >
        {text}
      </span>
    </div>
  );
}