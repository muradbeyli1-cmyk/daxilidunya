import type { AgeGroup } from "./types";

export interface GameMeta {
  id: string;
  title: string;
  emoji: string;
  desc: string;
  minutes: number;
  minAge: number; // lower bound of age group start
  nonVerbal: boolean;
  focus: string;
  quick: boolean;
}

export const GAMES: GameMeta[] = [
  { id: "colors", title: "Rənglər Dünyası", emoji: "🎨", desc: "Rəngləri sıralayır, keçmiş-bu gün-gələcəyi rənglə ifadə edirsən.", minutes: 2, minAge: 7, nonVerbal: true, focus: "Emosional ehtiyaclar, zaman hissi", quick: true },
  { id: "inkblots", title: "Xəyal Ləkələri", emoji: "🦋", desc: "Qəribə formalarda nə gördüyünü seç.", minutes: 3, minAge: 7, nonVerbal: true, focus: "Daxili obrazlar, qorxu/maraq", quick: false },
  { id: "drawing", title: "Ev · Ağac · Yol", emoji: "✏️", desc: "Boş vərəqdə bir ev, ağac və yol çək.", minutes: 4, minAge: 7, nonVerbal: true, focus: "Özünü qavrama, enerji, zaman istiqaməti", quick: false },
  { id: "timerooms", title: "Zaman Otaqları", emoji: "🚪", desc: "Üç otağa gir: köhnə otaq, bu günkü otaq, gələcək qapısı.", minutes: 3, minAge: 7, nonVerbal: true, focus: "Keçmiş izləri, indiki ehtiyac, gələcək baxışı", quick: true },
  { id: "forest", title: "Sehrli Meşə", emoji: "🌲", desc: "Meşədə gəzərkən qarşına çıxanlara necə davranırsan?", minutes: 4, minAge: 7, nonVerbal: true, focus: "Qarşıdurma tərzi, özgüvən, bağlanma", quick: true },
  { id: "closeness", title: "Yaxınlıq Dairələri", emoji: "🎯", desc: "Həyatındakı insanları özünə nisbətən yerləşdir.", minutes: 3, minAge: 7, nonVerbal: true, focus: "Ailə və yaxın münasibət xəritəsi", quick: true },
  { id: "emotions", title: "Emosiya Kartları", emoji: "😊", desc: "Müxtəlif anlarda hansı hissi yaşadığını seç.", minutes: 2, minAge: 7, nonVerbal: true, focus: "Hiss tənzimi, uyuşma, gərginlik", quick: true },
  { id: "logic", title: "Məntiq Zənciri", emoji: "🧩", desc: "Ardıcıllıqdakı gizli qaydanı tap. Çətinlik sənə uyğunlaşır.", minutes: 4, minAge: 7, nonVerbal: true, focus: "Abstrakt məntiq, çevik düşüncə", quick: true },
  { id: "memory", title: "İşıq Yaddaşı", emoji: "💡", desc: "İşıqlanan xanaların ardıcıllığını təkrar et.", minutes: 2, minAge: 7, nonVerbal: true, focus: "İşçi yaddaş", quick: false },
  { id: "gonogo", title: "Ulduz tut, bombaya toxunma", emoji: "⭐", desc: "Ulduzlara tez toxun, bombalara yox!", minutes: 2, minAge: 7, nonVerbal: true, focus: "Diqqət və impuls nəzarəti", quick: true },
  { id: "bart", title: "Sehrli Balon", emoji: "🎈", desc: "Balonu şişir, qazan — amma partlamasın!", minutes: 3, minAge: 7, nonVerbal: true, focus: "Risk qəbulu, itkiyə reaksiya", quick: false },
  { id: "delay", title: "İndi, yoxsa sonra?", emoji: "⏳", desc: "Kiçik mükafatı indi, yoxsa böyüyünü sonra götürürsən?", minutes: 2, minAge: 7, nonVerbal: true, focus: "Səbr və planlama", quick: true },
  { id: "trust", title: "Etibar Oyunu", emoji: "🤝", desc: "Tərəf-müqabilinə nə qədər etibar edirsən? Ədalətli bölüşdürmə.", minutes: 4, minAge: 7, nonVerbal: true, focus: "Etibar, bağışlama, ədalət hissi", quick: false },
  { id: "moral", title: "Çətin Seçimlər", emoji: "⚖️", desc: "Dilemmalarda sənə ən yaxın qərarı seç.", minutes: 4, minAge: 10, nonVerbal: false, focus: "Əxlaqi düşüncə, dəyərlər", quick: false },
  { id: "quick", title: "Sürətli Seçimlər", emoji: "⚡", desc: "İki cümlədən sənə yaxın olanı seç.", minutes: 3, minAge: 10, nonVerbal: false, focus: "Şəxsiyyət əsasları", quick: false },
];

export const AGE_MIN: Record<AgeGroup, number> = { "7-9": 7, "10-12": 10, "13-17": 13, "18+": 18 };

export function gamesFor(age: AgeGroup, opts: { nonVerbal?: boolean; preset?: "quick" | "full" } = {}) {
  return GAMES.filter(
    (g) => g.minAge <= AGE_MIN[age] && (!opts.nonVerbal || g.nonVerbal) && (opts.preset !== "quick" || g.quick),
  );
}
