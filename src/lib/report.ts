import { AGE_LABEL } from "./age";
import { GAMES } from "./games-meta";
import { COLOR_PAGE_NOTE, FUTURE_TEXT, MATRIX_TEXT, PAST_TEXT, STAGE_TEXT, TRAIT_TEXT, WORLD } from "./content";
import { buildProfile, combos, futureLabel, lvIdx, POSITIVE, rankFuture, rankPast, strengths, type Profile, type ReportInput } from "./profile";
import type { AgeGroup } from "./types";
import type { Trait } from "./signals";

export type Block =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "list"; items: string[] }
  | { t: "bars"; items: { label: string; v: number; hint?: string; warn?: boolean }[] }
  | { t: "radar"; items: { label: string; v: number }[] }
  | { t: "callout"; x: string; tone?: "info" | "warn" | "good" }
  | { t: "image"; src: string; caption: string }
  | { t: "table"; head: string[]; rows: string[][] };

export interface Page { title: string; kicker: string; blocks: Block[] }

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];

export function buildReport(inp: ReportInput): { pages: Page[]; profile: Profile } {
  const p = buildProfile(inp);
  const age = inp.ageGroup as AgeGroup;
  const kid = age === "7-9" || age === "10-12";
  const notesOf = (id: string) => inp.results.find((r) => r.id === id)?.notes ?? [];
  const played = inp.results.map((r) => r.id);
  const pastR = rankPast(p);
  const futR = rankFuture(p);
  const st = strengths(p);
  const core = MATRIX_TEXT[p.matrix.core];
  const pages: Page[] = [];
  const nm = (k: Trait) => TRAIT_TEXT[k].name;

  const traitBlocks = (keys: Trait[]): Block[] => {
    const b: Block[] = [];
    for (const k of keys) {
      const T = TRAIT_TEXT[k];
      b.push({ t: "h", x: `${T.name} — ${p.t[k]}/100` });
      if (!p.measured[k]) { b.push({ t: "p", x: `Bu səyahətdə ${T.what} ölçən oyun oynanmadığı üçün bu sahə üzrə qiymətləndirmə aparılmayıb. «Tam səyahət» və ya uyğun oyunlarla bu hissə tamamlana bilər.` }); continue; }
      const i = lvIdx(p.t[k]);
      b.push({ t: "p", x: `Bu ölçü ${T.what} göstərir. Sənin nəticən ${["aşağı", "orta", "yüksək"][i]} zonadadır (${p.t[k]}/100).` });
      b.push({ t: "p", x: T.d[i] });
      b.push({ t: "callout", x: `Praktik addım: ${T.a[i]}`, tone: "good" });
    }
    return b;
  };
  const barsFor = (keys: Trait[], warnHigh: Trait[] = []): Block => ({
    t: "bars",
    items: keys.filter((k) => p.measured[k]).map((k) => ({ label: nm(k), v: p.t[k], warn: warnHigh.includes(k) })),
  });

  // 1 — Titul
  const d = new Date(inp.createdAt);
  pages.push({
    kicker: "Daxili Dünya · Şəxsi xarakter xəritəsi",
    title: `${inp.name} üçün geniş xarakter hesabatı`,
    blocks: [
      { t: "p", x: `Bu hesabat ${inp.results.length} oyun və tapşırıqdakı seçimlərin, reaksiyaların və yaradıcı ifadələrin birləşdirilməsi ilə hazırlanıb. Sənin yaş qrupun: ${AGE_LABEL[age]}. Hazırlanma tarixi: ${d.getDate()} ${MONTHS[d.getMonth()]}.${inp.clientCode ? ` Klient kodu: ${inp.clientCode}.` : ""}` },
      { t: "h", x: "Hesabatı necə oxumalı?" },
      { t: "list", items: [
        "Nəticələr 'kim olduğuna' dair hökm deyil — bugünkü seçimlərinin göstərdiyi meyllərdir və zamanla dəyişə bilər.",
        "Güclü tərəflərə ən çox diqqət et; inkişaf sahələri 'qüsur' yox, məşq imkanıdır.",
        "'Keçmiş izləri' bölməsi qəti fakt deyil, oyun seçimlərinə əsaslanan ehtimaldır. Yaddaşında belə olmayıbsa, bu normaldır.",
        "'Gələcəkdə qarşılaşa biləcəyin hallar' proqnoz yox, hazırlıq üçün xəbərdarlıqdır — məqsəd qorxutmaq deyil, öncədən hazır olmaqdır.",
        "Ağır və ya uzun müddət davam edən çətin hisslər varsa, bu hesabatı mütəxəssislə birlikdə müzakirə etmək ən yaxşı yoldur.",
      ] },
      { t: "h", x: "Bu hesabatda oynanan oyunlar" },
      { t: "table", head: ["Oyun", "Nəyi göstərir"], rows: played.map((id) => { const g = GAMES.find((x) => x.id === id); return [`${g?.emoji ?? ""} ${g?.title ?? id}`, g?.focus ?? ""]; }) },
      { t: "h", x: "Hesabatın məzmunu" },
      { t: "p", x: "Ümumi portret · Doğum məlumatlarına əsaslanan təməl xarakter · Şəxsiyyət profili · Düşüncə və məntiq · Emosional dünya · Qərar və risk · Münasibətlər · Proyektiv oyunların oxunuşu · Keçmişin izləri · İndiki an · Gələcək ehtimallar · İmkanlar · Süni intellekt analizi · Dünya təcrübəsi · 30 günlük plan · Seans xəritəsi." },
    ],
  });

  // 2 — Ümumi portret
  const top3 = st.slice(0, 3);
  const low2 = [...st].reverse().slice(0, 2);
  pages.push({
    kicker: "1 · Ümumi portret", title: "Sənin ümumi portretin",
    blocks: [
      { t: "p", x: `${inp.name}, oyunlarda verdiyin cavablar birləşdirildikdə ortaya belə bir mənzərə çıxır: ən qabarıq tərəfin ${top3.map((x) => nm(x.k).toLowerCase()).join(", ")}. ${TRAIT_TEXT[top3[0].k].d[lvIdx(top3[0].v)]}` },
      { t: "callout", x: `Qısa xülasə — güclü tərəflərin: ${top3.map((x) => nm(x.k).toLowerCase()).join(" · ")}. İnkişaf üçün ən çox imkan yaradan sahələr: ${low2.map((x) => nm(x.k).toLowerCase()).join(" · ")}.`, tone: "info" },
      { t: "radar", items: (["openness", "conscientiousness", "extraversion", "agreeableness", "resilience", "optimism", "logic", "creativity", "closeness"] as Trait[]).filter((k) => p.measured[k]).map((k) => ({ label: nm(k).split(" ")[0], v: p.t[k] })) },
      { t: "h", x: "Şəxsiyyətin 'iş prinsipi'" },
      { t: "p", x: `Doğum məlumatların xarakterin təməl istiqamətini «${core.n}» obrazı ilə təsvir edir: ${core.s}. Oyun nəticələrin bu təməlin bu gün necə təzahür etdiyini göstərir. ${p.t.stress > 62 ? "Hazırda gərginlik səviyyən yüksək göründüyü üçün güclü tərəflərin tam açıla bilməyə bilər — bu, müvəqqəti vəziyyətdir." : "Hazırda daxili vəziyyətin güclü tərəflərini istifadə etməyə imkan verir."}` },
      { t: "h", x: "Profilin özəlliyi" },
      ...combos(p).slice(0, 3).map((x): Block => ({ t: "p", x })),
      { t: "h", x: kid ? "Uşaq üçün mesaj" : "Başlanğıc üçün düşüncə" },
      { t: "p", x: kid ? "Sən unikal və dəyərli bir insansan! Hər kəsin güclü və inkişaf edəcək tərəfləri var. Bu hesabat sənə özünü daha yaxşı tanımağa kömək edir." : "Hər insanın profili təkrarolunmazdır. Güclü tərəflərin səni xarakterizə etdiyi qədər, onları necə istifadə etməyin də xarakterini formalaşdırır." },
    ],
  });

  // 3 — Doğum məlumatlarına əsaslanan təməl
  const mp = (label: string, n: number): Block[] => {
    const m = MATRIX_TEXT[n];
    return [{ t: "h", x: `${label} — ${m.n}` }, { t: "p", x: `Güclü tərəf: ${m.s}. Kölgə tərəf: ${m.sh}. Həyat dərsi: ${m.l} öyrənmək.` }];
  };
  pages.push({
    kicker: "2 · Təməl xarakter", title: "Doğum məlumatlarına əsaslanan təməl xarakter",
    blocks: [
      { t: "p", x: "Daxil etdiyin doğum tarixi əsasında xarakterin beş təməl xətti hesablanıb. Bu bölmə potensialı və meylləri göstərir; oyun nəticələri isə bu potensialın hazırda necə işlədiyini göstərir. İkisinin üst-üstə düşdüyü yerlər güclü tərəfdir, fərqli düşdüyü yerlər inkişaf üçün sahədir." },
      ...mp("Əsas xarakter xətti", p.matrix.core),
      ...mp("Hiss və emosiya dünyası", p.matrix.emotional),
      ...mp("Bacarıq və istedad", p.matrix.talent),
      ...mp("Həyat istiqaməti", p.matrix.mission),
      ...mp("Mərkəzi mahiyyət", p.matrix.centre),
      { t: "callout", x: "Bu beş xətt bir-birini tamamlayır: əsas xarakter necə davrandığını, emosiya dünyası nə hiss etdiyini, istedad nəyi yaxşı bacardığını, istiqamət hara getdiyini, mərkəz isə sənin dərin mahiyyətini ifadə edir.", tone: "info" },
    ],
  });

  // 4 — Şəxsiyyət profili
  const big5: Trait[] = ["openness", "conscientiousness", "extraversion", "agreeableness", "sensitivity"];
  pages.push({
    kicker: "3 · Şəxsiyyət profili", title: "Beş əsas şəxsiyyət ölçüsü",
    blocks: [
      { t: "p", x: "Psixologiyada ən geniş qəbul edilmiş model şəxsiyyəti beş ölçü ilə təsvir edir: açıqlıq, məsuliyyət, ünsiyyətcillik, uyğunluq və emosional həssaslıq. Heç biri 'yaxşı' və ya 'pis' deyil — hər səviyyənin öz üstünlüyü və öz çətinliyi var." },
      { t: "radar", items: big5.filter((k) => p.measured[k]).map((k) => ({ label: nm(k).split(" ")[0], v: p.t[k] })) },
      barsFor(big5),
      { t: "h", x: "Qısa mənzərə" },
      ...big5.filter((k) => p.measured[k]).map((k): Block => ({ t: "p", x: `${nm(k)}: ${TRAIT_TEXT[k].d[lvIdx(p.t[k])].split(". ")[0]}.` })),
      { t: "h", x: "Xüsusiyyətlərin birləşməsi" },
      ...combos(p).map((x): Block => ({ t: "p", x })),
    ],
  });

  // 5 — Şəxsiyyət dərin 1
  pages.push({ kicker: "3 · Şəxsiyyət profili", title: "Açıqlıq, məsuliyyət və ünsiyyət", blocks: traitBlocks(["openness", "conscientiousness", "extraversion"]) });
  // 6 — Şəxsiyyət dərin 2
  pages.push({ kicker: "3 · Şəxsiyyət profili", title: "Uyğunluq, həssaslıq və yaradıcılıq", blocks: traitBlocks(["agreeableness", "sensitivity", "creativity"]) });

  // 7 — Düşüncə
  pages.push({
    kicker: "4 · Düşüncə və məntiq", title: "Düşüncə, yaddaş və diqqət",
    blocks: [
      { t: "p", x: "Məntiq, işçi yaddaş və diqqət gündəlik həyatda öyrənmə, planlama və qərar vermədə əsas rol oynayır. Bu ölçülər zəka 'hökmü' deyil; o günkü yorğunluq, həyəcan və motivasiya nəticəyə təsir edə bilər." },
      barsFor(["logic", "memory", "attention"]),
      ...traitBlocks(["logic", "memory", "attention"]),
      ...(["logic", "memory", "gonogo"].flatMap((id) => notesOf(id)).length ? [{ t: "h", x: "Oyun müşahidələri" } as Block, { t: "list", items: ["logic", "memory", "gonogo"].flatMap((id) => notesOf(id)) } as Block] : []),
    ],
  });

  // 8 — Emosional dünya
  pages.push({
    kicker: "5 · Emosional dünya", title: "Emosiyalar, gərginlik və dayanıqlıq",
    blocks: [
      { t: "p", x: "Bu bölmə hazırkı daxili vəziyyətini, çətinliklərdən sonra özünü toplamaq qabiliyyətini və gələcəyə baxışını əhatə edir." },
      barsFor(["stress", "resilience", "optimism"], ["stress"]),
      ...traitBlocks(["stress", "resilience", "optimism"]),
      ...(notesOf("emotions").length ? [{ t: "h", x: "Emosiya kartlarında müşahidələr" } as Block, { t: "list", items: notesOf("emotions") } as Block] : []),
    ],
  });

  // 9 — Qərar və risk
  pages.push({
    kicker: "6 · Qərar vermə", title: "Risk, səbr və özünü idarə",
    blocks: [
      { t: "p", x: "Qərar vermə tərzi — gözləmək, risk etmək və impulsu dayandırmaq — həyat yolundakı seçimlərə birbaşa təsir edir." },
      barsFor(["risk", "patience", "selfcontrol"]),
      ...traitBlocks(["risk", "patience", "selfcontrol"]),
      ...(["bart", "delay"].flatMap(notesOf).length ? [{ t: "h", x: "Oyun müşahidələri" } as Block, { t: "list", items: ["bart", "delay"].flatMap(notesOf) } as Block] : []),
    ],
  });

  // 10 — Münasibətlər
  const att = (() => {
    const { closeness: c, trust: tr, sensitivity: se } = p.t;
    if (c > 58 && tr > 52) return "Təhlükəsiz bağlanma meyli: yaxınlıq və müstəqillik arasında balans qura bilirsən, münasibətdə etibar mümkündür.";
    if (c > 58 && (tr <= 52 || se > 62)) return "Narahat-bağlanan meyl: yaxınlıq çox önəmlidir, amma itki və ya rədd olunma qorxusu münasibətdə təşviş yarada bilər.";
    if (c < 42 && tr < 48) return "Qaçınan bağlanma meyli: müstəqil qalmağa və emosional məsafə saxlamağa üstünlük verirsən; yaxınlıq səni asanlıqla gərginləşdirə bilər.";
    return "Qarışıq/balanslı meyl: şəraitdən asılı olaraq həm yaxınlaşa, həm uzaqlaşa bilirsən.";
  })();
  pages.push({
    kicker: "7 · Münasibətlər", title: "Etibar, yaxınlıq və dəyərlər",
    blocks: [
      { t: "p", x: "Yaxın münasibətlərdə necə davrandığın, kimə nə qədər yaxınlaşdığın və etibar vermə tərzin bu bölmədə təhlil olunur." },
      barsFor(["trust", "closeness", "moral"]),
      { t: "callout", x: `Bağlanma meyli: ${att}`, tone: "info" },
      ...traitBlocks(["trust", "closeness", "moral"]),
      ...(["closeness", "trust", "moral"].flatMap(notesOf).length ? [{ t: "h", x: "Oyun müşahidələri" } as Block, { t: "list", items: ["closeness", "trust", "moral"].flatMap(notesOf) } as Block] : []),
    ],
  });

  // 11 — Proyektiv
  const draw = inp.results.find((r) => r.id === "drawing");
  const img = draw?.raw && typeof draw.raw.image === "string" ? (draw.raw.image as string) : null;
  pages.push({
    kicker: "8 · Daxili obrazlar", title: "Rəng, forma, rəsm və təxəyyül oyunlarının oxunuşu",
    blocks: [
      { t: "callout", x: COLOR_PAGE_NOTE, tone: "warn" },
      ...(notesOf("colors").length ? [{ t: "h", x: "🎨 Rənglər Dünyası" } as Block, { t: "list", items: notesOf("colors") } as Block] : []),
      ...(notesOf("inkblots").length ? [{ t: "h", x: "🦋 Xəyal Ləkələri" } as Block, { t: "list", items: notesOf("inkblots") } as Block] : []),
      ...(notesOf("forest").length ? [{ t: "h", x: "🌲 Sehrli Meşə (rəhbərlik edilən təxəyyül)" } as Block, { t: "list", items: notesOf("forest") } as Block] : []),
      ...(draw ? [{ t: "h", x: "✏️ Ev · Ağac · Yol rəsmi" } as Block, ...(img ? [{ t: "image", src: img, caption: "Çəkdiyin rəsm" } as Block] : []), { t: "list", items: draw.notes } as Block] : []),
      ...(!notesOf("colors").length && !notesOf("inkblots").length && !notesOf("forest").length && !draw ? [{ t: "p", x: "Bu səyahətdə proyektiv oyunlar oynanmadı. «Tam səyahət»də daha dərin obraz təhlili mümkündür." } as Block] : []),
    ],
  });

  // 12 — Keçmiş 1
  const strongPast = pastR.filter((x) => x.v >= 50);
  pages.push({
    kicker: "9 · Keçmişin izləri", title: "Keçmişdən gələn izlər",
    blocks: [
      { t: "p", x: "Keçmiş təcrübələr haqqında oyunlar yaddaşı birbaşa sorğulamır; onlar seçdiyin obrazlar, məsafələr və hisslər vasitəsilə izləri üzə çıxarır. Aşağıdakılar 'nə yaşamısan' sualına qəti cavab deyil, 'hansı mövzular səni hələ də təsir edir' sualına yumşaq bir işıqdır." },
      { t: "bars", items: pastR.map((x) => ({ label: PAST_TEXT[x.k].name, v: x.v, warn: x.v >= 55 })) },
      ...(strongPast.length === 0
        ? [{ t: "callout", x: "Oyunlarda güclü keçmiş yükü göstəricisi görünmədi. Bu, yaxşı xəbərdir: keçmiş təcrübələr indiki seçimlərini ciddi şəkildə məhdudlaşdırmır.", tone: "good" } as Block]
        : strongPast.slice(0, 2).flatMap((x): Block[] => [{ t: "h", x: `${PAST_TEXT[x.k].name} (${x.v}/100)` }, { t: "p", x: PAST_TEXT[x.k].d }, { t: "p", x: PAST_TEXT[x.k].now }])),
    ],
  });

  // 13 — Keçmiş 2
  const pl = MATRIX_TEXT[p.matrix.pastLesson];
  pages.push({
    kicker: "9 · Keçmişin izləri", title: "İzlər bu gün necə yaşayır və necə yüngülləşir",
    blocks: [
      ...(strongPast.slice(2, 4).flatMap((x): Block[] => [{ t: "h", x: `${PAST_TEXT[x.k].name} (${x.v}/100)` }, { t: "p", x: PAST_TEXT[x.k].d }, { t: "p", x: PAST_TEXT[x.k].now }])),
      { t: "h", x: "Nələr kömək edir?" },
      ...(strongPast.length ? strongPast.slice(0, 3).map((x): Block => ({ t: "callout", x: `${PAST_TEXT[x.k].name}: ${PAST_TEXT[x.k].heal}`, tone: "good" })) : [{ t: "p", x: "Güclü keçmiş yükü olmadığı üçün əsas məsləhət: mövcud dəstək sistemini qoru və yeni təcrübələrə açıq qal." } as Block]),
      { t: "h", x: "Keçmişdən gələn daxili dərs" },
      { t: "p", x: `Doğum məlumatlarında keçmişlə bağlı xətt «${pl.n}» obrazını göstərir. Bu, həyatın əvvəlindən daşıdığın təcrübələrin sənə ${pl.l} öyrətdiyini ifadə edir. Kölgə tərəfi: ${pl.sh}.` },
      { t: "h", x: kid ? "Uşaq üçün mesaj" : "Daxili uşağa mesaj" },
      { t: "p", x: kid && strongPast[0] ? PAST_TEXT[strongPast[0].k].kid : "Keçmişdə olanlar səni müəyyən tərzdə formalaşdırıb, amma bu gün necə davranacağını yenə sən seçirsən. İzləri tanımaq onları idarə etməyin ilk addımıdır." },
      { t: "callout", x: "Qeyd: bu bölmə təşxis deyil. Ağrılı xatirələr yaxınlaşdıqda, onları təkbaşına deyil, etibar etdiyin insan və ya mütəxəssislə işləmək ən təhlükəsiz yoldur.", tone: "warn" },
    ],
  });

  // 14 — İndiki an
  const needs: string[] = [];
  if (p.t.stress > 58) needs.push("Gərginliyi azaltmaq: yuxu, hərəkət və gündəlik 10 dəqiqəlik sakit vaxt.");
  if (p.t.closeness < 42) needs.push("Təhlükəsiz bir insanla kiçik, təzyiqsiz ünsiyyət.");
  if (p.t.sensitivity > 62) needs.push("Hisslərə söz tapmaq: yazı, rəsm və ya söhbət.");
  if (p.t.optimism < 42) needs.push("Gələcək narahatlığını 'nəzarət edə bildiklərim / edə bilmədiklərim' kimi bölmək.");
  if (p.t.attention < 42 && p.measured.attention) needs.push("Qısa, aydın tapşırıqlar və yayındırıcıların azaldılması.");
  if (needs.length === 0) needs.push("Hazırkı balansı qorumaq və yeni hədəflərə enerji yönəltmək.");
  const nowNotes = [...notesOf("colors").filter((x) => x.includes("bu günü")), ...notesOf("timerooms").filter((x) => x.toLowerCase().startsWith("bu günkü"))];
  pages.push({
    kicker: "10 · İndiki an", title: "Bu gün: hal-hazırki vəziyyət və ehtiyaclar",
    blocks: [
      { t: "p", x: "İndiki an dəyişkəndir: yuxu, yük, münasibətlər və əhval-ruhiyyə nəticəyə təsir edir. Bu bölmə 'bu gün' üçün şəkil verir və bir neçə həftə sonra yenidən yoxlandıqda dəyişə bilər." },
      barsFor(["stress", "resilience", "optimism", "closeness"], ["stress"]),
      { t: "h", x: "Hazırda daha çox nəyə ehtiyac var?" },
      { t: "list", items: needs },
      ...(nowNotes.length ? [{ t: "h", x: "Oyunlardan bu günə aid izlər" } as Block, { t: "list", items: nowNotes } as Block] : []),
      { t: "h", x: "Gün ərzində 3 mikro-addım" },
      { t: "list", items: ["Səhər: 3 dərin nəfəs və 'bu gün özümə nə lazımdır?' sualı.", "Gün ortası: 5 dəqiqə ekransız fasilə (gəzinti, su, pəncərədən baxış).", "Axşam: 'yaxşı keçən üç şey' yazısı."] },
      { t: "p", x: p.t.stress > 62 ? "Gərginlik göstəricin yüksək olduğuna görə bu hesabatın ən vacib mesajı budur: özünə yük artırma, dəstək istə və ağırlığı bölüşdür. Bu, zəiflik yox, ağıllı özünəqayğıdır." : "Hazırkı vəziyyətin sabit görünür; bu, yeni vərdişlər qurmaq üçün əlverişli dövrdür." },
    ],
  });

  // 15 — Gələcək hallar
  const topFut = futR.slice(0, 4);
  pages.push({
    kicker: "11 · Gələcək ehtimalları", title: "Gələcəkdə qarşılaşa biləcəyin hallar",
    blocks: [
      { t: "p", x: "Aşağıdakı hallar xarakter xüsusiyyətlərin, keçmiş izlərin və bu günkü vəziyyətin birləşməsindən çıxan ehtimallardır. Qəti proqnoz deyil — erkən tanıdıqda çoxunu asanlıqla yönləndirmək mümkündür." },
      { t: "bars", items: futR.map((x) => ({ label: FUTURE_TEXT[x.k].name, v: x.v, hint: futureLabel(x.v), warn: x.v >= 58 })) },
      ...topFut.flatMap((x): Block[] => [
        { t: "h", x: `${FUTURE_TEXT[x.k].name} — ${futureLabel(x.v)}` },
        { t: "p", x: `Mümkün ssenari: ${FUTURE_TEXT[x.k].scenario}` },
        { t: "p", x: `Erkən əlamətlər: ${FUTURE_TEXT[x.k].signs}` },
        { t: "callout", x: `Hazırlıq: ${FUTURE_TEXT[x.k].prevent}`, tone: "good" },
      ]),
    ],
  });

  // 16 — İmkanlar
  const fl = MATRIX_TEXT[p.matrix.futureLesson];
  const ms = MATRIX_TEXT[p.matrix.mission];
  const env: string[] = [];
  const hi = (k: Trait) => p.measured[k] && p.t[k] > 58;
  if (hi("extraversion") && hi("agreeableness")) env.push("İnsanlarla işləmə, təhsil, təşkilatçılıq, komanda və dəstək rolları");
  if (hi("logic") && hi("conscientiousness")) env.push("Analitik, planlama, texniki və sistemli işlər");
  if (hi("openness") || hi("creativity")) env.push("Yaradıcı sahələr: dizayn, yazı, musiqi, ideya və yenilik layihələri");
  if (hi("resilience") && hi("risk")) env.push("Dinamik, çağırışlı mühit; təşəbbüs və sahibkarlıq");
  if (hi("closeness") && hi("moral")) env.push("Qayğı, təhsil, psixoloji dəstək və ictimai xidmət sahələri");
  if (hi("attention") && hi("patience")) env.push("Dərin fokus və uzunmüddətli öyrənmə tələb edən sahələr");
  if (env.length === 0) env.push("Müxtəlif sahələrdə sınaq: hələ aydın üstünlük yoxdur, bu da seçimdə genişlik deməkdir", "Kiçik layihələr və hobbilərlə maraq dairəni kəşf etmək");
  pages.push({
    kicker: "12 · İmkanlar", title: kid ? "Güclü tərəflərin və maraq sahələrin" : "Gələcək imkanlar və inkişaf yolu",
    blocks: [
      { t: "p", x: "Gələcək yalnız risklərdən ibarət deyil. Güclü tərəfləri düzgün mühitdə istifadə etdikdə daha çox imkan açılır." },
      { t: "h", x: "Ən güclü resursların" },
      { t: "bars", items: st.slice(0, 5).map((x) => ({ label: nm(x.k), v: x.v })) },
      { t: "h", x: "Sənə uyğun ola biləcək mühitlər" },
      { t: "list", items: env },
      { t: "h", x: "Həyat istiqaməti" },
      { t: "p", x: `Doğum məlumatlarındakı istiqamət xətti «${ms.n}» obrazını göstərir: ${ms.s}. Növbəti dövrdə öyrənəcəyin əsas dərs: ${fl.l}. Bu dərs gələcəkdə yaxın münasibətlərdə, qərar vermədə və dəyişikliklərdə qarşına çıxa bilər, amma onu tanıdıqda böyümək üçün imkana çevrilir.` },
      { t: "h", x: "Böyümə üçün əsas sual" },
      { t: "p", x: `"${TRAIT_TEXT[low2[0].k].name}" sahəsini kiçik addımlarla gücləndirsən, ümumi profilin daha da balanslı olacaq. ${TRAIT_TEXT[low2[0].k].a[lvIdx(low2[0].v)]}` },
      { t: "callout", x: "Xarakter sabit hökm deyil: vərdişlər, münasibətlər və yeni təcrübələrlə bu göstəricilər zamanla dəyişir və inkişaf edir.", tone: "good" },
    ],
  });

  // 17 — AI
  const aiLines = (inp.aiText ?? "").split(/\n\n+/).filter(Boolean);
  pages.push({
    kicker: "13 · Süni intellekt analizi", title: "Süni intellekt sintezi",
    blocks: [
      { t: "callout", x: inp.aiSource === "openai" ? "Bu bölmə bütün oyun nəticələrinin böyük dil modeli ilə birləşdirilməsi nəticəsində hazırlanıb." : "Bu bölmə yerli analiz mühərriki tərəfindən, bütün oyunlarda təkrarlanan nümunələri çarpaz müqayisə etməklə hazırlanıb.", tone: "info" },
      ...aiLines.map((l): Block => (l.startsWith("## ") ? { t: "h", x: l.replace(/^##\s*/, "") } : { t: "p", x: l })),
    ],
  });

  // 18 — Dünya təcrübəsi
  const stage = STAGE_TEXT[age];
  pages.push({
    kicker: "14 · Elmi əsas", title: "Dünya təcrübəsi və elmi əsaslar",
    blocks: [
      { t: "p", x: "Bu proqramdakı oyunlar dünyada psixologiya, nöropsixologiya və davranış iqtisadiyyatında istifadə olunan tanınmış metodlardan ilhamlanaraq əyləncəli formata salınıb. Onlar rəsmi klinik testləri əvəz etmir." },
      { t: "table", head: ["Oyun", "İlham alınan metod", "Mənşə"], rows: WORLD.filter((w) => played.some((id) => GAMES.find((g) => g.id === id)?.title === w.g)).map((w) => [w.g, w.m, w.o]) },
      { t: "h", x: "Ümumi nəzəri çərçivə" },
      { t: "list", items: [
        "Böyük Beşlik şəxsiyyət modeli — şəxsiyyət ölçüləri üçün əsas çərçivə.",
        "Bowlby və Ainsworth bağlanma nəzəriyyəsi — yaxın münasibətdə təhlükəsizlik, narahatlıq və qaçınma tərzləri.",
        "Uşaqlıq mənfi təcrübələri (ACE) tədqiqatları — erkən yaşdakı çətinliklərin sonrakı həyatda hiss və davranışa təsiri.",
        "Erikson psixososial inkişaf mərhələləri — hər yaş mərhələsinin öz əsas sualı.",
        "Travma məlumatlı yanaşma — təhlükəsizlik, seçim imkanı və qəbul əsasdır.",
      ] },
      { t: "h", x: `Yaş mərhələsi: ${stage.name}` },
      { t: "p", x: stage.theory },
      { t: "callout", x: stage.note, tone: "info" },
    ],
  });

  // 19 — 30 gün
  const needList = [...POSITIVE.filter((k) => p.measured[k]).map((k) => ({ k, v: p.t[k] })).sort((a, b) => a.v - b.v)].slice(0, 3);
  const wk = (n: number, title: string, items: string[]): Block[] => [{ t: "h", x: `${n}-ci həftə — ${title}` }, { t: "list", items }];
  pages.push({
    kicker: "15 · Plan", title: "30 günlük inkişaf planı",
    blocks: [
      { t: "p", x: "Kiçik, təkrarlanan addımlar böyük dəyişikliklərdən daha effektivdir. Hər həftə bir istiqamətə fokuslan, hər axşam 2 dəqiqə nəyi bacardığını yaz." },
      ...wk(1, "Fərqindəlik və sakitlik", ["Hər səhər 3 dəqiqə nəfəs məşqi (tətbiqdəki 'Sakitləşmə' bölməsi).", "Axşam: gün ərzində ən çox hiss etdiyin 1 hissi adlandır.", TRAIT_TEXT.stress.a[lvIdx(p.t.stress)]]),
      ...wk(2, TRAIT_TEXT[needList[0].k].name, [TRAIT_TEXT[needList[0].k].a[lvIdx(needList[0].v)], "Həftənin sonunda bu sahədə kiçik irəliləyişi qeyd et.", "Bir dəstək insanı ilə bu məqsədi paylaş."]),
      ...wk(3, TRAIT_TEXT[needList[1].k].name, [TRAIT_TEXT[needList[1].k].a[lvIdx(needList[1].v)], "Bu həftə bir dəfə qəsdən yeni, kiçik bir şey sına.", "Keçmiş izlərdən birinə yazı və ya rəsmlə yaxınlaş (öz tempində)."]),
      ...wk(4, "Möhkəmlətmə və yenidən baxış", [TRAIT_TEXT[needList[2].k].a[lvIdx(needList[2].v)], "Əvvəlki 3 həftənin ən çox kömək edən vərdişini seç və davam et.", "30-cu gündə oyunları yenidən oyna və nəticəni müqayisə et."]),
      { t: "callout", x: "30 gün sonra səyahəti təkrarla: hesabatlar arasındakı fərq sənin inkişafının ən real göstəricisidir.", tone: "good" },
    ],
  });

  // 20 — Seans xəritəsi
  const hyp = strongPast.slice(0, 3).map((x) => `${PAST_TEXT[x.k].name} (${x.v}/100) — açıq sual: «Bu mövzu ilə bağlı sənə nə yaxın gəlir?» / sözsüz alternativ: rəsm, rəng və ya obraz kartı ilə təmsil.`);
  const risk = p.t.stress > 72 && p.t.optimism < 32;
  pages.push({
    kicker: "16 · Mütəxəssis üçün", title: "Seans xəritəsi və məhdudiyyətlər",
    blocks: [
      { t: "p", x: inp.mode === "session" ? `Seans rejimində hazırlanıb. ${inp.nonVerbal ? "Danışıqsız (sözsüz) rejim istifadə olunub." : ""} ${inp.sessionNote ? `Seans məqsədi/qeydi: ${inp.sessionNote}` : ""}` : "Bu bölmə mütəxəssislə (psixoloq, terapevt, məktəb psixoloqu) paylaşmaq istəsən işə yarayacaq." },
      ...(risk ? [{ t: "callout", x: "Diqqət: yüksək gərginlik və aşağı ümid göstəriciləri birlikdə görünür. Mütəxəssis klientlə birbaşa və qayğı ilə təhlükəsizlik haqqında soruşmalı, lazım gələrsə, qiymətləndirməni dərinləşdirməlidir.", tone: "warn" } as Block] : []),
      { t: "h", x: "İş fərziyyələri (təsdiq edilməli)" },
      { t: "list", items: hyp.length ? hyp : ["Güclü keçmiş yükü göstəricisi yoxdur; seansın diqqəti resurslar və hədəflərə yönələ bilər."] },
      { t: "h", x: "Danışmayan pasiyentlə növbəti addımlar" },
      { t: "list", items: ["Eyni oyunları 2–3 seansdan sonra təkrarlayıb dəyişiklikləri müqayisə edin.", "Rəsm: eyni 'Ev · Ağac · Yol' mövzusunu fərqli rənglərlə və ya 'Mənim təhlükəsiz yerim' başlığı ilə təkrarlayın.", "Yaxınlıq Dairələri: figurların yerini seans ərzində pasiyentlə birgə dəyişdirmək (hərəkət etdirmə) münasibət dəyişikliyini görünən edir.", "Seçimi pasiyentə qaytarın: oyun seçimi, tempi və 'keç' hüququ təhlükəsizlik yaradır.", "Cavabları təfsir etməzdən əvvəl pasiyentin nə hiss etdiyini jest, işarə və ya emosiya kartı ilə soruşun."] },
      ...(inp.observations.length ? [{ t: "h", x: "Seans müşahidələri" } as Block, { t: "table", head: ["Oyun", "Əlamətlər", "Qeyd"], rows: inp.observations.map((o) => [o.game, o.tags.join(", ") || "—", o.text || "—"]) } as Block] : []),
      { t: "h", x: "Məhdudiyyətlər" },
      { t: "p", x: "Bu proqram klinik diaqnostika vasitəsi deyil. Nəticələr oyun zamanı seçimlərə əsaslanır; yorğunluq, əhval-ruhiyyə, mühit və başa düşmə nəticəyə təsir edə bilər. Keçmiş izləri və gələcək hallar ehtimal kimi təqdim olunub və qəti iddia daşımır. Ciddi narahatlıq, travma və ya təhlükəsizlik məsələlərində lisenziyalı mütəxəssisə müraciət olunmalıdır." },
    ],
  });

  return { pages, profile: p };
}
