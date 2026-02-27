export default function Logo({ size = 'md', className = '', usePng = true }) {
  const sizes = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 36, text: 'text-xl' },
    lg: { icon: 48, text: 'text-2xl' },
  };

  const s = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {usePng ? (
        <img src="/logo.png" alt="HealthQuick Logo" width={s.icon} height={s.icon} className="object-contain" style={{ width: s.icon, height: s.icon }} />
      ) : (
        <svg width={s.icon} height={s.icon} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoCrossBlue" x1="16" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1565C0" />
              <stop offset="100%" stopColor="#2B8AE6" />
            </linearGradient>
            <linearGradient id="logoCrossGreen" x1="32" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2E9D5E" />
              <stop offset="100%" stopColor="#43B87A" />
            </linearGradient>
            <linearGradient id="logoBoltGrad" x1="26" y1="10" x2="38" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#43B87A" />
              <stop offset="45%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#2E9D5E" />
            </linearGradient>
          </defs>
          <path d="M22 10L32 10L32 22L46 22L46 32L32 32L32 54L22 54L22 32L8 32L8 22L22 22Z" fill="url(#logoCrossBlue)" />
          <path d="M32 10L32 22L46 22L46 32L32 32L32 54L32 54L32 32L46 32L46 22L32 22Z" fill="url(#logoCrossGreen)" />
          <path d="M36 6L23 33L31 33L26 58L44 28L34 28Z" fill="url(#logoBoltGrad)" opacity="0.92" />
          <rect x="49" y="22" width="11" height="3" rx="1.5" fill="#43B87A" opacity="0.7" />
          <rect x="51" y="28" width="9" height="2.5" rx="1.25" fill="#43B87A" opacity="0.5" />
          <rect x="49" y="34" width="11" height="2.5" rx="1.25" fill="#43B87A" opacity="0.38" />
          <rect x="52" y="39" width="7" height="2" rx="1" fill="#43B87A" opacity="0.25" />
          <ellipse cx="27" cy="32" rx="26" ry="14" stroke="#1565C0" strokeWidth="2.2" fill="none" opacity="0.35" transform="rotate(-15, 27, 32)" />
        </svg>
      )}
      <span className={`font-display font-bold ${s.text}`}>
        <span className="text-[#1565C0]">Health</span>
        <span className="text-[#43B87A]">Quick</span>
      </span>
    </div>
  );
}
