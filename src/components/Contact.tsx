import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-[#9333EA] uppercase dark:text-[#E879F9]">
            05 / Contact
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#220D33] dark:text-[#FAF5FF]">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#573B70] dark:text-[#CFB8E8]">
            Open to Data Science, Machine Learning, and Analytics roles or project collaborations.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-5 shadow-2xs hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="uv-glow-sm inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C026D3]/35 bg-[#D946EF]/12 text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[11px] text-[#573B70] dark:text-[#CFB8E8]">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-[#220D33] hover:text-[#7C1DF2] dark:text-[#FAF5FF] dark:hover:text-[#E879F9]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFCCF5] px-2.5 py-1.5 font-mono text-[11px] text-[#573B70] transition-colors hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7C1DF2] dark:text-[#E879F9]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-5 shadow-2xs hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="uv-glow-sm inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C026D3]/35 bg-[#D946EF]/12 text-[#7C1DF2] dark:border-[#E879F9]/40 dark:bg-[#D946EF]/15 dark:text-[#E879F9]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[11px] text-[#573B70] dark:text-[#CFB8E8]">
                      PHONE
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-[#220D33] hover:text-[#7C1DF2] dark:text-[#FAF5FF] dark:hover:text-[#E879F9]"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DFCCF5] px-2.5 py-1.5 font-mono text-[11px] text-[#573B70] transition-colors hover:border-[#B026FF]/60 hover:text-[#7C1DF2] dark:border-[#3A1959] dark:text-[#CFB8E8] dark:hover:border-[#D946EF]/75 dark:hover:text-[#E879F9]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7C1DF2] dark:text-[#E879F9]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="uv-card-hover flex items-center gap-3 rounded-2xl border border-[#DFCCF5] bg-white p-4 shadow-2xs hover:-translate-y-0.5 hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75"
              >
                <Linkedin className="h-4 w-4 text-[#7C1DF2] dark:text-[#E879F9]" />
                <div>
                  <div className="font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
                    LINKEDIN
                  </div>
                  <div className="text-xs font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                    janarthananvk
                  </div>
                </div>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="uv-card-hover flex items-center gap-3 rounded-2xl border border-[#DFCCF5] bg-white p-4 shadow-2xs hover:-translate-y-0.5 hover:border-[#B026FF]/60 dark:border-[#3A1959] dark:bg-[#170B24] dark:hover:border-[#D946EF]/75"
              >
                <Github className="h-4 w-4 text-[#7C1DF2] dark:text-[#E879F9]" />
                <div>
                  <div className="font-mono text-[10px] text-[#573B70] dark:text-[#CFB8E8]">
                    GITHUB
                  </div>
                  <div className="text-xs font-semibold text-[#220D33] dark:text-[#FAF5FF]">
                    janarthanan2
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Note Form */}
          <form
            onSubmit={handleSubmit}
            className="uv-card-hover rounded-2xl border border-[#DFCCF5] bg-white p-6 shadow-2xs lg:col-span-7 dark:border-[#3A1959] dark:bg-[#170B24]"
          >
            <h3 className="font-display text-lg font-semibold text-[#220D33] dark:text-[#FAF5FF]">
              Send a Quick Note
            </h3>
            <p className="mt-1 text-xs text-[#573B70] dark:text-[#CFB8E8]">
              Opens your default email client pre-filled to {profile.email}.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] font-medium text-[#573B70] dark:text-[#CFB8E8]"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Collaborator"
                  className="mt-1.5 w-full rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 px-3.5 py-2.5 text-sm text-[#220D33] focus:border-[#9D17FF] focus:shadow-[0_0_0_3px_rgba(157,23,255,0.15)] focus:outline-none dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF] dark:focus:border-[#E879F9] dark:focus:shadow-[0_0_0_3px_rgba(232,121,249,0.2)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] font-medium text-[#573B70] dark:text-[#CFB8E8]"
                >
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 px-3.5 py-2.5 text-sm text-[#220D33] focus:border-[#9D17FF] focus:shadow-[0_0_0_3px_rgba(157,23,255,0.15)] focus:outline-none dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF] dark:focus:border-[#E879F9] dark:focus:shadow-[0_0_0_3px_rgba(232,121,249,0.2)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] font-medium text-[#573B70] dark:text-[#CFB8E8]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about a role, interview, or data science project..."
                className="mt-1.5 w-full rounded-xl border border-[#DFCCF5] bg-[#F2E9FF]/75 px-3.5 py-2.5 text-sm text-[#220D33] focus:border-[#9D17FF] focus:shadow-[0_0_0_3px_rgba(157,23,255,0.15)] focus:outline-none dark:border-[#3A1959] dark:bg-[#10071A] dark:text-[#FAF5FF] dark:focus:border-[#E879F9] dark:focus:shadow-[0_0_0_3px_rgba(232,121,249,0.2)]"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="uv-glow inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C1DF2] via-[#9D17FF] to-[#C026D3] px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110 dark:from-[#8B1CF6] dark:via-[#B026FF] dark:to-[#D946EF]"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>

              {submitted && (
                <span className="font-mono text-xs text-[#7C1DF2] dark:text-[#E879F9]">
                  Email draft ready in your mail app.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
