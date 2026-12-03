import type { IconKey } from '../types/board';
import { BOOK_COVER_ICONS, BookCoverSvg } from './BookCoverSvg';

interface ItemIllustrationProps {
  icon: IconKey;
  className?: string;
}

export function ItemIllustration({ icon, className = 'w-11 h-11' }: ItemIllustrationProps) {
  if (BOOK_COVER_ICONS.has(icon)) {
    return <BookCoverSvg icon={icon} className={className} />;
  }

  switch (icon) {
    case 'huistaak':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="8" width="36" height="48" rx="4" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2.5" />
          <path d="M20 20H40M20 28H40M20 36H34" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20 44H28" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M41 37L52 26L56 30L45 41L40 42L41 37Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 14L20.5 16.5L25 12" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'veilig_en_vlot':
      return (
        <svg viewBox="0 0 60 76" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="3" width="52" height="70" rx="4" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {/* Checkered Zwijsen top strip */}
          <rect x="4" y="3" width="52" height="8" rx="2" fill="#E0F2FE" />
          <rect x="8" y="4.5" width="5" height="5" fill="#EF4444" />
          <rect x="16" y="4.5" width="5" height="5" fill="#FACC15" />
          <rect x="24" y="4.5" width="5" height="5" fill="#10B981" />
          <rect x="32" y="4.5" width="5" height="5" fill="#3B82F6" />
          <rect x="40" y="4.5" width="5" height="5" fill="#F97316" />
          {/* Title band */}
          <rect x="9" y="16" width="42" height="16" rx="4" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="1.5" />
          <text x="30" y="23" textAnchor="middle" fill="#0369A1" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            veilig &amp; vlot
          </text>
          <text x="30" y="30" textAnchor="middle" fill="#DC2626" fontSize="5.5" fontWeight="700" fontFamily="sans-serif">
            kern 1 - 6
          </text>
          {/* Reading illustration */}
          <rect x="9" y="36" width="42" height="24" rx="4" fill="#FEF08A" />
          <path d="M16 44H44M16 50H38M16 56H32" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
          {/* Zwijsen badge */}
          <rect x="31" y="63" width="21" height="7" rx="1.5" fill="#FFFFFF" />
          <text x="41.5" y="68.5" textAnchor="middle" fill="#DC2626" fontSize="5.5" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'klikklakboekje':
      return (
        <svg viewBox="0 0 60 76" fill="none" className={className} aria-hidden="true">
          {/* Spiral rings */}
          <path d="M15 4V11M25 4V11M35 4V11M45 4V11" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          {/* Book board */}
          <rect x="4" y="8" width="52" height="65" rx="4" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <rect x="8" y="13" width="44" height="12" rx="3" fill="#FFF7ED" />
          <text x="30" y="21.5" textAnchor="middle" fill="#9A3412" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            klikklakboekje
          </text>
          {/* Three letter flip cards */}
          <rect x="8" y="30" width="12.5" height="29" rx="2.5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.8" />
          <rect x="23.5" y="30" width="12.5" height="29" rx="2.5" fill="#FEF3C7" stroke="#7C2D12" strokeWidth="1.8" />
          <rect x="39" y="30" width="12.5" height="29" rx="2.5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.8" />
          <text x="14.2" y="49" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="800" fontFamily="sans-serif">m</text>
          <text x="29.7" y="49" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="800" fontFamily="sans-serif">aa</text>
          <text x="45.2" y="49" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="800" fontFamily="sans-serif">n</text>
          {/* Zwijsen badge */}
          <rect x="31" y="63" width="21" height="7" rx="1.5" fill="#FFFFFF" />
          <text x="41.5" y="68.5" textAnchor="middle" fill="#DC2626" fontSize="5.5" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'toetsen':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 18C10 15.8 11.8 14 14 14H26L30 19H50C52.2 19 54 20.8 54 23V50C54 52.2 52.2 54 50 54H14C11.8 54 10 52.2 10 50V18Z" fill="#FDA4AF" stroke="#881337" strokeWidth="2.5" />
          <rect x="18" y="10" width="28" height="30" rx="2" fill="#FFFFFF" stroke="#881337" strokeWidth="2" />
          <path d="M24 20H40M24 27H36" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 31L42 35L46.5 35.5L43 38.5L44 43L40 40.8L36 43L37 38.5L33.5 35.5L38 35L40 31Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'huiswerkmap':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="38" rx="5" fill="#6366F1" stroke="#312E81" strokeWidth="2.5" />
          <path d="M10 22L32 34L54 22" fill="#818CF8" stroke="#312E81" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="34" r="4" fill="#FEF08A" stroke="#312E81" strokeWidth="2" />
          <rect x="18" y="42" width="28" height="5" rx="2" fill="#E0E7FF" />
        </svg>
      );

    case 'agenda':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="10" width="38" height="44" rx="4" fill="#FBBF24" stroke="#78350F" strokeWidth="2.5" />
          <path d="M11 18H17M11 26H17M11 34H17M11 42H17" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="22" y="18" width="23" height="12" rx="2" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
          <path d="M26 24H41" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 54V43L44 46L48 43V54" fill="#EF4444" stroke="#78350F" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'wereldwijzer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
          <circle cx="32" cy="30" r="12" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M24 27C27 25 30 28 32 27C35 26 38 29 37 33C36 37 31 39 28 36C25 34 23 30 24 27Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.5" />
          <circle cx="44" cy="44" r="7" fill="#FEF08A" stroke="#1E3A8A" strokeWidth="2" />
          <text x="44" y="47.5" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="700" fontFamily="sans-serif">1</text>
        </svg>
      );

    case 'rekenroute':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="4" fill="#F97316" stroke="#7C2D12" strokeWidth="2.5" />
          <rect x="18" y="16" width="28" height="22" rx="3" fill="#FFF7ED" stroke="#7C2D12" strokeWidth="2" />
          <path d="M25 23V31M21 27H29" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M35 27H43" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 45H42" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="45" r="2.5" fill="#FFFFFF" />
          <circle cx="38" cy="45" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'ik_pen':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="12" width="36" height="42" rx="4" fill="#E0E7FF" stroke="#312E81" strokeWidth="2.5" />
          <path d="M18 26C21 21 25 21 28 26C31 31 35 31 38 26" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 36H38M18 43H32" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
          <path d="M38 40L52 14L57 17L43 43L37 46L38 40Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M37 46L41 43" stroke="#1E3A8A" strokeWidth="2" />
        </svg>
      );

    case 'werkboekje_vll':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="4" fill="#10B981" stroke="#064E3B" strokeWidth="2.5" />
          <path d="M19 20C19 18 21 17 24 17H32V37H24C21 37 19 38 19 39V20Z" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2" />
          <path d="M45 20C45 18 43 17 40 17H32V37H40C43 37 45 38 45 39V20Z" fill="#ECFDF5" stroke="#064E3B" strokeWidth="2" />
          <path d="M23 24H29M23 29H29M35 24H41M35 29H41" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          <rect x="20" y="42" width="24" height="6" rx="2" fill="#FEF08A" />
        </svg>
      );

    case 'regenjas':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M24 14C24 10 27.5 8 32 8C36.5 8 40 10 40 14L43 19L53 27L47 35L42 31V53H22V31L17 35L11 27L21 19L24 14Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 20V53" stroke="#854D0E" strokeWidth="2" />
          <circle cx="28" cy="29" r="1.5" fill="#854D0E" />
          <circle cx="28" cy="37" r="1.5" fill="#854D0E" />
          <circle cx="28" cy="45" r="1.5" fill="#854D0E" />
          <path d="M12 14L10 18M52 12L50 16" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'zonnecreme':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="26" y="10" width="12" height="7" rx="2" fill="#FB923C" stroke="#7C2D12" strokeWidth="2" />
          <path d="M20 22C20 19 22 17 25 17H39C42 17 44 19 44 22V49C44 52 41.5 54 38.5 54H25.5C22.5 54 20 52 20 49V22Z" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="2.5" />
          <circle cx="32" cy="35" r="6" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
          <path d="M32 25V27M32 43V45M22 35H24M40 35H42M25 28L26.5 29.5M37.5 40.5L39 42M39 28L37.5 29.5M26.5 40.5L25 42" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'turnzak':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 12L17 22M42 12L47 22" stroke="#9F1239" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="16" y="18" width="32" height="36" rx="6" fill="#F43F5E" stroke="#881337" strokeWidth="2.5" />
          <path d="M16 24H48" stroke="#FFE4E6" strokeWidth="2.5" />
          <path d="M24 41C26 37 31 35 35 38L41 42H23L24 41Z" fill="#FFFFFF" stroke="#881337" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'zwemzak':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 12L17 22M42 12L47 22" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="16" y="18" width="32" height="36" rx="6" fill="#14B8A6" stroke="#134E4A" strokeWidth="2.5" />
          <circle cx="27" cy="33" r="4.5" fill="#CCFBF1" stroke="#134E4A" strokeWidth="2" />
          <circle cx="37" cy="33" r="4.5" fill="#CCFBF1" stroke="#134E4A" strokeWidth="2" />
          <path d="M31.5 33H32.5" stroke="#134E4A" strokeWidth="2" />
          <path d="M21 45C24 43 27 43 30 45C33 47 36 47 43 45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'fluovestje':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Sleeveless safety vest body */}
          <path
            d="M21 10H26C27 14 29.2 16.5 32 16.5C34.8 16.5 37 14 38 10H43L48 16L45 27V53H19V27L16 16L21 10Z"
            fill="#D9F99D"
            stroke="#4D7C0F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner neon highlight */}
          <path
            d="M22.5 12H25C26.4 16 29 18.5 32 18.5C35 18.5 37.6 16 39 12H41.5L45.5 17L43 26.5V51H21V26.5L18.5 17L22.5 12Z"
            fill="#BEF264"
          />
          {/* Center zipper / seam */}
          <path d="M32 18.5V52" stroke="#4D7C0F" strokeWidth="2" />
          {/* Reflective silver horizontal bands */}
          <rect x="20" y="31" width="24" height="5" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          <rect x="20" y="41" width="24" height="5" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          {/* Shoulder reflective stripes */}
          <path d="M22.5 12V28M41.5 12V28" stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'lunchbox':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="20" width="40" height="30" rx="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2.5" />
          <path d="M12 31H52" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="32" cy="40" r="6" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
          <path d="M32 34C32 31 35 30 36 32" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'drinkbus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="25" y="10" width="14" height="7" rx="2" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="21" y="17" width="22" height="37" rx="6" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2.5" />
          <path d="M26 32C29 29 35 29 38 32" stroke="#EFF6FF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'brief':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="16" width="44" height="32" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <path d="M11 18L32 35L53 18" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'bibboek':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="4" fill="#818CF8" stroke="#312E81" strokeWidth="2.5" />
          <rect x="21" y="18" width="22" height="12" rx="2" fill="#FFFFFF" stroke="#312E81" strokeWidth="2" />
          <path d="M21 40H43" stroke="#E0E7FF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'laarsjes':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M18 14H31V39H45C48 39 50 41 50 44V49H18V14Z" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 45H50" stroke="#7C2D12" strokeWidth="2.5" />
        </svg>
      );

    case 'knutsel':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="19" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="24" cy="26" r="4" fill="#EF4444" />
          <circle cx="37" cy="24" r="4" fill="#3B82F6" />
          <circle cx="40" cy="37" r="4" fill="#10B981" />
          <circle cx="25" cy="39" r="3.5" fill="#F97316" />
        </svg>
      );

    case 'feest':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M18 32H46V50H18V32Z" fill="#FBBF24" stroke="#78350F" strokeWidth="2.5" />
          <path d="M15 25H49V32H15V25Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
          <path d="M32 25V50" stroke="#EF4444" strokeWidth="4" />
          <circle cx="27" cy="20" r="4" fill="#EF4444" />
          <circle cx="37" cy="20" r="4" fill="#EF4444" />
        </svg>
      );

    case 'custom_ster':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10L38.2 22.8L52.3 24.8L42.1 34.7L44.5 48.8L32 42.1L19.5 48.8L21.9 34.7L11.7 24.8L25.8 22.8L32 10Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function SchoolbagArt({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Handle */}
      <path d="M30 20V14C30 10.7 32.7 8 36 8H44C47.3 8 50 10.7 50 14V20" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" />
      {/* Bag body */}
      <rect x="12" y="20" width="56" height="48" rx="10" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3.5" />
      {/* Flap */}
      <path d="M12 28C12 23.6 15.6 20 20 20H60C64.4 20 68 23.6 68 28V39C68 42.3 65.3 45 62 45H18C14.7 45 12 42.3 12 39V28Z" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3.5" />
      {/* Leather straps & buckles */}
      <rect x="23" y="34" width="7" height="17" rx="2.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
      <rect x="50" y="34" width="7" height="17" rx="2.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
      {/* Name tag */}
      <rect x="33" y="27" width="14" height="8" rx="2" fill="#FEF3C7" stroke="#1E3A8A" strokeWidth="2" />
      {/* Front pocket line */}
      <rect x="20" y="53" width="40" height="9" rx="3" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
    </svg>
  );
}

export function RememberArt({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Sticky note / pinboard */}
      <rect x="14" y="16" width="52" height="52" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.5" />
      <path d="M52 68L66 54H56C53.8 54 52 55.8 52 58V68Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Pushpin */}
      <circle cx="40" cy="18" r="6" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
      <circle cx="38.5" cy="16.5" r="1.5" fill="#FCA5A5" />
      {/* Exclamation / Bell cue */}
      <path d="M40 31V45" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="40" cy="53" r="3" fill="#B45309" />
    </svg>
  );
}

interface OpenSchoolbagBackdropProps {
  isOpen: boolean;
  isHovered: boolean;
}

export function OpenSchoolbagBackdrop({ isOpen, isHovered }: OpenSchoolbagBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] select-none"
    >
      {/* Top opened schoolbag flap that lifts up when items are inside or hovered */}
      <div
        className="absolute inset-x-3 top-1 transition-transform duration-300 ease-out origin-top"
        style={{
          transform: isHovered
            ? 'translateY(-6px) scaleY(0.86)'
            : isOpen
              ? 'translateY(-3px) scaleY(0.92)'
              : 'translateY(4px) scaleY(1)',
        }}
      >
        <svg viewBox="0 0 420 120" fill="none" className="w-full h-auto opacity-85">
          {/* Handle */}
          <path
            d="M172 22V14C172 8.5 176.5 4 182 4H238C243.5 4 248 8.5 248 14V22"
            stroke="#1E3A8A"
            strokeOpacity="0.22"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Opened flap turned upward */}
          <path
            d="M34 92C34 46 66 20 112 20H308C354 20 386 46 386 92L374 108C370 113 363 116 355 116H65C57 116 50 113 46 108L34 92Z"
            fill="#DBEAFE"
            fillOpacity="0.65"
            stroke="#93C5FD"
            strokeWidth="2.5"
          />
          {/* Inner flap stitching */}
          <path
            d="M52 92C52 56 78 34 116 34H304C342 34 368 56 368 92"
            stroke="#60A5FA"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Open straps pointing up */}
          <rect x="116" y="76" width="18" height="32" rx="4" fill="#FDE68A" fillOpacity="0.7" stroke="#D97706" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="286" y="76" width="18" height="32" rx="4" fill="#FDE68A" fillOpacity="0.7" stroke="#D97706" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      </div>

      {/* Main open schoolbag interior cavity & front pocket rim */}
      <div className="absolute inset-x-3 top-20 bottom-2 flex flex-col justify-between">
        {/* Darkened bag interior rim */}
        <div className="h-full rounded-b-3xl rounded-t-xl border-2 border-blue-200/80 bg-gradient-to-b from-blue-100/45 via-blue-50/35 to-blue-100/65 shadow-inner" />
        {/* Front exterior pocket lip at bottom so items appear tucked into the bag */}
        <div className="pointer-events-none absolute inset-x-4 bottom-0 h-8 rounded-b-2xl border-t-2 border-blue-300/60 bg-blue-200/35 backdrop-blur-[1px]" />
      </div>
    </div>
  );
}
