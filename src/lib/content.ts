import type { PastTheme, Trait } from "./signals";

export interface TraitText {
  name: string;
  what: string;
  d: [string, string, string]; // low, mid, high description
  a: [string, string, string]; // low, mid, high advice
}

export const TRAIT_TEXT: Record<Trait, TraitText> = {
  openness: {
    name: "Açıqlıq və maraq",
    what: "yenilikə, ideyalara və fərqli təcrübələrə nə qədər açıq olduğunu",
    d: [
      "Tanış, sınanmış yollara üstünlük verirsən. Sabitlik və proqnozlaşdırıla bilənlik sənə təhlükəsizlik hissi verir, qəfil dəyişikliklər isə enerjini tez tükədə bilər.",
      "Yeniliyə qarşı balanslı yanaşırsan: lazım olanda yeni şeyi sınaya bilirsən, amma əvvəlcə onun mənasını görmək istəyirsən. Bu, çevikliklə ehtiyatlılığı birləşdirir.",
      "Maraq və ideya sənin əsas yanacağındır. Yeni insanlar, fikirlər və təcrübələr səni canlandırır; rutin isə tez darıxdırır. Düşüncələrin çox vaxt çoxistiqamətli və yaradıcı olur.",
    ],
    a: [
      "Həftədə bir dəfə kiçik, təhlükəsiz yenilik sına: yeni yemək, yeni marşrut, yeni hobbi.",
      "Maraq doğuran bir mövzunu seç və ona hər gün 10 dəqiqə ayır.",
      "İdeyalarını yazıya və ya plana çevir; yoxsa çoxlu başlanğıc, az tamamlama riski yaranır.",
    ],
  },
  conscientiousness: {
    name: "Məsuliyyət və nizam",
    what: "planlama, öhdəlik və nizamlılıq səviyyəsini",
    d: [
      "Spontanlığı və anın axınını sevirsən. Sərt qrafik və qaydalar səni sıxa bilər; amma bu, çox vaxt çevik və yaradıcı həllərə də yol açır.",
      "Lazım olanda planlaşdırır, lazım olanda axına uyğunlaşırsan. İşləri çox vaxt vaxtında tamamlayırsan, amma özünə nəfəs alacaq boşluq da saxlayırsan.",
      "Planlı, öhdəliyə sadiq və detala həssas insansan. Başqaları sənə arxalanır. Bunun kölgəsi: mükəmməlliyə can atma, özünə qarşı sərt olma və dincəlməkdə çətinlik ola bilər.",
    ],
    a: [
      "Böyük hədəfi 3 kiçik addıma böl və yalnız birincini bu gün et.",
      "Gündəlik üç əsas iş siyahısı sənin üçün ideal ölçüdür.",
      "Hər həftə 'kifayət qədər yaxşı' qaydası ilə bir işi bilərəkdən 90% səviyyədə bitir.",
    ],
  },
  extraversion: {
    name: "Ünsiyyətcillik və enerji",
    what: "enerjini insanlardan almaq və ya təklikdə toplamaq meylini",
    d: [
      "Enerjini daha çox sakit mühitdə və dar dairədə toplayırsan. Çox insan arasında tez yorula bilərsən; bu, utancaqlıq deyil, enerji idarəetmə tərzidir.",
      "Həm insanlar arasında, həm təklikdə özünü rahat hiss edə bilirsən. Mühitə görə fəal və ya sakit tərəfini önə çıxarırsan.",
      "İnsanlar arasında canlanır, fikirlərini səsləndirməkdən çəkinmirsən. Təklik uzun çəkəndə boşluq və darıxma hiss edə bilərsən.",
    ],
    a: [
      "Seçilmiş 1–2 yaxın insanla müntəzəm görüş təyin et; kiçik dairə sənə yetər.",
      "Sosial və sakit vaxtı gün ərzində növbələşdir.",
      "Dinləmək bacarığını da inkişaf etdir — danışmaq enerjisi çox vaxt başqasının yerini tuta bilər.",
    ],
  },
  agreeableness: {
    name: "Uyğunluq və empatiya",
    what: "başqalarının hisslərinə həssaslığı və əməkdaşlığa meylini",
    d: [
      "Fikrini açıq və birbaşa deyirsən, razılaşmaq naminə öz mövqeyindən keçmirsən. Bu, sərhədlərini qorumaq üçün güclü cəhətdir; amma bəzən başqaları bunu sərtlik kimi qəbul edə bilər.",
      "Əməkdaşlıqla öz mövqeyini qorumaq arasında balans qura bilirsən. Lazım olanda güzəştə gedir, lazım olanda 'yox' deyirsən.",
      "Başqalarının hisslərini asanlıqla duyursan, kömək etməyə hazırsan. Kölgəsi: öz ehtiyaclarını arxa plana atmaq və 'yox' deməkdə çətinlik.",
    ],
    a: [
      "Fikrini deməzdən əvvəl bir cümləlik anlayış ifadəsi əlavə et: 'Səni anlayıram, amma...'.",
      "Hər həftə bir dəfə öz ehtiyacını qeyri-müəyyən yox, konkret ifadə et.",
      "Hər gün özünə bir 'yox' demək hüququ ver; sərhəd də qayğının bir formasıdır.",
    ],
  },
  sensitivity: {
    name: "Emosional həssaslıq",
    what: "hisslərin dərinliyini, tənqidə və dəyişikliyə reaksiya intensivliyini",
    d: [
      "Hisslərin çox vaxt sakit və idarə olunandır. Təzyiq altında soyuqqanlı qalırsan; amma bəzən öz hisslərini də gec fərq edə bilərsən.",
      "Hisslərini hiss edir, amma onlar səni tam ələ keçirmir. Tənqidə və dəyişikliyə norma daxilində reaksiya verirsən.",
      "Hisslərin dərin və intensivdir. Başqasının əhval-ruhiyyəsini, mühitin atmosferini tez qavrayırsan. Bu, böyük empatiya və ya yaradıcılıq qaynağıdır, amma tənqid və gərginlik səni daha çox yorur.",
    ],
    a: [
      "Gündə bir dəfə 'indi nə hiss edirəm?' sualını ver və bədəndə harada hiss etdiyini qeyd et.",
      "Hisslərini adlandırmaq vərdişini saxla; bu, tənzimləmənin əsasıdır.",
      "Gün sonunda 5 dəqiqə yazı və ya rəsmlə hissləri 'boşalt'; həssaslıq yük yox, alətə çevrilsin.",
    ],
  },
  logic: {
    name: "Məntiq və abstrakt düşüncə",
    what: "qanunauyğunluqları görmək və mücərrəd məsələləri həll etmək bacarığını",
    d: [
      "Mücərrəd ardıcıllıqlar bu dəfə çətin gəldi. Bu, bacarıq çatışmazlığından çox, yorğunluq, həyəcan və ya tapşırıq formatının sənə yad olması ola bilər. Real həyatda təcrübə və intuisiya ilə daha güclüsən.",
      "Yaşına görə məntiqi tapşırıqların öhdəsindən yaxşı gəlirsən. Qanunauyğunluğu görür, amma çox mürəkkəbləşəndə vaxt tələb edirsən.",
      "Qaydaları, ardıcıllıqları və gizli əlaqələri tez tutursan. Çətinləşdikcə maraqlanırsan. Analitik düşüncə güclü tərəfindir.",
    ],
    a: [
      "Hər gün 1 sadə tapmaca və ya sudoku ilə düşüncəni 'qızdır'; dərhal yox, tədricən.",
      "Problemləri yazılı sxemə çevir — analitik tərəfini daha da gücləndirər.",
      "Analitik gücünü hisslərə də tətbiq et: 'Bu hiss mənə nəyi deyir?' sualını ver.",
    ],
  },
  memory: {
    name: "İşçi yaddaş",
    what: "ardıcıl məlumatı qısa müddət yadda saxlama və idarə etmə gücünü",
    d: [
      "Ardıcıllıq uzandıqca məlumatı tutmaq çətinləşir. Stress və yuxusuzluq işçi yaddaşı ciddi zəiflədir; yazılı siyahı və xatırladıcılar sənin üçün əla yardımçıdır.",
      "İşçi yaddaşın yaş normasına uyğundur. Eyni anda bir neçə şeyi saxlaya bilirsən.",
      "İşçi yaddaşın güclüdür; eyni anda bir neçə məlumatı sürətlə idarə edə bilirsən, bu isə öyrənmə və planlamada üstünlükdür.",
    ],
    a: [
      "Məlumatı 3–4 qrupa böl və vizual xəritə, rəngli qeydlərdən istifadə et.",
      "Vacib işlər üçün xatırladıcı sistemi saxla, yaddaşı yüngülləşdir.",
      "Güclü yaddaşını bir anda çox işi üstələməyə yox, dərin fokusa yönəlt.",
    ],
  },
  attention: {
    name: "Diqqət və fokus",
    what: "sabit fokus saxlamaq və yayındırıcılara dözmək bacarığını",
    d: [
      "Diqqətin tez yayına bilir və fokus qısa müddətli ola bilər. Bu, bəzən həyəcan və ya yorğunluqla bağlıdır. Qısa və aydın tapşırıqlar sənin üçün daha effektivdir.",
      "Diqqətin əksər hallarda sabitdir; yayındırıcılar çoxaldıqda səviyyə düşə bilər.",
      "Fokusu sabit saxlaya bilirsən, tapşırığa dərin qərq olursan. Bu, nəticəyönlü işdə böyük üstünlükdür.",
    ],
    a: [
      "25 dəqiqə fokus + 5 dəqiqə fasilə texnikasını sına, telefonu başqa otağa qoy.",
      "Fokus vaxtını gündəlik eyni saata təyin et ki, beyin vərdiş etsin.",
      "Dərin fokusdan sonra mütləq bədən hərəkəti ilə dincəl.",
    ],
  },
  selfcontrol: {
    name: "İmpuls nəzarəti",
    what: "ani reaksiyaları dayandırıb düşünərək hərəkət etmə bacarığını",
    d: [
      "Ani reaksiyalar bəzən düşünməni qabaqlayır. Hisslər güclü olanda 'əvvəl hərəkət, sonra düşünmək' meyli yarana bilər; bu, enerji və spontanlığın da tərəfidir.",
      "Əksər hallarda dayanıb düşünməyi bacarırsan; yalnız yorğun və ya emosional olanda impulslar güclənə bilər.",
      "Reaksiya verməzdən əvvəl dayanmağı bacarırsan. Bu, güclü özünü tənzimləmədir; amma həddindən artıq nəzarət hisslərin sıxılmasına çevrilə bilər.",
    ],
    a: [
      "'Dayan–Nəfəs al–Seç' qaydası: cavab verməzdən əvvəl 3 dərin nəfəs.",
      "Böyük qərarlardan əvvəl 24 saat gözləmək qaydası qoy.",
      "Nəzarət etdiyin hisslər üçün təhlükəsiz ifadə yolu (yazı, hərəkət, söhbət) tap.",
    ],
  },
  risk: {
    name: "Risk qəbulu",
    what: "naməlum nəticə qarşısında cəsarət və ehtiyatlılıq balansını",
    d: [
      "Riskə ehtiyatla yanaşırsan və itkini sevmirsən. Bu səni səhvlərdən qoruyur, amma bəzən yaxşı fürsətləri də qaçırmağa səbəb ola bilər.",
      "Risklə təhlükəsizlik arasında balanslısan: hesablanmış riskə gedə bilirsən.",
      "Cəsarətli və sınaqdan çəkinməyən tərəfin güclüdür; fürsətləri tez görürsən. Əsas sual: qazancdan əlavə, itkinin də hesabı aparılırmı?",
    ],
    a: [
      "Kiçik, geri qaytarıla bilən risklər götür; 'ən pis hal nədir?' sualını yaz və ölç.",
      "Böyük qərarlar üçün qazanc/itki cədvəli işlət.",
      "Hər risk üçün 'çıxış planı' hazırla və yalnız itirə biləcəyin qədərini qoy.",
    ],
  },
  patience: {
    name: "Səbr və planlama",
    what: "gələcək qazanc üçün ani mükafatdan imtina bacarığını",
    d: [
      "Ani mükafat sənə daha cəlbedici gəlir; 'indi' hissi güclüdür. Bu, həyat enerjisi də ola bilər, amma uzunmüddətli hədəflərdə dəstək sistemi tələb edir.",
      "Vəziyyətdən asılı olaraq həm gözləyə, həm anı yaşaya bilirsən.",
      "Uzunmüddətli faydanı ani zövqdən üstün tuta bilirsən. Planlaşdırma və ardıcıl inkişaf güclü tərəfindir; amma 'indi'dən zövq almağı da unutma.",
    ],
    a: [
      "Hədəfi gözlə görünən edin: vizual izləmə cədvəli və kiçik mükafatlar sistemi qur.",
      "Hər uzunmüddətli hədəflə yanaşı, həftəlik kiçik 'qeyd etmə' anı planla.",
      "Planlı olduğun qədər 'planlamadan yaşamaq' üçün də müəyyən vaxt ayır.",
    ],
  },
  trust: {
    name: "Etibar",
    what: "başqalarına etibar etmə və xəyanət sonrası yenidən etibar qurma meylini",
    d: [
      "Etibar vermək sənin üçün asan deyil; insanları əvvəl müşahidə edir, sonra yaxınlaşırsan. Bu çox vaxt keçmiş təcrübələrin qoruyucu izidir.",
      "Etibarı addım-addım verirsən. Bu, sağlam və balanslı yanaşmadır.",
      "İnsanlara asanlıqla etibar edirsən, açıq və səmimisən. Bu, yaxınlıq üçün güclü zəmindir; sərhədləri də eyni səmimiyyətlə qorumaq lazımdır.",
    ],
    a: [
      "Etibarı bir anda yox, 'kiçik test' addımları ilə qur; kiçik sirr paylaş, reaksiyaya bax.",
      "Etibarı davranışa görə dərəcələndir: söz yox, ardıcıl hərəkət.",
      "Açıqlıqla yanaşı, 'bunu hələ paylaşmıram' deməyi də bacar.",
    ],
  },
  closeness: {
    name: "Yaxınlıq və bağlılıq",
    what: "insanlarla emosional məsafəni və yaxın münasibətdə təhlükəsizlik hissini",
    d: [
      "Emosional məsafə saxlamağa və müstəqil qalmağa meyillisən. Yaxınlıq bəzən boğucu və ya risk kimi görünə bilər; bu, tez-tez özünü qorumaq üçün öyrənilmiş tərzdir.",
      "Yaxınlıq və müstəqillik arasında balans qura bilirsən. Bəzən məsafə, bəzən yaxınlıq istəyirsən.",
      "Yaxın münasibətlər sənin üçün əsas dəyərdir; bağlılıq sənə təhlükəsizlik verir. İtki və ya uzaqlaşma isə səni daha çox sarsıdır.",
    ],
    a: [
      "Yaxınlığı 'hər şey ya heç nə' kimi yox, dərəcələrlə qur: qısa görüş, ortaq fəaliyyət.",
      "Münasibətdə ehtiyaclarını nəzakətlə, amma açıq bildir.",
      "Bağlılığı yalnız bir-iki nəfərə yox, bir neçə dəstək dairəsinə yay.",
    ],
  },
  moral: {
    name: "Əxlaqi düşüncə",
    what: "ədalət, qayğı və qaydalar arasında qərar tərzini",
    d: [
      "Qərarlarında daha çox praktik və ya şəxsi təhlükəsizlik meyarlarına baxırsan. Qəti prinsiplərə nisbətən vəziyyətə uyğun hərəkət edirsən.",
      "Əxlaqi qərarlarda qayğı, qaydalar və nəticə arasında balans qurursan.",
      "Güclü daxili dəyərlərin var; ədalət və məsuliyyət hissi qərarlarını istiqamətləndirir. Bu, etibar yaradır, amma başqalarına qarşı sərt mühakimə riski də daşıyır.",
    ],
    a: [
      "Qərardan əvvəl 'bu, başqası üçün necə görünər?' sualını soruş.",
      "Qaydaların arxasındakı məqsədi anlamağa vaxt ayır.",
      "Dəyərlərini başqasından tələb etməzdən əvvəl onun niyyətini anlamağa çalış.",
    ],
  },
  stress: {
    name: "Gərginlik səviyyəsi (bu günkü vəziyyət)",
    what: "oyunlardakı seçimlərdə görünən cari daxili gərginliyi",
    d: [
      "Hazırkı daxili vəziyyətin nisbətən sakit görünür. Bu, resurslarını yeni şeylər üçün istifadə etmək üçün yaxşı fürsətdir.",
      "Orta səviyyədə gərginlik var. Gündəlik həyatın yükü hiss olunur, amma idarə oluna bilir.",
      "Seçimlərində gərginlik, yorğunluq və ya yığılmış yük izləri çoxdur. Bu, diqqətə, dincəlməyə və dəstəyə ehtiyacın olduğunu göstərir; zəiflik əlaməti deyil.",
    ],
    a: [
      "Sakit dövrü qoruyucu vərdişlərə (yuxu, hərəkət, ünsiyyət) çevir.",
      "Gündə 10 dəqiqəlik 'sıfır tələb' vaxtı: telefonsuz gəzinti və ya nəfəs məşqi.",
      "Yükü yazıya çevir, ən ağır iki məsələni seç və onlar üçün dəstək istə; lazım gələrsə mütəxəssisə müraciət et.",
    ],
  },
  resilience: {
    name: "Dayanıqlıq",
    what: "çətinlikdən sonra özünü toplamaq və yenidən yol tapmaq qabiliyyətini",
    d: [
      "Çətinliklərdə çox vaxt geri çəkilmə və ya tükənmə hiss edirsən. Dayanıqlıq xarakter xüsusiyyəti yox, bacarıqdır və dəstəklə möhkəmlənir.",
      "Çətinliklərdən sonra səni toparlayan resursların var; bəzən bu, vaxt və dəstək tələb edir.",
      "Çətinlik qarşısında yol tapmağa meyillisən; israrlısan və özünü toparlaya bilirsən. Başqalarına dəstək olduğun qədər özünə də dəstək ver.",
    ],
    a: [
      "Kiçik uğurları qeyd et; 'bu həftə nəyi bacardım?' siyahısı tut.",
      "Çətin anda köməkçi 3 insan və 3 fəaliyyət siyahısı hazırla.",
      "Güclü olmağın yorğunluğunu da tanı; dincəlmək dayanıqlığın bir hissəsidir.",
    ],
  },
  optimism: {
    name: "Gələcəyə baxış (ümid)",
    what: "gələcəyə ümidli və ya narahat baxışı",
    d: [
      "Gələcək barədə təşviş və qeyri-müəyyənlik hissi güclüdür. Bu, çox vaxt keçmiş çətinliklərin 'yenə pis ola bilər' ehtimalına hazırlıq kimi formalaşır.",
      "Gələcəyə həm ümid, həm ehtiyatla baxırsan; bu, realist mövqedir.",
      "Gələcəyə ümidlə baxırsan, imkanları görürsən. Bu, motivasiya mənbəyidir; planla dəstəkləndikdə daha da güclənir.",
    ],
    a: [
      "Hər axşam 'yaxşı keçən üç şey' yaz; beynin ümid dairəsi tədricən genişlənir.",
      "Narahatlıqları 'nəzarət edə bildiklərim' və 'edə bilmədiklərim' sütunlarına böl.",
      "Ümidi konkret addımla bağla: bu həftə atacağın bir kiçik addım.",
    ],
  },
  creativity: {
    name: "Yaradıcılıq",
    what: "orijinal obrazlar, ifadə və fərqli həll yolları üretmə meylini",
    d: [
      "Daha çox sınanmış, aydın və təhlükəsiz yolları seçirsən. Yaradıcılıq bacarığı məşqlə açılır; xüsusilə təhlükəsiz mühitdə.",
      "Yaradıcılığın balanslıdır; praktiklik və təxəyyülü birləşdirə bilirsən.",
      "Zəngin təxəyyül və ifadə gücün var. Rəngli, obrazlı və orijinal düşünürsən; bu, həm özünüifadə, həm də problem həllində böyük resursdur.",
    ],
    a: [
      "Hər gün 5 dəqiqə 'qaralama' rəsmi və ya sərbəst yazı et; mükəmməllik tələb olunmur.",
      "Bir məsələyə 3 fərqli həll yolu yaz, sonra seç.",
      "Yaradıcılığı hisslərini ifadə etmək üçün də işlət: rəsm, musiqi, hekayə.",
    ],
  },
};

export interface PastText { name: string; d: string; now: string; heal: string; kid: string }
export const PAST_TEXT: Record<PastTheme, PastText> = {
  loss: {
    name: "İtki və ayrılıq izləri",
    d: "Oyunlarda dayanmış saat, boş stul, tərk edilmiş ev kimi obrazlara meyl görünür. Bu, keçmişdə kiminsə (və ya nəyinsə) həyatdan çəkilməsi, uzaqlaşması və ya kədərin tam yaşanmaması ilə əlaqəli ola bilər.",
    now: "Bu gün: yaxınlaşdığın insanları itirmək qorxusu, ayrılıq mövzularında güclü reaksiya, bəzən 'bağlanmasam, itirməzdim' düşüncəsi.",
    heal: "Kədərə vaxt ver. Yaşanmamış hissləri yazı, məktub (göndərilməyən) və ya rəsmlə ifadə et. İtki haqqında etibar etdiyin insanla danışmaq yükü yüngülləşdirir.",
    kid: "Sevdiyin biri və ya bir şey səndən uzaqlaşıbsa, bunun üçün kədərlənmək normaldır. Bunu böyük biri ilə paylaşmaq çox kömək edir.",
  },
  pressure: {
    name: "Gözləntilər və təzyiq izləri",
    d: "Ağır kitablar, ağır çanta, səhvdə utanc və 'başqaları məndən nə gözləyir' düşüncəsi görünür. Bu, keçmişdə sevgi və ya qəbulun uğurla şərtləndiyi hissi ilə əlaqəli ola bilər.",
    now: "Bu gün: mükəmməlliyə can atma, səhvdən qorxu, tənqidə həssaslıq, uğur qazandıqda belə 'kifayət etmir' hissi.",
    heal: "Dəyərini nəticədən ayır. 'Mən nə edirəm' ilə 'mən kiməm' arasında fərq qoy. Hər gün bir işi qəsdən 'kifayət qədər yaxşı' səviyyədə bitir.",
    kid: "Səhv etmək hamının başına gəlir. Səni sevənlər nəticənə görə yox, sən olduğuna görə sevir.",
  },
  neglect: {
    name: "Emosional təklənmə izləri",
    d: "Boş fincan, kilidli qutu, 'heç nə hiss etmirəm' seçimləri və yaxın insanların uzaq yerləşdirilməsi kimi göstəricilər var. Bu, hisslərin kifayət qədər eşidilməməsi, gizlədilməsi və ya 'özün həll et' mühiti ilə əlaqəli ola bilər.",
    now: "Bu gün: hisslərini adlandırmaqda çətinlik, kömək istəməkdən çəkinmə, 'heç kimə yük olmaq istəmirəm' düşüncəsi, daxili boşluq anları.",
    heal: "Hisslərə söz tapmaq məşqi və hisslərinə maraqla yanaşan təhlükəsiz insanlarla ünsiyyət. Terapevtik söhbət bu mövzuda çox effektivdir.",
    kid: "Hisslərini başqasına göstərmək olar. Sevinc də, kədər də, hirs də deməyə dəyər.",
  },
  conflict: {
    name: "Ailədaxili/yaxın mühit gərginliyi izləri",
    d: "Üzü cızılmış şəkil, partlayış obrazları, evdə narahat hisslər və ağrı verən insanın hələ də yaxın görünməsi var. Bu, keçmişdə mübahisə, səs-küy və ya həll olunmamış münaqişə mühitinin izi ola bilər.",
    now: "Bu gün: yüksək səsə və ya gərginliyə həssaslıq, münaqişədən qaçma və ya əksinə sərt müdafiə, 'sakit mühit' ehtiyacı.",
    heal: "Münaqişə zamanı bədənində hiss etdiklərini tanı; sərhədlərini sakit şəkildə bildir. Təhlükəsiz mühit yaratmaq (ev, dostluq, iş) bərpanın əsasıdır.",
    kid: "Böyüklər mübahisə edəndə bu sənin günahın deyil. Təhlükəsiz hiss etmirsənsə, güvəndiyin böyüyə de.",
  },
  overprotect: {
    name: "Həddindən artıq qorunma / nəzarət izləri",
    d: "Qalxan, qala, hasarlı ev və geri qayıtma seçimləri qorunma ilə sərbəstlik arasında gərginliyi göstərir. Bu, keçmişdə 'sən bacarmazsan, mən edim' mühiti və ya təhlükədən həddindən artıq qoruma ilə əlaqəli ola bilər.",
    now: "Bu gün: qərar verməkdə ikilik, öz gücünə inamın zəifliyi, yeni vəziyyətdən çəkinmə, eyni zamanda müstəqillik istəyi.",
    heal: "Kiçik müstəqil qərarlarla öz bacarığına inamı yenidən qur. Səhvə icazə ver. Sevənlərə 'qayğına görə təşəkkür, amma bunu özüm bacarıram' demək məşqi.",
    kid: "Sən çox şeyi bacarırsan! Kiçik işləri özün etməyə cəhd etmək gücünü artırır.",
  },
  change: {
    name: "Köç / ani dəyişiklik izləri",
    d: "Yığılmış çamadan seçimi və dəyişikliklə bağlı obrazlar keçmişdə mühitin, məktəbin, evin və ya ailə quruluşunun dəyişməsini göstərə bilər. Bu cür təcrübələr aidiyyət hissinə təsir edir.",
    now: "Bu gün: yeni mühitə uyğunlaşmada çətinlik və ya əksinə həddindən artıq tez uyğunlaşma, 'heç yerə tam aid deyiləm' hissi, rutin pozulanda narahatlıq.",
    heal: "Daşınan 'sabit nöqtələr' yarat: rutin, əşya, ritual. Keçmiş yerlərə dair xatirələri qeyd et və yaşa.",
    kid: "Yeni yer ilk vaxt qəribə gəlir, amma tədricən tanış olur. Köhnə dostlarla əlaqəni saxlamaq olar.",
  },
  rejection: {
    name: "Qəbul olunmama / kənarda qalma izləri",
    d: "Maska, qapalı qapı, başqasının üzünü görmək və dostlarla birgə qorxu/utanc kimi göstəricilər var. Bu, keçmişdə yoldaşlar, sinif və ya mühit tərəfindən kənarda qalma, lağ və ya özün olmağa görə qəbul görməməklə bağlı ola bilər.",
    now: "Bu gün: 'məni necə qəbul edirlər?' narahatlığı, uyğunlaşmaq üçün 'maska taxmaq', sosial mühitdə gərginlik, tənqidə həssaslıq.",
    heal: "Qəbul olunma təcrübələrinə kiçik dairələrdə sahib ol. Özün olduğun yerləri çoxalt. Özünə qarşı daxili səsi şəfqətli sözlərlə dəyiş.",
    kid: "Hər kəs sənin dostun olmaya bilər, amma səninlə gözəl vaxt keçirəcək insanlar var. Sən olduğun kimi dəyərlisən.",
  },
  earlyresp: {
    name: "Erkən məsuliyyət yükü izləri",
    d: "Böyük adamın paltarı, ağır açar və qalxan obrazları uşaq yaşda 'güclü olmalı', 'başqalarını qorumalı' rolunun izi ola bilər. Bu, bəzən ailədə böyükləşməyə məcbur olan uşaqlarda görünür.",
    now: "Bu gün: başqalarının yükünü daşıma, həddindən artıq məsuliyyət, dincəlməkdə günahkarlıq, kömək istəməkdə çətinlik.",
    heal: "Hər kəsin məsuliyyətini paylamaq hüququ var. Öz ehtiyaclarını da siyahıya sal. Əylənmək və oynamaq üçün vaxt ayır.",
    kid: "Böyüklər işini böyüklər görməlidir. Sən də uşaqsan və oynamaq, dincəlmək hüququn var.",
  },
};

export interface FutureText { name: string; scenario: string; signs: string; prevent: string }
export const FUTURE_TEXT: Record<string, FutureText> = {
  burnout: {
    name: "Tükənmə və yorğunluq dövrü",
    scenario: "Yükün artdığı, 'yox' deyə bilmədiyin və ya özündən çox şey tələb etdiyin bir dövrdə yaranan iş/təhsil tükənməsi ehtimalı.",
    signs: "Yuxu pozulması, əvvəl sevdiyin şeylərdən zövq almamaq, baş ağrısı, daimi yorğunluq, əsəbilik.",
    prevent: "Həftəlik dincəlmə vaxtı təqvimə yaz. Üç aydan bir 'yük auditi': nələri azalda, bölüşdürə və ya dayandıra bilərsən?",
  },
  relation: {
    name: "Yaxın münasibətlərdə məsafə və ya qorunma",
    scenario: "Yaxınlaşma anında qaçma, alovlu başlayan və qəfil soyuyan münasibətlər və ya ehtiyaclarını deməməkdən yaranan sessiz uzaqlaşma.",
    signs: "'Mənə heç kim lazım deyil' düşüncəsi, mesajlara cavabı gecikdirmə, mübahisədə susmaq, yaxınlaşanda qəfil qıcıq.",
    prevent: "Ehtiyacı 'mən-dili' ilə ifadə et ('Mən belə hiss edirəm...'). Yaxınlıq üçün kiçik addımlar planla və münasibətdə tempi birgə müəyyən et.",
  },
  indecision: {
    name: "Qərarsızlıq və seçim yorğunluğu",
    scenario: "Karyera, təhsil və ya münasibətdə böyük seçimlərdə uzun müddət tərəddüd etmək, qərarı başqasına buraxmaq və ya çox gec qərar vermək.",
    signs: "Eyni mövzunu dəfələrlə fikirləşmək, 'yanlış seçim edərəm' qorxusu, qərarı qeyri-müəyyən vaxta təxirə salmaq.",
    prevent: "Qərar üçün son tarix qoy. Ölçülər siyahısı (3 əsas meyar) hazırla. Qərarın geri qaytarıla biləcəyini sına.",
  },
  impulsive: {
    name: "Tələsik qərar və risk dövrləri",
    scenario: "Emosional anda maliyyə, münasibət və ya iş qərarlarını tələsik vermək; sonra peşmanlıq hissi.",
    signs: "'İndi etməsəm, itirərəm' hissi, yatmamış gecədə böyük qərar, planın qısa olması.",
    prevent: "24 saatlıq gözləmə qaydası. Böyük xərc/qərar üçün etibar etdiyin biri ilə məsləhət. Hissin intensivliyini 1–10 ölç, 7-dən yuxarıda gözlə.",
  },
  isolation: {
    name: "Tənhalıq və sosial geri çəkilmə",
    scenario: "Yorğunluq və ya incimə dövründə insanlardan tədricən uzaqlaşıb özünə qapanma; sonradan 'qaytarmaq' çətinləşir.",
    signs: "Dəvətləri rədd etmə, telefonda uzun vaxt, 'heç kimə maraqlı deyiləm' düşüncəsi, gecə fikirləri.",
    prevent: "Ən azı iki sabit sosial vərdiş (həftəlik görüş, klub, idman). Ən çətin anda 'bir nəfərə bir mesaj' qaydası.",
  },
  change: {
    name: "Böyük dəyişikliklərə uyğunlaşma çətinliyi",
    scenario: "Köç, iş/məktəb dəyişikliyi, itki və ya yeni həyat mərhələsi zamanı qeyri-sabitlik hissi və geri çəkilmə.",
    signs: "Ətraf dəyişəndə yuxu və iştah pozulması, köhnəyə nostalji, qərarsızlıq, qıcıqlanma.",
    prevent: "Dəyişikliyi mərhələlərə böl, sabit nöqtələr saxla (rutin, əşya, insan). Dəyişiklikdən əvvəl 'nə itirirəm, nə qazanıram' siyahısı.",
  },
  selfworth: {
    name: "Tənqid və özünü dəyərsizləşdirmə dövrləri",
    scenario: "Rəhbərdən, ailədən və ya sosial mühitdən gələn tənqid və ya uğursuzluq ardından özünə qarşı sərt daxili səs.",
    signs: "'Mən kifayət etmirəm' düşüncəsi, müqayisə, xəta sonrası uzun müddətli utanc, kömək istəməmək.",
    prevent: "Daxili səsi 'dostuna deyərdim?' filtri ilə yoxla. Uğurlarının sənədini saxla. Şəfqətli özünə yanaşma məşqləri.",
  },
  conflict: {
    name: "Qarşıdurma və qıcıq partlayışları",
    scenario: "Uzun müddət yığılan hisslərin gözlənilməz məqamda partlaması və ya münaqişədə sərt reaksiya vermək.",
    signs: "Yığılan qıcıq, bədəndə gərginlik, 'son damla' anları, sonra peşmanlıq.",
    prevent: "Hissləri kiçik dozalarla və erkən deməyi məşq et. Hirs yüksələndə fasilə ('15 dəqiqə sonra davam edək') qaydası.",
  },
};

export interface MatrixText { n: string; s: string; sh: string; l: string }
export const MATRIX_TEXT: Record<number, MatrixText> = {
  1: { n: "Öncül ruh", s: "təşəbbüskarlıq, öz yolunu açmaq istəyi, qərarlılıq", sh: "inadkarlıq və hər şeyi təkbaşına etmək meyli", l: "başqalarının fikrini eşidib əməkdaşlıq etməyi" },
  2: { n: "Həssas tərəfdaş", s: "intuisiya, diplomatiya, incə duyğular", sh: "qərarsızlıq və razılaşmaq naminə özünü unutmaq", l: "sərhəd qoymağı və öz ehtiyacını deməyi" },
  3: { n: "Yaradıcı ifadəçi", s: "ifadə gücü, yaradıcılıq, ünsiyyət enerjisi", sh: "dağınıqlıq və işi yarımçıq buraxmaq meyli", l: "davamlılığı və işi sona çatdırmağı" },
  4: { n: "Qurucu", s: "sabitlik, nizam, etibarlılıq", sh: "sərtlik və nəzarət ehtiyacı", l: "çevikliyi və gözlənilməzliyə açıq olmağı" },
  5: { n: "Axtarışçı", s: "azadlıq, öyrənmə həvəsi, uyğunlaşma", sh: "tez darıxma və öhdəlikdən qaçma", l: "bağlılığı və dərinləşməyi" },
  6: { n: "Qayğıkeş", s: "məsuliyyət, isti münasibət, ailəyə bağlılıq", sh: "başqalarını özündən üstün tutub tükənmək", l: "qayğını qəbul etməyi və özünə baxmağı" },
  7: { n: "Dərin düşünən", s: "analitik zəka, dərinlik, müstəqil düşüncə", sh: "qapanma və həddindən artıq şübhə", l: "etibar etməyi və düşüncələri paylaşmağı" },
  8: { n: "İradə sahibi", s: "hədəfyönlülük, güc, təşkilatçılıq", sh: "nəzarət və iş yükünə qərq olma", l: "yumşaqlığı, güvənməyi və paylaşmağı" },
  9: { n: "Müdrik köməkçi", s: "empatiya, geniş baxış, insanlara dəstək", sh: "özünü qurban vermək, kədərə qapılmaq", l: "buraxmağı və hər kəsi xilas etməyə çalışmamağı" },
  10: { n: "Dönüş ustası", s: "uyğunlaşma, fürsət görmək, çeviklik", sh: "qeyri-sabitlik və 'şansa' arxalanmaq", l: "plan qurmağı və ardıcıl addımlamağı" },
  11: { n: "Ədalət carçısı", s: "ədalət hissi, dürüstlük, güclü daxili kompas", sh: "sərt mühakimə və mükəmməl ədalət tələbi", l: "bağışlamağı və qeyri-mükəmməllik qəbulunu" },
  12: { n: "Fərqli baxış sahibi", s: "orijinal baxış bucağı, fədakarlıq, dərin anlayış", sh: "özünü qurban rolunda görmək və gözləmə mövqeyi", l: "fəal seçim etməyi və gözləməyi dayandırmağı" },
  13: { n: "Yenilənmə gücü", s: "köhnəni buraxıb yenidən başlamaq, dəyişim cəsarəti", sh: "itki qorxusu və dəyişikliyə müqavimət", l: "buraxmağı və başlanğıcların normal olduğunu qəbul etməyi" },
  14: { n: "Tarazlıq ustası", s: "ılımlılıq, uyğunlaşma, sakit enerji", sh: "hisslərini içində saxlamaq, həddindən artıq ehtiyat", l: "səbri və öz hisslərini göstərməyi" },
  15: { n: "Cazibə sahibi", s: "xarizma, güclü istək və enerji, həyat həvəsi", sh: "asılılıq meyli və nəzarəti itirmək", l: "sərhəd qoymağı və istəkləri şüurlu idarə etməyi" },
  16: { n: "Sarsıntıdan güc alan", s: "çətinliklərdən böyümək, qəfil dəyişikliklərdə dayanıqlılıq", sh: "ani böhranlar və həddindən artıq özünə arxalanma", l: "təvazökarlığı və hazırlıq görməyi" },
  17: { n: "Ümid işığı", s: "ilham, estetik zövq, inam və ümid", sh: "gerçəklikdən qaçan xəyalpərəstlik", l: "xəyalı addımlara çevirməyi" },
  18: { n: "Dərin hiss sahibi", s: "güclü intuisiya, təxəyyül, həssas duyum", sh: "qorxu, çaşqınlıq və gizli narahatlıq", l: "təcrübəyə və faktlara da güvənməyi" },
  19: { n: "Parlaq enerji", s: "optimizm, liderlik, canlılıq", sh: "diqqət mərkəzində olmaq istəyi və öz tərəfinə çəkmək", l: "paylaşmağı və kölgədə dayanmağı" },
  20: { n: "İkinci imkan çağırışı", s: "keçmişi qiymətləndirmək, yenidən doğuş enerjisi", sh: "özünü ağır mühakimə etmək", l: "özünü bağışlamağı və yeni səhifə açmağı" },
  21: { n: "Tamamlayıcı", s: "geniş dünyagörüşü, ünsiyyət, ahəngdar enerji", sh: "rahat zonada qalmaq və cəsarət etməmək", l: "sərhədləri aşmağı və cəsarətli addım atmağı" },
  22: { n: "Sərbəst ruh", s: "saf maraq, sərbəstlik, uşaqlıq oyunbazlığı", sh: "ehtiyatsızlıq və öhdəlikdən yayınma", l: "öhdəlik götürməyi və gündəlik məsuliyyəti" },
};

export const COLOR_PAGE_NOTE =
  "Rəng, forma və rəsm kimi proyektiv oyunlar tək başına qəti nəticə vermir; onlar digər oyunlarla üst-üstə düşəndə mənalıdır. Aşağıdakılar fərziyyə və söhbət mövzularıdır.";

export const WORLD = [
  { g: "Rənglər Dünyası", m: "Lüscher rəng testi və rəng psixologiyası", o: "İsveçrə / Avropa", w: "Rəng sıralaması ilə emosional ehtiyacların və gərginliyin təxmini təsviri." },
  { g: "Xəyal Ləkələri", m: "Rorschach mürəkkəb ləkələri (proyektiv metod)", o: "İsveçrə", w: "Qeyri-müəyyən formalarda görülən obrazlar daxili qorxu, maraq və münasibət tərzini əks etdirə bilər." },
  { g: "Ev · Ağac · Yol", m: "House-Tree-Person rəsm testi", o: "ABŞ", w: "Sərbəst rəsmdə yer, ölçü, rəng və cizgi üslubu özünüqavrama və enerji barədə ipucu verir; sözsüz ifadə üçün xüsusilə dəyərlidir." },
  { g: "Zaman Otaqları", m: "Zaman perspektivi tədqiqatları (Zimbardo) və narrativ yanaşma", o: "ABŞ / Avropa", w: "İnsanın keçmişə, bu günə və gələcəyə münasibəti rifah və qərar vermə ilə əlaqəlidir." },
  { g: "Sehrli Meşə", m: "Rəhbərlik edilən təxəyyül (Katathym imaginativ psixoterapiya)", o: "Almaniya", w: "Təxəyyül səyahəti daxili obrazlar və münaqişə həlli tərzini üzə çıxarır." },
  { g: "Yaxınlıq Dairələri", m: "Konvoy modeli (Kahn & Antonucci) və Ailə Sistemi Testi (FAST)", o: "ABŞ / İsveçrə", w: "Yaxın insanların məsafəsi bağlanma və ailə dinamikası haqqında vizual xəritə qurur." },
  { g: "Emosiya Kartları", m: "Plutchik emosiya çarxı və affekt adlandırma tədqiqatları", o: "ABŞ", w: "Hissi adlandırmaq tənzimləməyi yaxşılaşdırır; uyuşma və qaçınma izləri görünür." },
  { g: "Məntiq Zənciri", m: "Raven Mütərəqqi Tapşırıqları (adaptiv çətinlik)", o: "Böyük Britaniya", w: "Dil və mədəniyyətdən asılı olmayan abstrakt məntiq ölçülür." },
  { g: "İşıq Yaddaşı", m: "Corsi blok tapşırığı", o: "İtaliya / Kanada", w: "Məkan işçi yaddaşını ölçmək üçün dünyada geniş istifadə olunur." },
  { g: "Ulduz tut, bombaya toxunma", m: "Go/No-Go tapşırığı", o: "Niderland (Donders) / Neyropsixologiya", w: "Diqqət və impulsun dayandırılması tədqiqatlarında standart metoddur." },
  { g: "Sehrli Balon", m: "Balloon Analogue Risk Task (BART)", o: "ABŞ", w: "Risk qəbulunun real davranış testi; həyatdakı risk meylləri ilə əlaqəlidir." },
  { g: "İndi, yoxsa sonra?", m: "Marshmallow təcrübəsi və gecikmiş mükafat tədqiqatları (Mischel)", o: "ABŞ (Stanford)", w: "Gözləmə və özünü idarə etmə bacarığı uzunmüddətli planlaşdırma ilə əlaqələndirilir." },
  { g: "Etibar Oyunu", m: "Etibar oyunu və Ultimatum oyunu (davranış iqtisadiyyatı)", o: "ABŞ / Almaniya", w: "Etibar, xəyanətə reaksiya və ədalət hissi real seçimlərdə görünür." },
  { g: "Çətin Seçimlər", m: "Kohlberg əxlaqi inkişaf mərhələləri, Heinz dilemması, Trolley problemi", o: "ABŞ / Böyük Britaniya", w: "Əxlaqi qərarlar qayğı, qayda və nəticə meyarları üzrə təhlil olunur." },
  { g: "Sürətli Seçimlər", m: "Böyük Beşlik (Big Five/OCEAN) modeli", o: "ABŞ — Costa, McCrae, Goldberg", w: "Elmi baxımdan ən geniş istifadə olunan şəxsiyyət modelidir." },
];

export const STAGE_TEXT: Record<string, { name: string; theory: string; note: string }> = {
  "7-9": { name: "Bacarıq və öyrənmə mərhələsi", theory: "Erikson modelinə görə bu yaşda uşaq 'bacarıram' hissini qurur; tənqid və müqayisə bu hissi zəiflədə bilər.", note: "Hesabat valideyn/mütəxəssislə birlikdə oxunmalıdır. Nəticələr 'xarakter hökmü' deyil, indiki inkişaf mərhələsinin şəklidir." },
  "10-12": { name: "Bacarıq və aidiyyət mərhələsi", theory: "Bu yaşda dostluq, məktəb uğuru və 'mən başqalarına nisbətən necəyəm?' sualı önə çıxır.", note: "Hesabat valideyn/mütəxəssislə oxunmalı, təzyiqsiz və təşviq dili ilə müzakirə edilməlidir." },
  "13-17": { name: "Kimlik axtarışı mərhələsi", theory: "Erikson modelinə görə yeniyetməlik kimlik və rol axtarışı dövrüdür; dəyişkən nəticələr normaldır.", note: "Nəticələr dəyişə bilər; yenidən yoxlama 3–6 aydan sonra daha dolğun mənzərə verir." },
  "18+": { name: "Yetkin həyat və münasibət mərhələsi", theory: "Yetkin yaşda yaxınlıq, peşə, məna və məsuliyyət tarazlığı əsas mövzulardır.", note: "Nəticələr dəyişdirilə bilər; vərdişlər və münasibətlər dəyişdikcə profil də dəyişir." },
};
