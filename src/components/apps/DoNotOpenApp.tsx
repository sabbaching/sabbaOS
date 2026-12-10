import React, { useState } from 'react';
import { Sparkles, Copy, Check, Mail } from 'lucide-react';
import { CONTACT_INFO, SECRET_FUN_FACTS } from '../../data/portfolioData';

interface DoNotOpenAppProps {
  onOpenContact: () => void;
  onCopyEmail: () => void;
}

export const DoNotOpenApp: React.FC<DoNotOpenAppProps> = ({
  onOpenContact,
  onCopyEmail,
}) => {
  const [copiedLocal, setCopiedLocal] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 2000);
  };

  return (
    <div className="flex min-h-full flex-col justify-between bg-[#FFFDF5] p-5 sm:p-6 text-[#3B2314]">
      <div className="space-y-5">
        {/* Playful pink-and-yellow alert */}
        <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FF7EB6] p-5 shadow-[4px_4px_0px_#3B2314]">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#3B2314]">
            <Sparkles className="h-4 w-4" />
            Secret Recruiter Fast-Track
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#3B2314] sm:text-3xl [text-wrap:balance]">
            You found the secret recruiter fast-track!
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#3B2314]">
            Skip the scrolling. Sabba is based in Hong Kong and ready to lead high-impact content strategy, editorial programmes, and global PR.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenContact}
              className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-[#FFD15C] px-6 py-3 font-mono text-sm font-bold text-[#3B2314]"
            >
              <Mail className="h-4 w-4" />
              Hire Sabba Now
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-white px-4 py-3 font-mono text-xs font-bold text-[#3B2314]"
            >
              {copiedLocal ? (
                <>
                  <Check className="h-4 w-4 text-[#FF8A3D]" />
                  Copied {CONTACT_INFO.email}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy {CONTACT_INFO.email}
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4 Fun Facts */}
        <div className="space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
            Four Quick Facts From The Desk
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SECRET_FUN_FACTS.map((fact, idx) => (
              <div
                key={fact}
                className="rounded-[5px] border-2 border-[#3B2314] bg-[#FFD15C]/40 p-3.5"
              >
                <div className="font-mono text-xs font-bold text-[#FF8A3D] tabular-nums">
                  Fact 0{idx + 1}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#3B2314]">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
