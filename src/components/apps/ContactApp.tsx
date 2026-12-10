import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Send } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';

interface ContactAppProps {
  onCopyEmail: () => void;
}

const TOPIC_TEMPLATES: Record<string, string> = {
  'Content Strategy Lead':
    'Hello Sabba, we are hiring for a content strategy role and would like to share the brief and learn about your availability.',
  'Editorial & Books':
    'Hello Sabba, we have an upcoming editorial or publishing project and would like to check your schedule.',
  'Global PR Campaign':
    'Hello Sabba, our team is planning a PR campaign and would like to discuss the scope and timeline with you.',
  'Web UX & Copywriting':
    'Hello Sabba, we are updating our website copy and structure and would like to ask about your availability.',
};

const INQUIRY_TOPICS = Object.keys(TOPIC_TEMPLATES);

export const ContactApp: React.FC<ContactAppProps> = ({ onCopyEmail }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState<string>(
    TOPIC_TEMPLATES[INQUIRY_TOPICS[0]]
  );

  const handleSelectTopic = (nextTopic: string) => {
    setTopic(nextTopic);
    setMessage(TOPIC_TEMPLATES[nextTopic] || TOPIC_TEMPLATES[INQUIRY_TOPICS[0]]);
  };

  const handleCopyEmail = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyNote = async () => {
    const fullText = `Topic - ${topic}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Fallback handled silently
    }
    setCopiedNote(true);
    window.setTimeout(() => setCopiedNote(false), 2000);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `${topic} Inquiry via SabbaOS 2000`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="flex min-h-full flex-col gap-5 bg-white p-5 sm:p-6 text-[#3B2314]">
      <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFE5D4] p-5">
        <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
          Direct Channels / Hong Kong (HKT)
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#3B2314]">
          Get in Touch With Sabba Irfan
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#3B2314]">
          Available for senior content roles, editorial leadership, and international PR commissions.
        </p>
      </div>

      {/* Clickable Contact Cards */}
      <div className="grid grid-cols-1 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[5px] border-2 border-[#3B2314] bg-[#FFF8E6] px-4 py-3">
          <div>
            <div className="font-mono text-xs text-[#6E4730]">Email Address</div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-mono text-sm font-bold text-[#3B2314] underline decoration-2 decoration-[#FF8A3D] underline-offset-4"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="y2k-bevel-btn inline-flex items-center gap-1.5 rounded-[4px] bg-[#FFD15C] px-3 py-1.5 font-mono text-xs font-bold text-[#3B2314]"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Email
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={CONTACT_INFO.linkedinHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-[5px] border-2 border-[#3B2314] bg-white px-4 py-3 hover:bg-[#FFD15C]/40 transition-colors"
          >
            <div>
              <div className="font-mono text-xs text-[#6E4730]">LinkedIn</div>
              <div className="font-mono text-xs font-bold text-[#3B2314]">
                {CONTACT_INFO.linkedinLabel}
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-[#FF8A3D]" />
          </a>

          <a
            href={CONTACT_INFO.clippingsHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-[5px] border-2 border-[#3B2314] bg-white px-4 py-3 hover:bg-[#FF7EB6]/30 transition-colors"
          >
            <div>
              <div className="font-mono text-xs text-[#6E4730]">Press Clippings</div>
              <div className="font-mono text-xs font-bold text-[#3B2314]">
                {CONTACT_INFO.clippingsLabel}
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-[#FF7EB6]" />
          </a>
        </div>
      </div>

      {/* Quick Message Composer */}
      <div className="space-y-3 border-t-2 border-[#3B2314] pt-4">
        <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
          Quick Note Composer
        </div>

        <div className="flex flex-wrap gap-1.5">
          {INQUIRY_TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleSelectTopic(item)}
              className={`rounded-[4px] border-2 border-[#3B2314] px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                topic === item
                  ? 'bg-[#FF7EB6] text-[#3B2314]'
                  : 'bg-[#FFFDF5] text-[#6E4730] hover:bg-[#FFD15C]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <textarea
          rows={4}
          aria-label="Draft your message to Sabba"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[5px] border-2 border-[#3B2314] bg-[#FFFDF5] p-3 text-sm leading-relaxed text-[#3B2314]"
        />

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-[#FF8A3D] px-4 py-2 font-mono text-xs font-bold text-[#3B2314]"
          >
            <Send className="h-3.5 w-3.5" />
            Send via Mail App
          </a>
          <button
            type="button"
            onClick={handleCopyNote}
            className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-white px-4 py-2 font-mono text-xs font-bold text-[#3B2314]"
          >
            {copiedNote ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#FF8A3D]" />
                Note Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Note Text
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
