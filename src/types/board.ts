export type ZoneId = 'tray' | 'boekentas' | 'vergeet_niet';

export type ItemCategory = 'schoolwerk' | 'boeken' | 'kledij_weer' | 'extra';

export type PublisherId = 'vanin' | 'zwijsen' | 'plantyn' | 'algemeen';

export type AccentTheme =
  | 'blue'
  | 'amber'
  | 'emerald'
  | 'rose'
  | 'indigo'
  | 'teal'
  | 'orange'
  | 'slate';

export type IconKey =
  | 'huistaak'
  | 'veilig_en_vlot'
  | 'klikklakboekje'
  | 'toetsen'
  | 'huiswerkmap'
  | 'agenda'
  | 'wereldwijzer'
  | 'rekenroute'
  | 'ik_pen'
  | 'werkboekje_vll'
  | 'vanin_karakter'
  | 'vanin_taaltoer'
  | 'vanin_rekensprong'
  | 'vanin_hup_aap'
  | 'zwijsen_zoem'
  | 'zwijsen_studio_taal'
  | 'zwijsen_studio_spelling'
  | 'zwijsen_rekentop'
  | 'zwijsen_zowiso'
  | 'plantyn_wiskanjers'
  | 'plantyn_taalkanjers'
  | 'plantyn_spelling'
  | 'plantyn_handschrift'
  | 'plantyn_wereldkanjers'
  | 'plantyn_cassecou'
  | 'plantyn_van_a_tot_z'
  | 'regenjas'
  | 'zonnecreme'
  | 'turnzak'
  | 'zwemzak'
  | 'fluovestje'
  | 'lunchbox'
  | 'drinkbus'
  | 'brief'
  | 'knutsel'
  | 'bibboek'
  | 'laarsjes'
  | 'feest'
  | 'custom_ster';

export interface BoardItem {
  id: string;
  label: string;
  subtitle?: string;
  category: ItemCategory;
  publisher?: PublisherId;
  icon: IconKey;
  accent: AccentTheme;
  coverImage?: string;
  isBookCover?: boolean;
  isCustom?: boolean;
  isShared?: boolean;
  authorUid?: string;
  authorName?: string;
}

export interface BoardState {
  boekentasIds: string[];
  vergeetNietIds: string[];
  customItems: BoardItem[];
  vllNumber?: string;
  vergeetNietMinimized?: boolean;
  showAstronaut?: boolean;
}
