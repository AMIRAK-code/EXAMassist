import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '../official-links';

/**
 * Birincil CISIA CEnT-S merkezi (/tr/exams/cisia-cent-s).
 */

const centSHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Üç hızlı CEnT-S örnek sorusu',
      introMd:
        'Matematik, metin ve veri akıl yürütme ile Kimyadan birer orijinal soru — beş seçenekli, biri doğru, hesap makinesi yok, +1 / 0 / −0.25 puanlama. Altı bölümün tümünden altı örnek soru daha [CEnT-S örnek sorular kılavuzumuzda](/guides/cent-s-sample-questions) bulunmaktadır.',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Yabancı kökler içermeyen bir logaritmik denklemi çözme',
          topic: 'Matematik: üstel ve logaritmik ifadeler',
          stemMd: '$\\log_3(x + 2) + \\log_3(x - 4) = 3$ denkleminin kaç gerçel (reel) çözümü vardır?',
          options: [
            { id: 'A', text: '$0$', note: '$4$\'ten büyük bir gerçel kök mevcuttur ($x = 7$), bu nedenle denklem tutarsız değildir.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: '$(x + 2)(x - 4) = 27$ denkleminin her iki kökünü ($x = 7$ ve $x = -5$) sayar, $\\log_3(x - 4)$ ifadesinin $x > 4$ gerektirdiğini unutur.' },
            { id: 'D', text: '$3$', note: 'Sağ taraftaki $3$ sayısını çözüm sayısı ile karıştırır; ikinci dereceden bir denklemin en fazla iki kökü vardır.' },
            { id: 'E', text: 'Sonsuz sayıda', note: 'Denklem bir aralık boyunca değil, yalnızca izole köklerde cebirsel bir özdeşliktir.' },
          ],
          answer: 'B',
          workingMd: `Önce tanım kümesi koşulunu yazın: her iki argüman da pozitif olmalıdır, yani $x + 2 > 0$ ve $x - 4 > 0$, bu da birlikte $x > 4$ olmasını gerektirir.

$x > 4$ için, $\\log_3 A + \\log_3 B = \\log_3(AB)$ kuralını kullanarak logaritma ifadelerini birleştirin:

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Parantezleri açın ve çarpanlara ayırın:

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

Cebirsel kökler olan $x = 7$ ve $x = -5$ arasından yalnızca $x = 7$ koşulu $x > 4$ eşitsizliğini sağlar (kontrol: $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). Bu nedenle **1** gerçel çözüm vardır.`,
          lesson: 'Logaritmaları birleştirmeden önce tanım kümesi eşitsizliğini yazın: $\\log(A) + \\log(B)$ ifadesini $\\log(AB)$ olarak birleştirmek, $A$ ve $B$\'nin her ikisinin de negatif olduğu yerlerde tanım kümesini genişletir.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Bir tabloda yüzdeleri ham toplamlarla karşılaştırma',
          topic: 'Metin ve veri akıl yürütme: veri yorumlama',
          stimulusMd: `| Kampüs | Başvuran | Kabul Alan | Kayıt Yaptıran |
| --- | ---: | ---: | ---: |
| Kuzey | 800 | 200 | 150 |
| Merkez | 500 | 150 | 120 |
| Liman | 400 | 160 | 104 |`,
          stemMd:
            'Tablo, bir dönemdeki üç kampüsteki başvuruları, kabul tekliflerini ve gerçek kayıtları göstermektedir. Kayıt yaptıran her öğrenci bir kabul teklifine sahipti. Hangi kampüs en yüksek **verim oranına** (kabul edilen öğrencilerin yüzdesi olarak kayıt yaptıran öğrenciler) sahiptir?',
          options: [
            { id: 'A', text: 'Kuzey, %75', note: 'Kuzey\'in verimi $150 / 200 = 75\\%$ olup, Merkez\'in %80\'lik oranından ($120 / 150$) düşüktür. Kuzey yalnızca en yüksek kayıtlı öğrenci sayısına sahiptir.' },
            { id: 'B', text: 'Merkez, %80', note: '' },
            { id: 'C', text: 'Liman, %65', note: 'Liman en yüksek kabul oranına ($160 / 400 = 40\\%$) sahiptir, en yüksek verim oranına ($104 / 160 = 65\\%$) değil.' },
            { id: 'D', text: 'Merkez, %24', note: '$120 / 500 = 24\\%$ oranı, kayıt yaptıran öğrencileri kabul edilenlere değil toplam başvuranlara böler.' },
            { id: 'E', text: 'Kuzey ve Merkez %75 ile eşit', note: 'Merkez\'in oranı $120 / 150 = 4 / 5 = 80\\%$ olup %75 değildir.' },
          ],
          answer: 'B',
          workingMd: `Soru gövdesi verim oranını **kayıt yaptıran $\\div$ kabul alan** olarak tanımlar:

- **Kuzey:** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Merkez:** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Liman:** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Merkez, **%80** ile en yüksek verim oranına sahiptir.`,
          lesson: 'Bölme işlemini yapmadan önce soru gövdesinde belirtilen tam paydayı daire içine alın: tablo çeldiricileri neredeyse her zaman doğru kampüsü yanlış payda veya en yüksek ham sayıyla eşleştirir.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Güçlü bir monoprotik asidi seyreltme',
          topic: 'Kimya: çözeltiler, asitler, bazlar ve pH',
          stemMd:
            '$25\\,^\\circ\\mathrm{C}$ sıcaklıkta, $\\mathrm{pH} = 2$ olan $10\\,\\mathrm{mL}$ sulu $\\mathrm{HCl}$ çözeltisi saf suyla $1.0\\,\\mathrm{L}$ son hacme seyreltilmiştir. Elde edilen çözeltinin $\\mathrm{pH}$ değeri nedir?',
          options: [
            { id: 'A', text: '$3$', note: '$\\mathrm{pH}$ değerinde $1$ birimlik artış $10$ katlı seyreltmeye ($10\\,\\mathrm{mL}$\'den $100\\,\\mathrm{mL}$\'ye) karşılık gelir, $1.0\\,\\mathrm{L}$\'ye $100$ katlı seyreltmeye değil.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: '$10\\,\\mathrm{mL}$\'nin $10\\,\\mathrm{L}$\'ye seyreltilmesini gerektirecek $1000$ katlı bir seyreltmeye ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$) karşılık gelir.' },
            { id: 'D', text: '$6$', note: '$2$ yerine $4$ birim ekler; $1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$, $10{,}000 \\times 10\\,\\mathrm{mL}$ değil $100 \\times 10\\,\\mathrm{mL}$\'dir.' },
            { id: 'E', text: '$0.02$', note: '$\\mathrm{pH}$ sayısının kendisini $100$\'e böler; seyreltme $[\\mathrm{H^+}]$ molar derişimini ölçeklendirirken, $\\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}]$ toplamsal olarak kaydırır.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ güçlü bir monoprotik asittir, bu nedenle $\\mathrm{pH} = 2$ iken $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$ olur.

Her iki hacmi de aynı birime dönüştürün: $V_1 = 10\\,\\mathrm{mL}$ ve $V_2 = 1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$. Seyreltme faktörü $\\frac{1000}{10} = 100$\'dür:

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

$10^{-4}\\,\\mathrm{M}$ değeri suyun otoiyonizasyonunun ($10^{-7}\\,\\mathrm{M}$) hâlâ iki kat büyüklük mertebesi üzerinde olduğundan, $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$ olur.`,
          lesson: 'Güçlü bir asidin her $10$ kat seyreltilmesi $\\mathrm{pH}$ değerini $1$ birim artırır (nihai derişim $10^{-7}\\,\\mathrm{M}$\'nin oldukça üzerinde kaldığı sürece). Onluk kuvvetleri saymadan önce mililitre ve litreleri dönüştürün.',
        },
      ],
    },
  ],
  afterMd: `## Bu örnekler hakkında

UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından bu kılavuz için yazılmış ve incelenmiş olup 1 Aralık 2026 tarihinde yayımlanmıştır. Bunlar orijinal öğretim sorularıdır; hiçbir zaman gerçek CISIA soruları değildir ve canlı soru bankasından hariç tutulmuştur, böylece bunları okumak süreli oturumların hiçbirini tehlikeye atmaz. Altı CEnT-S bölümünün tümünden birer çözümlü örnek için [çözümlü yanıtlarıyla CEnT-S örnek soruları](/guides/cent-s-sample-questions) sayfasını açın.`,
};

export const centSTr: HubContent = {
  headline: 'CISIA CEnT-S hazırlığı: 2026/27 formatı, ücretsiz kurs, 70 sayfalık slayt seti ve 500+ soru',
  metaTitle: 'CISIA CEnT-S Hazırlık: Ücretsiz Kurs, 70 Slayt ve Test',
  metaDescription:
    'CISIA CEnT-S sınav hazırlığı (2026/27): ücretsiz etkileşimli kurs, 70 sayfalık slayt seti, 500+ soru, 65 soruluk deneme simülasyonu ve müfredat.',
  translationNote: {
    title: 'İnceleme bekleyen çeviri',
    bodyMd: 'Bu sayfa UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından İngilizce aslından Türkçeye uyarlanmıştır. Dil veya içerik hatası fark ederseniz [bize yazın](/tr/about/support). Tereddüt hâlinde sınav kurumunun resmî kaynakları esas alınır.',
  },
  leadMd: `**CEnT-S (*CISIA English Test – Sciences*), İtalyan devlet üniversitelerindeki İngilizce eğitim veren lisans ve tek devreli programlar için CISIA'nın birleştirilmiş İngilizce giriş sınavıdır.** İngilizce TOLC-I, İngilizce TOLC-E ve İngilizce TOLC-F sınavlarının yerini almak üzere Kasım 2025'te tanıtılan 2026/27 CEnT-S; Okuduğunu anlama (30 dakikada 10), Matematik (30 dakikada 15), Metin ve veri akıl yürütme (30 dakikada 15), Biyoloji (20 dakikada 10), Kimya (20 dakikada 10) ve Fizik (10 dakikada 5) olmak üzere **140 dakikada ayrı ayrı zamanlanan altı bölümde 65 beş seçenekli sorudan** oluşur ve **hesap makinesine izin verilmez**.

Ham puanlama doğru yanıt için **+1**, yanıtlanmamış soru için **0** ve yanlış yanıt için **−0.25** verir; her makro dönemin sonunda CISIA ayrıca test formu zorluğuna göre ayarlanmış **normalize edilmiş bir puan** yayımlar ve her üniversite kendi lisans programına uyan bölümleri ağırlıklandırır. [Ücretsiz etkileşimli CEnT-S kursumuzla](/courses/cent-s) hemen başlayın, eşleşen [70 sayfalık CEnT-S kurs slayt setini](/courses/cent-s/slides) inceleyin, [altı bölümün tümü için çözümlü örnek soruları](/guides/cent-s-sample-questions) okuyun veya ücretsiz 12 soruluk teşhis testini çözün.`,
  status: {
    heading: '2026/27 CEnT-S döngüsü: CISIA tarafından onaylanan makro dönemler, modlar ve kurallar',
    checkedOn: '2026-12-01',
    bodyMd: `**CISIA'nın CEnT-S sayfalarında ve resmî yönetmeliğinde ilk elden teyit edilmiştir**

- **Uygulama döngüsü:** CISIA'nın Ekim 2026 Değişiklikleri kapsamında **1 Kasım 2026 - 31 Ekim 2027** ([yapı ve müfredat](${CISIA_CENT_S_STRUCTURE})).
- **Beş makro dönem ve normalize puan yayımlanma tarihleri** ([CEnT Kuralları PDF](${CISIA_CENT_RULES_PDF}), Madde 1.4 ve 2):
  1. **Kasım – Aralık – Ocak** → en geç **29 Ocak**'ta yayımlanan normalize puan
  2. **Şubat – Mart** → en geç **31 Mart**'ta yayımlanan normalize puan
  3. **Nisan – Mayıs** → en geç **31 Mayıs**'ta yayımlanan normalize puan
  4. **Haziran – Temmuz** → en geç **30 Temmuz**'da yayımlanan normalize puan
  5. **Ağustos – Eylül** → en geç **17 Eylül**'de yayımlanan normalize puan
- **Makro dönem başına bir deneme ve €55 ücret:** İade edilmeyen **€55** başvuru ücreti karşılığında, herhangi bir üniversite ve sunum modunda CEnT-S sınavına **makro dönem başına en fazla bir kez** girebilirsiniz ([CEnT kuralları](${CISIA_CENT_RULES})).
- **İki sunum formatı:** Üniversite bilgisayar laboratuvarlarında **CEnT@UNI** ve Webex sanal odası üzerinden dizüstü bilgisayar ile yaklaşık $45^\\circ$ açıyla arkanıza yerleştirilmiş çalışma masanızı, ellerinizi, ekran kenarınızı ve kapalı oda kapınızı gösteren bir mobil cihaz kamerası kullanılarak uzaktan **CEnT@HOME**. Üniversitenizin başvuru çağrısını (*bando*) her zaman kontrol edin: **Politecnico di Torino** da dahil olmak üzere bazı kurumlar 2027/28'den itibaren **yalnızca CEnT@UNI (yüz yüze)** kabul etmektedir.
- **Ham ve normalize puan:** Sınavınızın sonunda bölümlere göre ham sayılarınızı hemen görürsünüz; ardından CISIA makro dönemin sonunda her bölüm için bir makro dönem düzeltme faktörü $(N_{\\text{section}} - \\sum \\text{item ease coefficients})$ ekler ([CEnT-S normalizasyonu nasıl çalışır](/guides/cent-s-normalised-score-and-macro-periods)).`,
  },
  routes: {
    heading: 'Hangi üniversiteler ve programlar CEnT-S kullanır (ve ne zaman bunun yerine TOLC veya IMAT gereklidir)',
    bodyMd: `CISIA'nın [katılımcı üniversiteler sayfası](${CISIA_CENT_S_UNIVERSITIES}) (1 Aralık 2026 tarihinde doğrulandı) 2026/27 başvuruları için CEnT-S kullanan **19 İtalyan devlet üniversitesini** listelemektedir — **Politecnico di Milano, Roma Sapienza Üniversitesi, Padova Üniversitesi, Milano Üniversitesi (La Statale), Milano-Bicocca, Pisa, Trento, Floransa, Pavia, Bozen-Bolzano Serbest Üniversitesi, Campania Luigi Vanvitelli, Brescia, Messina, Perugia, Trieste, Udine, Chieti-Pescara, Cassino ve Teramo** — ayrıca **Politecnico di Torino** **2027/28** uluslararası öğrenci alımından itibaren katılmaktadır ([PoliTo geçiş kılavuzu](/exams/politecnico-di-torino-til)).

- **İngilizce eğitim veren Mühendislik, Bilgisayar Bilimleri, Bilimler, Ekonomi, Eczacılık, Biyoloji ve Psikoloji:** Programın *bando* belgesinde **CEnT-S** gerektirip gerektirmediğini, hangi bölümleri ağırlıklandırdığını (birçok mühendislik ve ekonomi alanı Matematik ve Akıl Yürütmeye ağırlık verirken Biyoloji/Kimyaya sıfır ağırlık verir, buna karşın eczacılık ve yaşam bilimleri alanları Biyoloji ve Kimyaya ağırlık verir) ve **CEnT@UNI** yanında **CEnT@HOME** sınavının kabul edilip edilmediğini kontrol edin.
- **Devlet üniversitelerinde İngilizce eğitim veren Tıp, Diş Hekimliği ve Veterinerlik:** Bu dereceler CEnT-S kullanmaz; ulusal **IMAT** sınavı ile öğrenci kabul ederler (100 dakikada 60 soru, +1.5 / 0 / −0.4). [IMAT merkezimiz](/tr/exams/imat) ve [ücretsiz IMAT kursumuz](/courses/imat) üzerinden hazırlanın.
- **İtalyanca eğitim veren lisans dereceleri:** İtalyanca programlar CISIA'nın İtalyanca **TOLC-I, TOLC-E ve TOLC-F** sınavlarını kullanmaya devam etmektedir. [CISIA TOLC merkezimiz](/exams/cisia-tolc) üzerinden hazırlanın.`,
  },
  samples: {
    id: 'samples',
    heading: 'Çözümlü CEnT-S örnek soruları',
    introMd:
      'Adım adım çözümü ve çeldirici analizini açmadan önce, hesap makinesi olmadan her beş seçenekli soruyu deneyin.',
    set: centSHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'CEnT-S sınavına nasıl hazırlanılır: sekiz haftalık bir plan',
    bodyMd: `**Sıfırıncı adım: Çalışmadan önce hedef üniversitenizin *bando* belgesini okuyun.** Matematik (15 soru) ve Metin ve veri akıl yürütme (15 soru) birlikte **65 sorunun 30'unu (%46) oluşturur** ve Okuduğunu anlama **10 soru daha ekler (bu üç bölümde %62)**. Derece puanlama formülünüzün çalışma saatlerinizle uyuşması için programınızın Biyoloji (10), Kimya (10) ve Fizik (5) derslerini nasıl ağırlıklandırdığını teyit edin. Hiçbir deneme puanı CISIA'nın kohort normalize puanını öngöremez.

1. **1–2. Hafta: Temel nicel ve akıl yürütme temelleri (süresiz).** [Ücretsiz etkileşimli CEnT-S kursumuzun](/courses/cent-s) 1., 3. ve 4. Ünitelerini tamamlayın, [70 sayfalık CEnT-S slayt setinin](/courses/cent-s/slides) 1–40 numaralı slaytlarını gözden geçirin ve yalnızca kağıt ve kalemle [Matematik](/tr/practice/cent-s?domain=cents-mathematics) ile [Metin ve veri akıl yürütme](/tr/practice/cent-s?domain=cents-reasoning-data) konularında süresiz soru setleri çözün.
2. **3–4. Hafta: Okuduğunu anlama ve üç fen bilimleri dersi.** [CEnT-S kursunun](/courses/cent-s) 2., 5., 6. ve 7. Ünitelerini ([slayt setinin](/courses/cent-s/slides) 41–70 numaralı slaytları) çalışın, ardından *bando* belgenizin en çok ağırlık verdiği bilim dallarına öncelik vererek [Okuduğunu anlama](/tr/practice/cent-s?domain=cents-reading), [Biyoloji](/tr/practice/cent-s?domain=cents-biology), [Kimya](/tr/practice/cent-s?domain=cents-chemistry) ve [Fizik](/tr/practice/cent-s?domain=cents-physics) alanlarında pratik yapın.
3. **5–6. Hafta: Bireysel zamanlanmış bölümler (katı bölüm süreleri).** Tekli zamanlanmış bölümleri çözün (Okuma, Matematik ve Akıl Yürütme için 30 dk; Biyoloji ve Kimya için 20 dk; Fizik için 10 dk). Kullanılmayan dakikalar asla bir sonraki bölüme aktarılmadığından, her bölümde iki geçişli bir ritim uygulayın: önce net 90 saniyelik soruları yapın, çok adımlı hesaplamaları kalan dakikalar için işaretleyin ve en az bir seçeneği elediğinizde yanıt verin ([tahmin ve normalizasyon kılavuzu](/guides/cent-s-normalised-score-and-macro-periods)).
4. **7–8. Hafta: Tam 65 soruluk, 140 dakikalık simülasyonlar ve hata incelemesi.** Gerçek masa kuralları altında (boş kağıt + kalem, sıfır hesap makinesi) tek bir 140 dakikalık oturumda iki veya üç tam CEnT-S simülasyonu çözün, hata defterinizdeki kaçırılan her soruyu yeniden gözden geçirin ve son 48 saatlik formül ile tuzak kontrol listesi olarak [70 sayfalık CEnT-S slayt setini](/courses/cent-s/slides) kullanın. Unutmayın: **makro dönem başına bir deneme hakkınız vardır**, bu nedenle [CISIA takvimi üzerinden](${CISIA_CALENDAR}) hedef makro döneminizi erken ayırtın.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'CEnT-S yapı ve müfredat (Ekim 2026 Değişiklikleri, 2026/27 döngüsü)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'CEnT Kuralları — resmî yönetmelik PDF (puanlama, normalizasyon, makro dönemler, kurallar)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'CEnT kuralları (makro dönem başına deneme, €55 ücret ve rezervasyon kuralları)', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'CEnT hakkında her şey (amaç, yerini aldığı İngilizce TOLC sınavları, CEnT@UNI ve CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'CEnT-S kabul eden üniversiteler', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
    { label: 'CISIA CEnT ve TOLC sınav takvimi', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
