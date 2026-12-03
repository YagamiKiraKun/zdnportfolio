export function ThinArrowRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 8H13.5M13.5 8L9.5 4M13.5 8L9.5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkillIcon({ type }) {
  const commonProps = {
    width: 26,
    height: 26,
    viewBox: '0 0 28 28',
    fill: 'none',
    'aria-hidden': true,
  };

  switch (type) {
    case 'code':
      return (
        <svg {...commonProps}>
          <path d="M5 9C5 14 7 18 11 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M14 5V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M23 9L18 13L23 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'database':
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="20" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="12" width="20" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="20" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7.5" cy="7" r="1" fill="currentColor" />
          <circle cx="7.5" cy="15" r="1" fill="currentColor" />
        </svg>
      );
    case 'analytics':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="22" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 15V12M12 15V9M16 15V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 21L10.5 23.5L13 26M19 21L21.5 23.5L19 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'security':
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M2 21H26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M14 8.5L18 10.2V13C18 15.2 16.3 16.9 14 17.5C11.7 16.9 10 15.2 10 13V10.2L14 8.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M12.3 13L13.5 14.2L15.8 11.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ml':
      return (
        <svg {...commonProps}>
          <circle cx="14" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="22" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6" cy="21" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="22" cy="21" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.6 8.4L12.2 12.2M20.4 8.4L15.8 12.2M7.6 19.6L12.2 15.8M20.4 19.6L15.8 15.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'language':
      return (
        <svg {...commonProps}>
          <path d="M4 16L7.5 6L11 16M5.2 13H9.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 9H23M19 6.5V9M16 12C17 15.5 19.5 18 23 19.5M22 12C20.5 15.5 18 18 15 19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function WorkWatermark({ type }) {
  switch (type) {
    case 'globe':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="4" />
          <path
            d="M22 10C26 16 25 22 20 26C15 30 16 38 22 42C26 45 27 52 24 56"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M42 12C39 18 42 25 48 28C52 30 52 38 46 43C42 46 41 51 43 55"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'graduation':
      return (
        <svg width="68" height="60" viewBox="0 0 68 60" fill="none" aria-hidden="true">
          <path
            d="M34 8L6 21L34 34L62 21L34 8Z"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M17 27V42C17 46 24.5 51 34 51C43.5 51 51 46 51 42V27"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M60 22V40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'money':
      return (
        <svg width="66" height="52" viewBox="0 0 66 52" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="58" height="40" rx="6" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="33" cy="26" r="10" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="14" cy="26" r="2.5" fill="currentColor" />
          <circle cx="52" cy="26" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'math':
      return (
        <svg width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden="true">
          <path d="M16 8V24M8 16H24" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M38 16H54" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M10 36L22 48M22 36L10 48" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M38 38H54M38 47H54" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'code':
      return (
        <svg width="64" height="56" viewBox="0 0 64 56" fill="none" aria-hidden="true">
          <path d="M22 14L8 28L22 42" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 14L56 28L42 42" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 10L28 46" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'org':
      return (
        <svg width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden="true">
          <circle cx="32" cy="18" r="8" stroke="currentColor" strokeWidth="4" />
          <circle cx="14" cy="24" r="6" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="50" cy="24" r="6" stroke="currentColor" strokeWidth="3.5" />
          <path d="M18 48C18 40 24 35 32 35C40 35 46 40 46 48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M6 48C6 42 10 38 16 38" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M58 48C58 42 54 38 48 38" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'community':
      return (
        <svg width="62" height="58" viewBox="0 0 62 58" fill="none" aria-hidden="true">
          <path d="M12 24L44 12V44L12 32V24Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
          <path d="M18 35L23 48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M51 20C54 24 54 32 51 36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function AwardMedalWatermark({ number = '1' }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M14 4L24 20H15L5 4H14Z" fill="currentColor" />
      <path d="M42 4L32 20H41L51 4H42Z" fill="currentColor" />
      <circle cx="28" cy="34" r="16" stroke="currentColor" strokeWidth="3.5" fill="currentColor" fillOpacity="0.18" />
      <text
        x="28"
        y="40"
        textAnchor="middle"
        fontFamily="Gilroy-Bold, Plus Jakarta Sans, sans-serif"
        fontSize="18"
        fontWeight="800"
        fill="currentColor"
      >
        {number}
      </text>
    </svg>
  );
}
