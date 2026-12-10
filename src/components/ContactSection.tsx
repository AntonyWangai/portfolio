import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function formatDisplayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export function ContactSection({ onOpenCvModal }: ContactSectionProps) {
  const { identity, links, careerFocus } = portfolioData;
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`,
    );
    const body = encodeURIComponent(
      `Name: ${senderName || 'Not provided'}\nEmail: ${senderEmail || 'Not provided'}\n\n${message}`,
    );

    if (links.email) {
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
      return;
    }

    // When email is still a placeholder, copy the structured inquiry cleanly
    const plainText = `To: ${identity.name}\nFrom: ${senderName || 'Visitor'} (${senderEmail || 'no email provided'})\n\n${message}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(plainText).then(() => {
        setCopiedNotice(true);
        setTimeout(() => setCopiedNotice(false), 3500);
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E6E4DD] py-16 dark:border-[#262930] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="Contact"
          title="Let's build something meaningful."
          description="Open to software engineering, full-stack, and .NET backend opportunities in Kenya, France, and internationally."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#E6E4DD] bg-white p-6 dark:border-[#262930] dark:bg-[#16181C]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#14533C] dark:text-[#5EC295]">
                Target Roles &amp; Markets
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {careerFocus.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded border border-[#E6E4DD] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#141413] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#E5E4DE]"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-2 border-t border-[#E6E4DD] pt-4 text-sm text-[#57554E] dark:border-[#262930] dark:text-[#A1A1AA]">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#14533C] dark:text-[#5EC295]" />
                  <span>
                    Based in <strong className="font-medium text-[#141413] dark:text-[#F3F2EE]">{identity.location}</strong> · Open to {careerFocus.markets.join(', ')}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3.5 dark:border-[#262930] dark:bg-[#16181C]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                      {links.email ?? links.emailPlaceholder}
                    </p>
                  </div>
                </div>
                {links.email ? (
                  <a
                    href={`mailto:${links.email}`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#14533C] hover:underline dark:text-[#5EC295]"
                  >
                    Send
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="shrink-0 rounded border border-dashed border-[#C8C4B8] px-2 py-0.5 font-mono text-[11px] text-[#57554E] dark:border-[#3A3E48] dark:text-[#A1A1AA]">
                    Placeholder
                  </span>
                )}
              </div>

              {/* Phone */}
              {links.phone ? (
                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3.5 dark:border-[#262930] dark:bg-[#16181C]">
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                        Phone
                      </p>
                      <p className="truncate text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                        {links.phone}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`tel:${links.phone}`}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#14533C] hover:underline dark:text-[#5EC295]"
                  >
                    Call
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}

              {/* GitHub */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3.5 dark:border-[#262930] dark:bg-[#16181C]">
                <div className="flex min-w-0 items-center gap-3">
                  <Github className="h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                      {links.github ? formatDisplayUrl(links.github) : links.githubPlaceholder}
                    </p>
                  </div>
                </div>
                {links.github ? (
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#14533C] hover:underline dark:text-[#5EC295]"
                  >
                    Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="shrink-0 rounded border border-dashed border-[#C8C4B8] px-2 py-0.5 font-mono text-[11px] text-[#57554E] dark:border-[#3A3E48] dark:text-[#A1A1AA]">
                    Placeholder
                  </span>
                )}
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3.5 dark:border-[#262930] dark:bg-[#16181C]">
                <div className="flex min-w-0 items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                      {links.linkedin ? formatDisplayUrl(links.linkedin) : links.linkedinPlaceholder}
                    </p>
                  </div>
                </div>
                {links.linkedin ? (
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#14533C] hover:underline dark:text-[#5EC295]"
                  >
                    Connect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="shrink-0 rounded border border-dashed border-[#C8C4B8] px-2 py-0.5 font-mono text-[11px] text-[#57554E] dark:border-[#3A3E48] dark:text-[#A1A1AA]">
                    Placeholder
                  </span>
                )}
              </div>

              {/* CV */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3.5 dark:border-[#262930] dark:bg-[#16181C]">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-4 w-4 shrink-0 text-[#14533C] dark:text-[#5EC295]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57554E] dark:text-[#A1A1AA]">
                      Curriculum Vitae
                    </p>
                    <p className="truncate text-sm font-medium text-[#141413] dark:text-[#F3F2EE]">
                      {links.cvUrl ? 'Antony-Wangai-CV.pdf' : 'Interactive Summary (PDF pending)'}
                    </p>
                  </div>
                </div>
                {links.cvUrl ? (
                  <div className="flex shrink-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={onOpenCvModal}
                      className="font-mono text-xs text-[#57554E] hover:text-[#141413] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#F3F2EE]"
                    >
                      Summary
                    </button>
                    <a
                      href={links.cvUrl}
                      download="Antony-Wangai-CV.pdf"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#14533C] hover:underline dark:text-[#5EC295]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCvModal}
                    className="shrink-0 font-mono text-xs font-medium text-[#14533C] hover:underline dark:text-[#5EC295]"
                  >
                    Open Summary
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Direct Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[#E6E4DD] bg-white p-6 dark:border-[#262930] dark:bg-[#16181C] sm:p-8"
            >
              <h3 className="text-lg font-semibold text-[#141413] dark:text-[#F3F2EE]">
                Send an inquiry
              </h3>
              <p className="mt-1 text-sm text-[#57554E] dark:text-[#A1A1AA]">
                {links.email
                  ? 'Drafts an email directly in your default mail client.'
                  : 'Email link is currently a placeholder in src/data/portfolio.ts — submitting copies your formatted inquiry to the clipboard.'}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-md border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A968D] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#F3F2EE] dark:placeholder:text-[#5E636E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full rounded-md border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A968D] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#F3F2EE] dark:placeholder:text-[#5E636E]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#57554E] dark:text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the engineering role, project scope, or collaboration..."
                  className="w-full resize-y rounded-md border border-[#E6E4DD] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A968D] dark:border-[#262930] dark:bg-[#0E0F11] dark:text-[#F3F2EE] dark:placeholder:text-[#5E636E]"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#2C2C2A] dark:bg-[#F3F2EE] dark:text-[#0E0F11] dark:hover:bg-[#E2E0D8]"
                >
                  {links.email ? (
                    <>
                      <Send className="h-4 w-4" />
                      Compose Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Formatted Inquiry
                    </>
                  )}
                </button>

                {copiedNotice ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#14533C] dark:text-[#5EC295]">
                    <Check className="h-3.5 w-3.5" />
                    Inquiry copied to clipboard
                  </span>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
