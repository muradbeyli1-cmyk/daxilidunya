import { PAST, TRAITS, type PastTheme, type Trait } from "./signals";
import { FUTURE_TEXT, MATRIX_TEXT, PAST_TEXT, TRAIT_TEXT } from "./content";
import { computeMatrix, type MatrixNumbers } from "./matrix";

export interface ReportInput {
  id?: string;
  name: string;
  birthDate: string;
  ageGroup: string;
  mode: string;
  nonVerbal: boolean;
  clientCode?: string | null;
  signals: Record<string, number>;
  counts: Record<string, number>;
  results: { id: string; notes: string[]; raw?: Record<string, unknown> }[];
  observations: { game: string; tags: string[]; text: string; at: string }[];
  sessionNote?: string | null;
  aiText?: string | null;
  aiSource?: string | null;
  createdAt: string;
}

export interface Profile {
  t: Record<Trait, number>;
  measured: Record<Trait, boolean>;
  past: Record<PastTheme, number>;
  future: Record<string, number>;
  matrix: MatrixNumbers;
}

export const lvIdx = (v: number): 0 | 1 | 2 => (v < 38 ? 0 : v > 62 ? 2 : 1);
export const POSITIVE: Trait[] = ["openness", "conscientiousness", "extraversion", "agreeableness", "logic", "memory", "attention", "selfcontrol", "patience", "trust", "closeness", "moral", "resilience", "optimism", "creativity"];

export function buildProfile(inp: ReportInput): Profile {
  const s = inp.signals;
  const t = {} as Record<Trait, number>;
  const measured = {} as Record<Trait, boolean>;
  for (const k of TRAITS) { t[k] = s[`t_${k}`] ?? 50; measured[k] = (inp.counts[`t_${k}`] ?? 0) > 0; }
  const past = {} as Record<PastTheme, number>;
  for (const k of PAST) past[k] = s[`p_${k}`] ?? 20;
  const f = (k: string, d: number) => s[`f_${k}`] ?? d;
  const inv = (k: Trait) => 100 - t[k];
  const future: Record<string, number> = {
    burnout: 0.3 * t.stress + 0.25 * past.pressure + 0.2 * t.conscientiousness + 0.25 * inv("resilience"),
    relation: 0.3 * inv("closeness") + 0.25 * inv("trust") + 0.2 * past.neglect + 0.15 * past.conflict + 0.1 * past.rejection,
    indecision: 0.4 * Math.max(f("indecision", 40), f("fear", 0) * 0.8) + 0.2 * inv("logic") + 0.2 * t.sensitivity + 0.2 * inv("optimism"),
    impulsive: 0.35 * t.risk + 0.3 * inv("selfcontrol") + 0.2 * inv("patience") + 0.15 * inv("conscientiousness"),
    isolation: 0.35 * f("isolation", 35) + 0.25 * inv("extraversion") + 0.2 * inv("closeness") + 0.2 * past.neglect,
    change: 0.3 * past.change + 0.25 * inv("resilience") + 0.2 * inv("openness") + 0.25 * t.stress,
    selfworth: 0.3 * t.sensitivity + 0.25 * past.rejection + 0.2 * past.pressure + 0.25 * inv("optimism"),
    conflict: 0.3 * inv("agreeableness") + 0.3 * past.conflict + 0.2 * inv("selfcontrol") + 0.2 * t.stress,
  };
  for (const k of Object.keys(future)) future[k] = Math.round(future[k]);
  return { t, measured, past, future, matrix: computeMatrix(inp.birthDate) };
}

export function rankPast(p: Profile) {
  return [...PAST].map((k) => ({ k, v: p.past[k] })).sort((a, b) => b.v - a.v);
}
export function rankFuture(p: Profile) {
  return Object.entries(p.future).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v);
}
export function strengths(p: Profile) {
  return POSITIVE.filter((k) => p.measured[k]).map((k) => ({ k, v: p.t[k] })).sort((a, b) => b.v - a.v);
}
export const futureLabel = (v: number) => (v >= 58 ? "yüksək meyl" : v >= 46 ? "orta meyl" : "aşağı meyl");

export function combos(p: Profile): string[] {
  const t = p.t;
  const m = p.measured;
  const out: string[] = [];
  const add = (c: boolean, x: string) => { if (c) out.push(x); };
  add(m.extraversion && m.sensitivity && t.extraversion > 60 && t.sensitivity > 60, "Həm ünsiyyətcil, həm həssas olmaq: insanlar arasında canlanırsan, amma tənqid və sosial gərginlik səni dərindən təsirləndirir. Sosial enerjini bərpa fasilələri ilə tarazlamaq vacibdir.");
  add(m.extraversion && m.openness && t.extraversion < 40 && t.openness > 60, "Sakit, amma zəngin daxili dünya: kənardan sakit görünürsən, içində isə çoxlu ideya, obraz və suallar dolaşır. Bu dünyanı yazı, rəsm və ya musiqi ilə xaricə çıxarmaq sənə xüsusilə yaxşı gələr.");
  add(m.conscientiousness && m.sensitivity && t.conscientiousness > 60 && t.sensitivity > 58, "Məsuliyyətli və həssas olmaq birlikdə güclü 'daxili tənqidçi' yarada bilər: səhv etdikdə özünə başqalarından daha sərt yanaşa bilərsən. Bu səsə şəfqətlə cavab verməyi öyrənmək böyük rahatlıq gətirir.");
  add(m.agreeableness && m.trust && t.agreeableness > 60 && t.trust < 42, "Başqalarına qayğı göstərirsən, amma özünü tam açmaqda ehtiyatlısan. Bu, 'verən, amma almayan' mövqeyə çevrilə bilər; qarşılıqlılıq məşqi önəmlidir.");
  add(m.risk && m.selfcontrol && t.risk > 60 && t.selfcontrol < 42, "Cəsarət və impulsun birləşməsi tez qərar verməyə, bəzən də sonradan peşmanlığa səbəb ola bilər. 'Əvvəl dayan, sonra seç' vərdişi sənin ən qiymətli alətindir.");
  add(m.logic && m.sensitivity && t.logic > 60 && t.sensitivity > 60, "Həm analitik, həm həssas: hadisələri həm məntiqlə, həm hisslə qiymətləndirirsən; bu, dərin anlayış verir, amma bəzən daxili 'nə düşünürəm, nə hiss edirəm' mübahisəsinə çevrilir.");
  add(m.optimism && t.optimism < 40 && t.stress > 60, "Gələcək narahatlığı və yüksək gərginlik bir-birini gücləndirir. Əvvəlcə bu günkü yükü azaltmaq, sonra gələcəyi planlaşdırmaq daha effektivdir.");
  add(m.creativity && m.conscientiousness && t.creativity > 60 && t.conscientiousness < 42, "Çoxlu ideya, az tamamlama riski: yaradıcı enerjin yüksəkdir, amma nizam və davamlılıq çatışa bilər. Hər ideya üçün 'ilk kiçik addım' qaydası kömək edər.");
  add(m.closeness && m.agreeableness && t.closeness < 40 && t.agreeableness > 60, "İnsanlara qayğı göstərirsən, amma emosional məsafə saxlayırsan: xidmət edən, amma tam yaxınlaşmayan mövqe. Yaxınlığı 'təhlükəsiz kiçik addımlarla' dərinləşdirmək mümkündür.");
  add(m.resilience && t.resilience > 62 && t.stress > 62, "Güclü görünürsən, amma içində yorğunluq yığılıb. Güclü insanlar çox vaxt 'yaxşıyam' deyir; sənin üçün də dincəlmək icazəsi vermək vaxtıdır.");
  add(m.patience && m.risk && t.patience > 62 && t.risk < 40, "Səbirli və ehtiyatlı: uzunmüddətli planlarda çox etibarlısan, amma həddindən artıq ehtiyat 'ideal vaxt' gözləməyə və fürsətləri qaçırmağa səbəb ola bilər.");
  if (out.length === 0) out.push("Xüsusiyyətlərin kəskin zidd cütlük yaratmır — profilin ümumilikdə balanslıdır. Bu, müxtəlif vəziyyətlərə uyğunlaşma baxımından üstünlükdür.");
  return out;
}

const keyLabel = (k: string): string => {
  if (k.startsWith("t_")) return TRAIT_TEXT[k.slice(2) as Trait]?.name.toLowerCase() ?? k;
  if (k.startsWith("p_")) return PAST_TEXT[k.slice(2) as PastTheme]?.name.toLowerCase() ?? k;
  return k;
};

/** Offline analysis engine: synthesises cross-game recurring patterns. */
export function localNarrative(inp: ReportInput, p: Profile): string {
  const st = strengths(p);
  const topP = rankPast(p)[0];
  const topF = rankFuture(p)[0];
  const rec = Object.entries(inp.signals)
    .filter(([k]) => (inp.counts[k] ?? 0) >= 2 && (k.startsWith("t_") || k.startsWith("p_")))
    .map(([k, v]) => ({ k, v, d: Math.abs(v - 50) }))
    .sort((a, b) => b.d - a.d)
    .slice(0, 4);
  const paras: string[] = [];
  paras.push("## Birləşmiş nümunə təhlili");
  paras.push(`Bütün oyunlardakı seçimlər, reaksiya sürəti və davranış nümunələri bir yerdə nəzərdən keçirildikdə ən qabarıq güclü tərəflərin: ${st.slice(0, 3).map((s) => TRAIT_TEXT[s.k].name.toLowerCase()).join(", ")} kimi görünür. Bu üç xüsusiyyət bir-birini tamamlayır və gündəlik qərarlarında "defolt rejim"ini formalaşdırır.`);
  if (rec.length) {
    paras.push("## Fərqli oyunlarda təkrarlanan mövzular");
    paras.push(`Ən etibarlı nəticələr eyni mövzunun bir neçə müxtəlif oyunda (rəng, şəkil, davranış, seçim) təkrarlandığı yerlərdir. Sənin halda belə mövzular: ${rec.map((r) => `${keyLabel(r.k)} (${r.v >= 50 ? "yüksək" : "aşağı"} istiqamətdə)`).join("; ")}. Təkrarlanma bu istiqamətlərin təsadüfi deyil, sabit meyl olduğunu göstərir.`);
  }
  paras.push("## Keçmiş — bu gün — gələcək bağlantısı");
  if (p.past[topP.k] >= 45) {
    paras.push(`Ən güclü keçmiş izi "${PAST_TEXT[topP.k].name.toLowerCase()}" mövzusundadır. Bu iz bu gün ${p.t.stress > 58 ? "gərginlik" : "həssaslıq və ya ehtiyatlılıq"} şəklində özünü göstərə bilər. Gələcəkdə ən diqqət tələb edən istiqamət "${FUTURE_TEXT[topF.k].name.toLowerCase()}" olaraq görünür. Yəni keçmişdən gələn nümunə, əgər şüurlu işlənməsə, gələcəkdə bu mövzuda yenidən qarşına çıxa bilər.`);
  } else {
    paras.push(`Keçmiş izləri göstəriciləri aşağı-orta səviyyədədir; bu, güclü yüklənmə olmadığını göstərir. Gələcək üçün ən diqqətli olmalı istiqamət "${FUTURE_TEXT[topF.k].name.toLowerCase()}" mövzusudur, çünki bu, indiki xarakter xüsusiyyətlərinin birləşməsindən yaranır.`);
  }
  paras.push("## İstiqamət tövsiyələri");
  const weak = POSITIVE.filter((k) => p.measured[k]).map((k) => ({ k, v: p.t[k] })).sort((a, b) => a.v - b.v)[0];
  paras.push(`Birinci: güclü tərəflərini (${TRAIT_TEXT[st[0].k].name.toLowerCase()}) hədəflərinlə bağla. İkinci: inkişaf sahəsi kimi "${TRAIT_TEXT[weak.k].name.toLowerCase()}" üzərində kiçik gündəlik addımlar at. Üçüncü: gərginlik və ya həssaslıq artdıqda etibar etdiyin insanla danışmaq və ya mütəxəssisə müraciət etmək üçün özünə icazə ver. Bu hesabat dəyişməz hökm yox, inkişaf üçün xəritədir.`);
  return paras.join("\n\n");
}

export function aiPrompt(inp: ReportInput, p: Profile): string {
  const traits = TRAITS.filter((k) => p.measured[k]).map((k) => `${TRAIT_TEXT[k].name}: ${p.t[k]}/100`).join("\n");
  const past = rankPast(p).map((x) => `${PAST_TEXT[x.k].name}: ${x.v}/100`).join("\n");
  const fut = rankFuture(p).map((x) => `${FUTURE_TEXT[x.k].name}: ${x.v}/100`).join("\n");
  const notes = inp.results.flatMap((r) => r.notes.map((n) => `[${r.id}] ${n}`)).join("\n").slice(0, 4000);
  const core = MATRIX_TEXT[p.matrix.core];
  return `Yaş qrupu: ${inp.ageGroup}\n\nXarakter ölçüləri (0-100):\n${traits}\n\nKeçmiş izləri:\n${past}\n\nGələcək meylləri:\n${fut}\n\nOyun müşahidələri:\n${notes}\n\nTəməl xarakter qeydi: güclü tərəf — ${core.s}; kölgə tərəf — ${core.sh}.`;
}

export const AI_SYSTEM = `Sən təcrübəli, mehriban psixoloji profil analitikisən. Azərbaycan dilində yaz. Verilən oyun nəticələrinə əsasən istifadəçi üçün 600-900 sözlük dərin sintez yaz. Quruluş: "## " ilə başlayan 5-6 qısa başlıq (Ümumi mənzərə, Güclü tərəflər, Keçmişin izləri, Bu günkü vəziyyət, Gələcəkdə diqqət tələb edən hallar, Praktik addımlar) və hər biri altında 1-2 paraqraf. QƏTİ QADAĞALAR: bürclər, astrologiya, doğum ili/illər, numerologiya, taleyin matrisi və ya fal haqqında heç nə yazma. Diaqnoz qoyma, qorxudan və ya qəti hökm verən ifadələr işlətmə ("ola bilər", "meyl var" kimi ehtimal dili işlət). Uşaq və yeniyetmə yaş qruplarında sadə və qayğıkeş dil işlət. Ağır risk əlamətləri varsa, güvəndiyi böyük və ya mütəxəssislə danışmağı yumşaq şəkildə tövsiyə et.`;
