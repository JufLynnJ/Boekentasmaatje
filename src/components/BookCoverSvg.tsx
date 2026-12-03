import type { IconKey } from '../types/board';

export const BOOK_COVER_ICONS = new Set<IconKey>([
  'veilig_en_vlot',
  'klikklakboekje',
  'vanin_karakter',
  'vanin_taaltoer',
  'vanin_rekensprong',
  'vanin_hup_aap',
  'zwijsen_zoem',
  'zwijsen_studio_taal',
  'zwijsen_studio_spelling',
  'zwijsen_rekentop',
  'zwijsen_zowiso',
  'plantyn_wiskanjers',
  'plantyn_taalkanjers',
  'plantyn_spelling',
  'plantyn_handschrift',
  'plantyn_wereldkanjers',
  'plantyn_cassecou',
  'plantyn_van_a_tot_z',
]);

export function BookCoverSvg({ icon, className = 'w-full h-full' }: { icon: IconKey; className?: string }) {
  switch (icon) {
    /* -------------------- ZWIJSEN -------------------- */
    case 'veilig_en_vlot':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#0284C7" />
          <rect width="60" height="10" fill="#E0F2FE" />
          <rect x="6" y="2.5" width="5" height="5" fill="#EF4444" />
          <rect x="14" y="2.5" width="5" height="5" fill="#FACC15" />
          <rect x="22" y="2.5" width="5" height="5" fill="#10B981" />
          <rect x="30" y="2.5" width="5" height="5" fill="#3B82F6" />
          <rect x="38" y="2.5" width="5" height="5" fill="#F97316" />
          <rect x="6" y="15" width="48" height="18" rx="4" fill="#FFFFFF" />
          <text x="30" y="23" textAnchor="middle" fill="#0369A1" fontSize="7" fontWeight="800" fontFamily="sans-serif">
            veilig &amp; vlot
          </text>
          <text x="30" y="30" textAnchor="middle" fill="#DC2626" fontSize="5.5" fontWeight="700" fontFamily="sans-serif">
            lezen
          </text>
          <rect x="6" y="37" width="48" height="27" rx="4" fill="#FEF08A" />
          <path d="M13 46H47M13 52H40M13 58H33" stroke="#0369A1" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'klikklakboekje':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#EA580C" />
          <rect x="4" y="0" width="52" height="5" fill="#334155" />
          <path d="M12 2V8M24 2V8M36 2V8M48 2V8" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="6" y="12" width="48" height="12" rx="3" fill="#FFF7ED" />
          <text x="30" y="20" textAnchor="middle" fill="#9A3412" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            klikklakboekje
          </text>
          <rect x="6" y="29" width="14" height="33" rx="2.5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.5" />
          <rect x="23" y="29" width="14" height="33" rx="2.5" fill="#FEF3C7" stroke="#7C2D12" strokeWidth="1.5" />
          <rect x="40" y="29" width="14" height="33" rx="2.5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.5" />
          <text x="13" y="50" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="800" fontFamily="sans-serif">m</text>
          <text x="30" y="50" textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">aa</text>
          <text x="47" y="50" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="800" fontFamily="sans-serif">n</text>
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'zwijsen_zoem':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#0EA5E9" />
          <circle cx="30" cy="44" r="21" fill="#E0F2FE" />
          <rect x="6" y="10" width="48" height="14" rx="4" fill="#FFFFFF" />
          <text x="30" y="18.5" textAnchor="middle" fill="#0369A1" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            veilig leren lezen
          </text>
          {/* Zoem bee */}
          <ellipse cx="30" cy="45" rx="11" ry="8" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <path d="M26 37.5V52.5M32 37.5V52.5" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="27" cy="34" rx="4.5" ry="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
          <ellipse cx="34" cy="34" rx="4.5" ry="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
          <text x="30" y="61" textAnchor="middle" fill="#0C4A6E" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            ZOEM-versie
          </text>
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'zwijsen_studio_taal':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#4338CA" />
          <path d="M0 48L60 36V80H0V48Z" fill="#6366F1" />
          <rect x="6" y="10" width="48" height="18" rx="4" fill="#FEF08A" />
          <text x="30" y="18" textAnchor="middle" fill="#312E81" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            STUDIO
          </text>
          <text x="30" y="25.5" textAnchor="middle" fill="#4338CA" fontSize="8" fontWeight="900" fontFamily="sans-serif">
            TAAL
          </text>
          <circle cx="30" cy="48" r="12" fill="#FFFFFF" />
          <path d="M22 48H38M25 43L35 53M35 43L25 53" stroke="#EC4899" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'zwijsen_studio_spelling':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#0F766E" />
          <path d="M0 44L60 54V80H0V44Z" fill="#14B8A6" />
          <rect x="6" y="10" width="48" height="18" rx="4" fill="#FFFFFF" />
          <text x="30" y="18" textAnchor="middle" fill="#0F766E" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
            STUDIO
          </text>
          <text x="30" y="25.5" textAnchor="middle" fill="#DC2626" fontSize="7" fontWeight="900" fontFamily="sans-serif">
            SPELLING
          </text>
          <rect x="13" y="36" width="15" height="16" rx="2.5" fill="#FEF08A" />
          <rect x="32" y="39" width="15" height="16" rx="2.5" fill="#FFFFFF" />
          <text x="20.5" y="48" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">d</text>
          <text x="39.5" y="51" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">t</text>
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'zwijsen_rekentop':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#F97316" />
          <circle cx="30" cy="48" r="18" fill="#FFF7ED" />
          <rect x="6" y="10" width="48" height="15" rx="4" fill="#FFFFFF" />
          <text x="30" y="20" textAnchor="middle" fill="#C2410C" fontSize="8" fontWeight="900" fontFamily="sans-serif">
            Rekentop
          </text>
          <rect x="18" y="38" width="10" height="10" rx="2" fill="#3B82F6" />
          <rect x="31" y="38" width="10" height="10" rx="2" fill="#10B981" />
          <rect x="24" y="50" width="10" height="10" rx="2" fill="#FACC15" />
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    case 'zwijsen_zowiso':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#1E3A8A" />
          <path d="M0 34H60V64H0V34Z" fill="#84CC16" />
          <rect x="6" y="10" width="48" height="16" rx="4" fill="#FFFFFF" />
          <text x="30" y="21" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">
            zoWISo
          </text>
          <text x="30" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900" fontFamily="sans-serif">
            + − ×
          </text>
          <text x="30" y="59" textAnchor="middle" fill="#1E3A8A" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
            wiskunde
          </text>
          <rect x="30" y="68" width="24" height="8" rx="2" fill="#FFFFFF" />
          <text x="42" y="74" textAnchor="middle" fill="#DC2626" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            zwijsen
          </text>
        </svg>
      );

    /* -------------------- VAN IN -------------------- */
    case 'vanin_karakter':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#2563EB" />
          <path d="M0 32C15 24 45 40 60 30V66H0V32Z" fill="#EFF6FF" />
          <text x="30" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            Karakter
          </text>
          <path
            d="M10 47C15 39 21 39 26 47C31 55 37 55 42 47C45 42 49 42 52 46"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M12 57H48" stroke="#93C5FD" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="0" y="67" width="60" height="13" fill="#FFFFFF" />
          <text x="30" y="75.5" textAnchor="middle" fill="#DB2777" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            van in
          </text>
        </svg>
      );

    case 'vanin_taaltoer':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#0D9488" />
          <circle cx="44" cy="24" r="18" fill="#14B8A6" />
          <rect x="6" y="12" width="48" height="16" rx="4" fill="#FFFFFF" />
          <text x="30" y="23" textAnchor="middle" fill="#0F766E" fontSize="8.5" fontWeight="900" fontFamily="sans-serif">
            Taaltoer
          </text>
          <rect x="10" y="36" width="26" height="16" rx="6" fill="#FEF08A" />
          <rect x="24" y="45" width="26" height="15" rx="6" fill="#F472B6" />
          <text x="23" y="47" textAnchor="middle" fill="#0F766E" fontSize="7" fontWeight="800" fontFamily="sans-serif">ABC</text>
          <rect x="0" y="67" width="60" height="13" fill="#FFFFFF" />
          <text x="30" y="75.5" textAnchor="middle" fill="#DB2777" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            van in
          </text>
        </svg>
      );

    case 'vanin_rekensprong':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#059669" />
          <path d="M8 52C18 32 42 32 52 52" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="4 4" />
          <rect x="6" y="10" width="48" height="18" rx="4" fill="#FFFFFF" />
          <text x="30" y="18.5" textAnchor="middle" fill="#065F46" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
            Rekensprong
          </text>
          <text x="30" y="25.5" textAnchor="middle" fill="#059669" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLUS
          </text>
          <circle cx="30" cy="48" r="9" fill="#FACC15" />
          <text x="30" y="51.5" textAnchor="middle" fill="#065F46" fontSize="8" fontWeight="900" fontFamily="sans-serif">1·2</text>
          <rect x="0" y="67" width="60" height="13" fill="#FFFFFF" />
          <text x="30" y="75.5" textAnchor="middle" fill="#DB2777" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            van in
          </text>
        </svg>
      );

    case 'vanin_hup_aap':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#F59E0B" />
          <rect x="6" y="10" width="48" height="18" rx="4" fill="#FFFFFF" />
          <text x="30" y="18" textAnchor="middle" fill="#B45309" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            Ik lees met
          </text>
          <text x="30" y="25.5" textAnchor="middle" fill="#DC2626" fontSize="6.8" fontWeight="900" fontFamily="sans-serif">
            Hup en Aap
          </text>
          <circle cx="30" cy="48" r="12" fill="#92400E" />
          <circle cx="26" cy="46" r="2" fill="#FEF3C7" />
          <circle cx="34" cy="46" r="2" fill="#FEF3C7" />
          <ellipse cx="30" cy="51" rx="7" ry="5" fill="#FDE68A" />
          <rect x="0" y="67" width="60" height="13" fill="#FFFFFF" />
          <text x="30" y="75.5" textAnchor="middle" fill="#DB2777" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            van in
          </text>
        </svg>
      );

    /* -------------------- PLANTYN -------------------- */
    case 'plantyn_wiskanjers':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#1D4ED8" />
          <path d="M0 32L60 22V66H0V32Z" fill="#DBEAFE" />
          <rect x="5" y="9" width="50" height="15" rx="4" fill="#FACC15" />
          <text x="30" y="19" textAnchor="middle" fill="#1E3A8A" fontSize="7" fontWeight="900" fontFamily="sans-serif">
            De WisKanjers
          </text>
          <polygon points="30,31 34,40 44,41 37,48 38,58 30,53 22,58 23,48 16,41 26,40" fill="#F59E0B" />
          <text x="30" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
            1+2
          </text>
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_taalkanjers':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#BE185D" />
          <path d="M0 30L60 40V66H0V30Z" fill="#FCE7F3" />
          <rect x="5" y="9" width="50" height="15" rx="4" fill="#FFFFFF" />
          <text x="30" y="19" textAnchor="middle" fill="#9D174D" fontSize="6.8" fontWeight="900" fontFamily="sans-serif">
            De TaalKanjers
          </text>
          <rect x="13" y="36" width="34" height="20" rx="8" fill="#EC4899" />
          <text x="30" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="sans-serif">
            TAAL
          </text>
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_spelling':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#DC2626" />
          <rect x="5" y="9" width="50" height="17" rx="4" fill="#FFFFFF" />
          <text x="30" y="17" textAnchor="middle" fill="#991B1B" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            TaalKanjers
          </text>
          <text x="30" y="24" textAnchor="middle" fill="#DC2626" fontSize="7" fontWeight="900" fontFamily="sans-serif">
            SPELLING
          </text>
          <rect x="10" y="34" width="18" height="20" rx="3" fill="#FEF08A" />
          <rect x="32" y="37" width="18" height="20" rx="3" fill="#FFFFFF" />
          <text x="19" y="48" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900" fontFamily="sans-serif">A</text>
          <text x="41" y="51" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="900" fontFamily="sans-serif">Z</text>
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_handschrift':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#0D9488" />
          <rect x="5" y="9" width="50" height="17" rx="4" fill="#FFFFFF" />
          <text x="30" y="17" textAnchor="middle" fill="#115E59" fontSize="5.8" fontWeight="800" fontFamily="sans-serif">
            TaalKanjers
          </text>
          <text x="30" y="24" textAnchor="middle" fill="#0F766E" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
            HANDSCHRIFT
          </text>
          <rect x="8" y="33" width="44" height="26" rx="4" fill="#CCFBF1" />
          <path d="M13 48C17 40 22 40 26 48C30 56 35 56 39 48C42 42 45 43 47 47" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_wereldkanjers':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#15803D" />
          <rect x="5" y="9" width="50" height="15" rx="4" fill="#FEF08A" />
          <text x="30" y="19" textAnchor="middle" fill="#14532D" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">
            WereldKanjers
          </text>
          <circle cx="30" cy="46" r="14" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M22 42C25 39 30 42 33 40C36 39 39 44 37 49C35 53 28 54 25 50C22 47 21 44 22 42Z" fill="#4ADE80" />
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_cassecou':
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#1E40AF" />
          <rect x="0" y="0" width="20" height="67" fill="#1D4ED8" />
          <rect x="20" y="0" width="20" height="67" fill="#F8FAFC" />
          <rect x="40" y="0" width="20" height="67" fill="#EF4444" />
          <rect x="6" y="12" width="48" height="16" rx="4" fill="#0F172A" />
          <text x="30" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
            Casse-cou
          </text>
          <rect x="11" y="38" width="38" height="15" rx="7" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.5" />
          <text x="30" y="48" textAnchor="middle" fill="#0F172A" fontSize="6.8" fontWeight="800" fontFamily="sans-serif">
            Bonjour !
          </text>
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );

    case 'plantyn_van_a_tot_z':
    default:
      return (
        <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
          <rect width="60" height="80" fill="#D97706" />
          <rect x="6" y="10" width="48" height="16" rx="4" fill="#FFFFFF" />
          <text x="30" y="20.5" textAnchor="middle" fill="#92400E" fontSize="7.5" fontWeight="900" fontFamily="sans-serif">
            Van A tot Z
          </text>
          <rect x="8" y="32" width="44" height="28" rx="4" fill="#FEF3C7" />
          <path d="M12 42H48M12 51H48" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="30" y="49" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="800" fontFamily="serif" fontStyle="italic">
            Aa Bb Zz
          </text>
          <rect x="0" y="67" width="60" height="13" fill="#0F172A" />
          <text x="30" y="75.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="800" fontFamily="sans-serif">
            PLANTYN
          </text>
        </svg>
      );
  }
}
