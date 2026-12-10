import React from 'react';

const WALLPAPER_SPARKLES: {
  top: string;
  left: string;
  size: number;
  color: string;
  delay: string;
  duration: string;
}[] = [
  { top: '8%', left: '16%', size: 16, color: '#FFD15C', delay: '0s', duration: '3.6s' },
  { top: '14%', left: '62%', size: 13, color: '#FF7EB6', delay: '0.8s', duration: '4.1s' },
  { top: '24%', left: '84%', size: 18, color: '#FF8A3D', delay: '1.5s', duration: '3.9s' },
  { top: '38%', left: '10%', size: 14, color: '#FF7EB6', delay: '2.1s', duration: '4.4s' },
  { top: '46%', left: '72%', size: 16, color: '#FFD15C', delay: '0.4s', duration: '3.5s' },
  { top: '62%', left: '19%', size: 15, color: '#FF8A3D', delay: '1.2s', duration: '4.2s' },
  { top: '71%', left: '54%', size: 13, color: '#FF7EB6', delay: '2.6s', duration: '3.7s' },
  { top: '79%', left: '88%', size: 16, color: '#FFD15C', delay: '0.9s', duration: '4.0s' },
];

const RISING_BUBBLES: { left: string; bottom: string; size: number; delay: string; color: string }[] = [
  { left: '8%', bottom: '68px', size: 10, delay: '0s', color: '#FFFFFF' },
  { left: '14%', bottom: '76px', size: 7, delay: '2.2s', color: '#FF7EB6' },
  { left: '34%', bottom: '62px', size: 9, delay: '1.1s', color: '#FFFFFF' },
  { left: '52%', bottom: '70px', size: 11, delay: '3.4s', color: '#FFD15C' },
  { left: '76%', bottom: '64px', size: 8, delay: '0.7s', color: '#FFFFFF' },
  { left: '86%', bottom: '72px', size: 10, delay: '4.1s', color: '#FF7EB6' },
  { left: '93%', bottom: '66px', size: 7, delay: '2.9s', color: '#FFFFFF' },
];

const ClownfishSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 36 24" width="44" height="30" className={className} shapeRendering="crispEdges">
    {/* Tail fin */}
    <path d="M2 12 L9 7 L9 17 Z" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.5" />
    {/* Dorsal fin */}
    <path d="M13 6 Q18 1 22 6 Z" fill="#FFD15C" stroke="#3B2314" strokeWidth="1.5" />
    {/* Body */}
    <ellipse cx="20" cy="12" rx="11" ry="7" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.5" />
    {/* Classic white clownfish stripes */}
    <path d="M14 6.5 Q16 12 14 17.5" stroke="#FFFDF5" strokeWidth="2.8" fill="none" />
    <path d="M22 5.8 Q24 12 22 18.2" stroke="#FFFDF5" strokeWidth="2.8" fill="none" />
    {/* Eye & cheek */}
    <circle cx="27" cy="10.5" r="1.4" fill="#3B2314" />
    <rect x="25" y="13" width="2" height="1.4" fill="#FF7EB6" />
  </svg>
);

const BabySharkSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 56 32" width="68" height="38" className={className} shapeRendering="crispEdges">
    {/* Dorsal fin */}
    <path d="M26 11 L32 2 L35 12 Z" fill="#FF9E6D" stroke="#3B2314" strokeWidth="1.5" />
    {/* Tail fin */}
    <path d="M47 16 L54 9 L52 16 L54 23 Z" fill="#FF9E6D" stroke="#3B2314" strokeWidth="1.5" />
    {/* Body (sunny coral-peach shark facing left) */}
    <path
      d="M8 17 C11 10, 34 9, 48 16 C35 24, 13 24, 8 17 Z"
      fill="#FFB085"
      stroke="#3B2314"
      strokeWidth="1.6"
    />
    {/* Cream belly */}
    <path d="M10 18 C16 22, 30 22, 38 19 C30 20, 18 20, 10 18 Z" fill="#FFFDF5" />
    {/* Cute side fin */}
    <path d="M24 19 L29 26 L21 21 Z" fill="#FF7EB6" stroke="#3B2314" strokeWidth="1.3" />
    {/* Eye, blush, and tiny friendly smile */}
    <circle cx="15" cy="15" r="1.5" fill="#3B2314" />
    <rect x="16" y="17" width="2.2" height="1.3" fill="#FF7EB6" />
    <path d="M11 18 Q13 19.5 15 18.5" stroke="#3B2314" strokeWidth="1.2" fill="none" />
  </svg>
);

const SeahorseSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 26 38" width="32" height="46" className={className} shapeRendering="crispEdges">
    {/* Back fin */}
    <path d="M16 14 L21 12 L20 19 L16 18 Z" fill="#FF7EB6" stroke="#3B2314" strokeWidth="1.3" />
    {/* Body & curled tail */}
    <path
      d="M12 6 C16 6, 18 10, 16 14 C18 19, 15 24, 12 27 C9 30, 11 34, 15 33 C17 32, 16 29, 14 30"
      fill="#FFD15C"
      stroke="#3B2314"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Snout */}
    <rect x="6" y="9" width="6" height="3" rx="1" fill="#FF8A3D" stroke="#3B2314" strokeWidth="1.3" />
    {/* Eye & belly stripes */}
    <circle cx="13" cy="9.5" r="1.3" fill="#3B2314" />
    <line x1="11" y1="16" x2="15" y2="16" stroke="#FF8A3D" strokeWidth="1.5" />
    <line x1="11" y1="20" x2="15" y2="20" stroke="#FF8A3D" strokeWidth="1.5" />
  </svg>
);

const StarfishSvg: React.FC<{ color: string; size?: number; className?: string }> = ({
  color,
  size = 28,
  className = '',
}) => (
  <svg
    viewBox="0 0 28 28"
    width={size}
    height={size}
    className={className}
    shapeRendering="crispEdges"
  >
    <path
      d="M14 2 L17.5 9.5 L25.5 10.5 L19.5 16 L21 24 L14 20 L7 24 L8.5 16 L2.5 10.5 L10.5 9.5 Z"
      fill={color}
      stroke="#3B2314"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="13.5" r="1" fill="#3B2314" />
    <circle cx="16" cy="13.5" r="1" fill="#3B2314" />
    <path d="M12.5 16 Q14 17.5 15.5 16" stroke="#3B2314" strokeWidth="1.1" fill="none" />
  </svg>
);

export const AquariumBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Warm sunny orange & pink underwater light rays */}
      <div
        className="y2k-aura-loop absolute -top-24 left-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 209, 92, 0.42) 0%, rgba(255, 138, 61, 0.16) 55%, transparent 75%)',
        }}
      />
      <div
        className="y2k-aura-loop absolute right-12 bottom-20 h-80 w-80 rounded-full blur-3xl"
        style={{
          animationDelay: '3s',
          background:
            'radial-gradient(circle, rgba(255, 126, 182, 0.28) 0%, rgba(255, 138, 61, 0.16) 55%, transparent 75%)',
        }}
      />

      {/* Twinkling Y2K sparkles */}
      {WALLPAPER_SPARKLES.map((sparkle, idx) => (
        <svg
          key={idx}
          viewBox="0 0 16 16"
          width={sparkle.size}
          height={sparkle.size}
          style={{
            top: sparkle.top,
            left: sparkle.left,
            animationDelay: sparkle.delay,
            animationDuration: sparkle.duration,
          }}
          className="y2k-sparkle-loop absolute"
          shapeRendering="crispEdges"
        >
          <rect x="7" y="1" width="2" height="14" fill={sparkle.color} />
          <rect x="1" y="7" width="14" height="2" fill={sparkle.color} />
          <rect x="5" y="5" width="6" height="6" fill={sparkle.color} opacity="0.6" />
          <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
        </svg>
      ))}

      {/* Tiny Rising Aquarium Bubbles */}
      {RISING_BUBBLES.map((bubble, idx) => (
        <div
          key={idx}
          style={{
            left: bubble.left,
            bottom: bubble.bottom,
            width: bubble.size,
            height: bubble.size,
            animationDelay: bubble.delay,
          }}
          className="aqua-bubble absolute rounded-full border-[1.5px] border-[#3B2314]/45"
        >
          <div
            className="h-full w-full rounded-full opacity-55"
            style={{ backgroundColor: bubble.color }}
          />
        </div>
      ))}

      {/* Swimming Cute Baby Shark (upper-mid aquarium) */}
      <div
        className="aqua-swim-left absolute top-[14%] left-0"
        style={{ opacity: 0.78 }}
      >
        <BabySharkSvg />
      </div>

      {/* Swimming Clownfish #1 (swimming right) */}
      <div
        className="aqua-swim-right absolute top-[34%] left-0"
        style={{ animationDelay: '-9s', opacity: 0.8 }}
      >
        <ClownfishSvg />
      </div>

      {/* Swimming Clownfish #2 (smaller, lower right swim) */}
      <div
        className="aqua-swim-right absolute top-[68%] left-0"
        style={{ animationDelay: '-21s', animationDuration: '24s', opacity: 0.76 }}
      >
        <ClownfishSvg className="scale-75" />
      </div>

      {/* Bobbing Cute Seahorse */}
      <div
        className="aqua-bob absolute bottom-[125px] left-[28%]"
        style={{ opacity: 0.78 }}
      >
        <SeahorseSvg />
      </div>

      {/* Tiny Moving Jellyfish #1 (pink & orange) */}
      <div
        className="y2k-jelly-swim absolute top-[18%] left-[9%]"
        style={{ opacity: 0.74 }}
      >
        <svg
          viewBox="0 0 32 36"
          width="36"
          height="40"
          className="y2k-jelly-pulse"
          shapeRendering="crispEdges"
        >
          <path
            d="M8 14 C8 6, 24 6, 24 14 Z"
            fill="#FF7EB6"
            fillOpacity="0.6"
            stroke="#FF8A3D"
            strokeWidth="1.5"
          />
          <rect x="12" y="10" width="3" height="2" fill="#FFFDF5" />
          <path
            d="M10 15 Q8 22 11 28 M16 15 Q18 23 15 30 M22 15 Q24 22 21 28"
            fill="none"
            stroke="#FF7EB6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Tiny Moving Jellyfish #2 (lemon & tangerine) */}
      <div
        className="y2k-jelly-swim absolute bottom-[26%] left-[58%]"
        style={{ animationDelay: '-7s', animationDuration: '22s', opacity: 0.68 }}
      >
        <svg
          viewBox="0 0 32 36"
          width="30"
          height="34"
          className="y2k-jelly-pulse"
          style={{ animationDelay: '-1.1s' }}
          shapeRendering="crispEdges"
        >
          <path
            d="M8 14 C8 6, 24 6, 24 14 Z"
            fill="#FFD15C"
            fillOpacity="0.65"
            stroke="#FF8A3D"
            strokeWidth="1.5"
          />
          <rect x="12" y="10" width="3" height="2" fill="#FFFDF5" />
          <path
            d="M11 15 Q9 21 12 26 M16 15 Q17 22 15 28 M21 15 Q23 21 20 26"
            fill="none"
            stroke="#FF8A3D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom Aquarium Seabed, Swaying Seaweed, Coral Reef & Starfish (sitting right above the 52px taskbar) */}
      <div className="absolute inset-x-0 bottom-[52px] h-28">
        {/* Warm sandy citrus seabed curve */}
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-14 w-full"
        >
          <path
            d="M0 45 Q240 16 480 42 T960 36 T1440 46 L1440 90 L0 90 Z"
            fill="#FFD15C"
            fillOpacity="0.58"
          />
          <path
            d="M0 58 Q320 38 680 62 T1440 52 L1440 90 L0 90 Z"
            fill="#FF8A3D"
            fillOpacity="0.28"
          />
        </svg>

        {/* Swaying Seaweed & Algae Left Cluster */}
        <div className="aqua-seaweed absolute bottom-2 left-[5%]">
          <svg viewBox="0 0 46 95" width="46" height="95">
            <path
              d="M14 95 Q6 70 16 48 Q24 28 12 6"
              fill="none"
              stroke="#7EC89B"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M28 95 Q36 74 26 54 Q18 35 30 16"
              fill="none"
              stroke="#5EB083"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>
        </div>

        {/* Pink Coral Branch Left-Mid */}
        <div className="absolute bottom-2 left-[12%] opacity-80">
          <svg viewBox="0 0 54 58" width="52" height="56">
            <path
              d="M27 56 L27 30 M27 40 L14 24 M14 24 L10 12 M14 24 L20 14 M27 32 L40 18 M40 18 L44 8 M40 18 L34 9"
              fill="none"
              stroke="#FF7EB6"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Swaying Algae Centre-Left */}
        <div
          className="aqua-seaweed absolute bottom-1 left-[41%]"
          style={{ animationDelay: '-1.8s' }}
        >
          <svg viewBox="0 0 38 82" width="38" height="82">
            <path
              d="M12 82 Q22 60 12 38 Q4 20 15 4"
              fill="none"
              stroke="#7EC89B"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.62"
            />
            <path
              d="M25 82 Q18 62 27 42"
              fill="none"
              stroke="#FFB067"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </div>

        {/* Orange & Pink Coral Mound Centre-Right */}
        <div className="absolute bottom-1 left-[67%] opacity-80">
          <svg viewBox="0 0 64 52" width="64" height="52">
            <path
              d="M14 52 C14 30, 32 30, 32 52 Z"
              fill="#FF8A3D"
              fillOpacity="0.65"
              stroke="#3B2314"
              strokeWidth="1.5"
            />
            <path
              d="M30 52 C30 22, 54 22, 54 52 Z"
              fill="#FF7EB6"
              fillOpacity="0.68"
              stroke="#3B2314"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Swaying Seaweed Right Corner */}
        <div
          className="aqua-seaweed absolute bottom-1 right-[7%]"
          style={{ animationDelay: '-2.6s' }}
        >
          <svg viewBox="0 0 52 98" width="52" height="98">
            <path
              d="M16 98 Q8 72 18 48 Q28 24 16 4"
              fill="none"
              stroke="#5EB083"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.68"
            />
            <path
              d="M34 98 Q42 74 32 50 Q24 30 35 12"
              fill="none"
              stroke="#7EC89B"
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </div>

        {/* Cute Starfish Resting Along the Reef */}
        <div className="absolute bottom-2 left-[21%] -rotate-12 opacity-85">
          <StarfishSvg color="#FF8A3D" size={28} />
        </div>
        <div className="absolute bottom-2 left-[54%] rotate-12 opacity-80">
          <StarfishSvg color="#FF7EB6" size={24} />
        </div>
        <div className="absolute bottom-3 right-[13%] -rotate-6 opacity-85">
          <StarfishSvg color="#FFD15C" size={26} />
        </div>
      </div>
    </div>
  );
};
