import React from 'react';

const STARS = [
  { top: '6%', left: '12%', size: 2, delay: '0s', duration: '4.5s' },
  { top: '14%', left: '28%', size: 1.5, delay: '1.2s', duration: '5.5s' },
  { top: '9%', left: '46%', size: 2.5, delay: '0.6s', duration: '6s' },
  { top: '18%', left: '68%', size: 1.5, delay: '2.1s', duration: '4.8s' },
  { top: '7%', left: '84%', size: 2, delay: '0.9s', duration: '5.2s' },
  { top: '26%', left: '91%', size: 1.5, delay: '1.8s', duration: '6.4s' },
  { top: '31%', left: '8%', size: 2, delay: '2.5s', duration: '5.8s' },
  { top: '38%', left: '76%', size: 2, delay: '0.4s', duration: '4.9s' },
  { top: '47%', left: '19%', size: 1.5, delay: '1.5s', duration: '6.1s' },
  { top: '52%', left: '88%', size: 2.5, delay: '2.9s', duration: '5.3s' },
  { top: '64%', left: '6%', size: 1.5, delay: '0.7s', duration: '5.7s' },
  { top: '69%', left: '62%', size: 2, delay: '1.9s', duration: '4.6s' },
  { top: '78%', left: '34%', size: 1.5, delay: '2.2s', duration: '6.3s' },
  { top: '83%', left: '81%', size: 2, delay: '0.3s', duration: '5.1s' },
  { top: '91%', left: '15%', size: 2, delay: '1.4s', duration: '5.9s' },
  { top: '89%', left: '53%', size: 1.5, delay: '2.7s', duration: '4.7s' }
];

const DUST = [
  { top: '22%', left: '22%', delay: '0s' },
  { top: '34%', left: '54%', delay: '1.8s' },
  { top: '58%', left: '38%', delay: '3.2s' },
  { top: '44%', left: '72%', delay: '2.4s' },
  { top: '74%', left: '24%', delay: '4.1s' },
  { top: '66%', left: '79%', delay: '0.9s' }
];

export const StarfieldBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle moonlight atmospheric glow */}
      <div
        className="absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(184,165,214,0.38) 0%, rgba(216,189,131,0.16) 45%, transparent 75%)'
        }}
      />

      {/* Constellation lines */}
      <svg
        className="absolute right-8 top-24 h-64 w-64 opacity-15 hidden lg:block"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path
          d="M35 45 L88 72 L134 52 L176 98 L210 74 M88 72 L106 138 L158 164"
          stroke="#D8BD83"
          strokeWidth="0.75"
          strokeDasharray="3 4"
        />
        {[
          [35, 45],
          [88, 72],
          [134, 52],
          [176, 98],
          [210, 74],
          [106, 138],
          [158, 164]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2" fill="#D8BD83" />
        ))}
      </svg>

      {/* Twinkling stars */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-twinkle absolute rounded-full bg-[#F5F0EA]"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: '0 0 6px rgba(216, 189, 131, 0.5)'
          }}
        />
      ))}

      {/* Gentle celestial dust */}
      {DUST.map((particle, idx) => (
        <span
          key={idx}
          className="animate-dust absolute h-1 w-1 rounded-full bg-[#D8BD83]/60"
          style={{
            top: particle.top,
            left: particle.left,
            animationDelay: particle.delay
          }}
        />
      ))}
    </div>
  );
};
