import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const DIRECTIONS_PDF = 'https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf';
const FRAMEWORK_PDF = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';
const SPEC_OVERVIEW_PDF = 'https://satsuite.collegeboard.org/media/pdf/digital-sat-test-spec-overview.pdf';
const WHAT_TO_EXPECT = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect';
const STRUCTURE_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const CALCULATOR_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use';
const HOW_SCORES_CALCULATED = 'https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated';
const BLUEBOOK_TOOLS = 'https://bluebook.collegeboard.org/students/tools';

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Çözümlü üç Digital SAT örnek sorusu',
      introMd:
        'Bluebook soru dağılımını temsil eden bir adet Sözel (Okuma ve Yazma) sorusu ve iki adet Matematik sorusu. Çoktan seçmeli sorularda dört seçenek (veya grid-in Matematik sorularında öğrenci üretimi yanıt), Sözel bölümünde hesap makinesi yok, Matematik boyunca Desmos erişimi ve yanlış yanıtlar için puan kesintisi yok.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Bağlamdan en hassas kelimeyi seçme',
          topic: 'Sözel: Zanaat ve Yapı (Bağlamda Kelimeler)',
          stimulusMd:
            'Mimarlık tarihçileri bir zamanlar kuzey Almanya’daki on üçüncü yüzyıl tuğla tonozlarının tek bir Baltık planını takip ettiğini varsaydı. Lübeck ve Wismar’daki harç derzleri üzerinde yapılan son lazer taramaları daha incelikli bir hikaye anlatıyor: yerel ustalar ahşap kalıp düzensiz bir şekilde çökünce orta açıklıkta kaburga eğriliğini defalarca ayarladı; bu da yapısal kararlılığın miras alınan herhangi bir el kitabından ziyade yerinde _______ problem çözmeye borçlu olduğunu gösteriyor.',
          stemMd:
            'Metni en mantıklı ve kesin kelime veya ifadeyle tamamlayan seçenek hangisidir?',
          options: [
            { id: 'A', text: 'doğaçlama', note: '' },
            { id: 'B', text: 'törensel', note: 'Törensel, resmi ritüel gösterisini ifade eder; oysa ahşap kalıp oturduğunda kaburga eğriliğini ayarlamak pratik yapısal uyarlamayı açıklar.' },
            { id: 'C', text: 'gereksiz', note: 'Gereksiz, lüzumsuz veya yinelenen anlamına gelir; bu da pasajın bu ayarların kararlılık için hayati olduğu iddiasıyla çelişir.' },
            { id: 'D', text: 'önceden belirlenmiş', note: 'Önceden belirlenmiş, önceden sabitlenmiş demektir; düzensiz çökmeye yanıt olarak orta açıklıkta ayarlama yapmanın tam tersidir.' },
          ],
          answer: 'A',
          workingMd: `İki nokta üst üste işaretinden sonraki kontrast iki zıt açıklamayı ortaya koyar: "tek bir Baltık planını" veya "miras alınan el kitabını" takip etmek ile ahşap kalıp düzensiz çöktüğünde **orta açıklıkta kaburga eğriliğini defalarca ayarlamak**.

Bu kontrasta uyması için boşluğun anlık veya spontane uyarlama anlamına gelmesi gerekir:

- **A (\`doğaçlama\`)**: sabit bir el kitabına güvenmek yerine beklenmeyen çökmeye yanıt olarak orta açıklıkta ayarlama yapmayı doğrudan yakalar.
- **B (\`törensel\`)**, **C (\`gereksiz\`)** ve **D (\`önceden belirlenmiş\`)** açıklanan pratik anlık uyarlamayı kaçırır veya tersine çevirir.`,
          lesson: 'SAT Bağlamda Kelimeler sorularında, önce iki nokta üst üste veya geçiş kelimesinden sonrasını okuyun: cümle neredeyse her zaman boşlukta ihtiyaç duyulan tam anlamı başka sözcüklerle yineler.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Doğrusal bir sistemin sonsuz çözüme sahip olduğu durumu bulma',
          topic: 'Matematik: Cebir (iki doğrusal denklem sistemi)',
          stemMd:
            '$xy$-düzleminde, aşağıdaki sistem $k$ ve $m$ sabitler olmak üzere iki doğrusal denklemden oluşmaktadır:\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nSistemin sonsuz sayıda çözümü varsa, $k + m$ değeri nedir?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: '$15$\'i $-2/3$ ile ölçeklendirmek yerine çıkarma kullanarak $m$\'nin işaretini $-10$ yerine $-2$\'ye çevirirken $k = -4$\'ü doğru tutmaya karşılık gelir.' },
            { id: 'C', text: '$4$', note: '$k$ için $-4$ yerine $+4$ ekler ve $+6y$\'yi $-9y$\'ye eşlerken katsayı işaretlerini karıştırır.' },
            { id: 'D', text: '$14$', note: 'Doğru büyüklüğe sahiptir ancak her iki işareti de ters çevirir: $6x - 9y = 15$\'i $-2/3$ ile çarpmak negatif $k$ ve negatif $m$ verir.' },
          ],
          answer: 'A',
          workingMd: `$x$ ve $y$ cinsinden iki doğrusal denklem, **aynı doğruyu** temsil ettiklerinde sonsuz sayıda çözüme sahiptir; bu da bir denklemin diğerinin sabit bir $c$ katı olduğu anlamına gelir.

$y$ katsayılarını karşılaştırın:

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Birinci denklemin tamamını ($6x - 9y = 15$) $c = -\\frac{2}{3}$ ile çarpın:

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Bu nedenle $k + m = -4 + (-10) = -14$.`,
          lesson: 'Bir $ax + by = d$ denkleminde sonsuz çözüm için, önce tam ölçek faktörünü bulmak üzere bilinen katsayı çiftini eşleştirin, ardından aynı faktörü (işaret dahil) her terime uygulayın.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Çarpanlara ayrılmış köklerden ikinci dereceden bir minimumu okuma',
          topic: 'Matematik: İleri Düzey Matematik (ikinci dereceden fonksiyonlar ve tepe noktası formu)',
          stemMd:
            '$g$ ikinci dereceden fonksiyonu $g(x) = 2(x + 3)(x - 5)$ olarak tanımlanmıştır. $g(x)$ fonksiyonunun minimum değeri nedir?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Simetri ekseni $x = 1$\'deki minimum yerine $y$-eksenini kesen nokta olan $g(0) = 2(3)(-5) = -30$\'u hesaplar.' },
            { id: 'C', text: '$-16$', note: '$(1 + 3)(1 - 5) = -16$\'yı doğru şekilde bulur, ardından başkatsayı $2$ ile çarpmayı unutur.' },
            { id: 'D', text: '$1$', note: 'Minimumun oluştuğu $x$-koordinatını ($x = 1$) verir, minimum değer $g(1)$\'i değil.' },
          ],
          answer: 'A',
          workingMd: `Başkatsayı $2$ pozitif olduğu için parabol yukarı doğru açılır ve tepe noktasında minimum değerine ulaşır.

1. $x = -3$ ve $x = 5$ köklerinin orta noktası olarak tepe noktasının $x$-koordinatını bulun:
   $$h = \\frac{-3 + 5}{2} = 1$$
2. $x = 1$ değerini $g(x)$ içine yazın:
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Ayrıca sorunun $x$-koordinatını ($1$) değil, $y$-değeri ($-32$) olan **$g(x)$ fonksiyonunun minimum değerini** sorduğuna dikkat edin.`,
          lesson: 'İkinci dereceden bir ifade zaten $a(x - r_1)(x - r_2)$ şeklinde çarpanlara ayrılmışsa, standart forma açmak yerine $h = (r_1 + r_2)/2$ elde etmek için köklerin ortalamasını doğrudan alın.',
        },
      ],
    },
  ],
  afterMd: `## Bu örnekler hakkında

Bu sayfa için özel olarak UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından yazılmış ve kontrol edilmiştir. Bunlar orijinal öğretim materyalleridir — asla gerçek College Board soruları değildir — ve puanlanan pratik bankamızın dışında kalırlar; böylece bunları çözmek hiçbir zaman ayarlı oturumu ziyan etmez.`,
};

export const digitalSatTr: HubContent = {
  headline: 'Digital SAT hazırlığı: Bluebook biçimi, uyarlamalı puanlama, çözümlü örnekler ve pratik',
  metaTitle: 'Digital SAT Hazırlığı: Biçim, Puanlama ve Sorular',
  metaDescription:
    'Digital SAT sınavına hazırlanın: 98 soruluk Bluebook uyarlamalı biçim, 400–1600 puanlama, örnek Sözel ve Matematik soruları ve tam simülasyonlar.',
  leadMd: `**Digital SAT, College Board'ın Bluebook uygulaması içinde uygulanan iki aşamalı uyarlamalı üniversiteye giriş sınavıdır: 2 saat 14 dakikada 98 soru (134 dakika test süresi) ve bir adet 10 dakikalık mola.** Her test, ayrı ayrı süre verilen ikişer modüle bölünmüş iki bölümden oluşur: **Sözel (Okuma ve Yazma)** (2 modül × 32 dakikada 27 soru = 64 dakikada 54 soru; 25–150 kelimelik kısa metinler içeren dört seçenekli çoktan seçmeli, hesap makinesi yok) ve **Matematik** (2 modül × 35 dakikada 22 soru = 70 dakikada 44 soru; ~%75 çoktan seçmeli ve ~%25 öğrenci üretimi yanıt, her soruda gömülü **Desmos** grafik hesap makinesi ve formül sayfası).

Her bölümde, 1. Modüldeki performansınız sizi daha yüksek veya daha düşük zorluktaki 2. Modüle yönlendirir ve her modül **2 puanlanmayan deneme sorusu** içerir (Sözel modülü başına 25 operasyonel + 2 deneme; Matematik modülü başına 20 operasyonel + 2 deneme). Puanlar **400 ila 1600** arasındadır (bölüm başına **200–800**), Madde Tepki Kuramı (IRT) kullanılarak hesaplanır ve **yanlış yanıtlar için puan kesintisi yoktur**, bu yüzden hiçbir soruyu boş bırakmayın. Hemen [zamanlı bir modüle, tam 98 soruluk simülasyona veya teşhis testine](/tr/practice/digital-sat) başlayın.`,
  status: {
    heading: 'Güncel Bluebook sınav kuralları: Neler doğrulandı ve simülasyonumuz bunlarla nasıl eşleşiyor',
    checkedOn: '2026-09-18',
    bodyMd: `**College Board tarafından yayınlanmıştır**

- **10 dakikalık ara ile ayrı ayrı sürelendirilmiş dört modül:** Sözel Modül 1 (27 soru / 32 dk), Sözel Modül 2 (27 / 32), 10 dakikalık mola, Matematik Modül 1 (22 / 35), Matematik Modül 2 (22 / 35) ([SAT yapısı](${STRUCTURE_PAGE})).
- **Modül içinde serbest gezinme, modüller arası katı kilit:** Aktif modül içinde herhangi bir soruyu atlayabilir, işaretleyebilir ve tekrar ziyaret edebilirsiniz, ancak bir modül gönderildikten sonra geri dönemezsiniz ([Bluebook sınav talimatları](${DIRECTIONS_PDF})).
- **Matematik boyunca Desmos hesap makinesi:** Hesap makineleri Sözel bölümünde yasaktır ve her Matematik sorusunda izin verilir ([hesap makinesi politikası](${CALCULATOR_PAGE})).
- **Yanlış yanıt cezası yok & modül başına 2 deneme sorusu:** Puanlar operasyonel maddeler genelinde IRT yetenek tahminlerini yansıtır; boş ve yanlış yanıtlar aynı şekilde puanlanır ([SAT puanlarının hesaplanması](${HOW_SCORES_CALCULATED})).

**UniExamer'ın şeffaf açıklaması**

- College Board sayısal Modül 1 yönlendirme kesme noktalarını veya ham puandan 400–1600 IRT dönüşüm tablolarını yayınlamaz; bu nedenle tam simülasyonumuz kendi %60 yönlendirme eşiğimizi kullanır ve uydurulmuş ölçeklendirilmiş bir SAT puanı yerine ham doğruluğu, alan doğruluğunu ve soru başına tempoyu raporlar.`,
  },
  routes: {
    heading: 'Digital SAT\'nin geçerli olduğu alanlar: ABD üniversiteleri ve Avrupa\'da İngilizce eğitim veren dereceler',
    bodyMd: `- **Amerika Birleşik Devletleri ve küresel İngilizce lisans kabulleri:** GPA ve kompozisyonların yanı sıra ABD lisans başvuruları, onur kolejleri ve başarı bursları için yaygın olarak kullanılır.
- **İtalyan özel üniversiteleri (Bocconi gibi):** Bocconi Üniversitesi, kendi seçme sınavının yanı sıra SAT'yi kabul eder; test biçimlerini [Bocconi Online Test merkezimizden](/tr/exams/bocconi-online-test) karşılaştırın.
- **Avrupa kamu mühendisliği ve teknik dereceleri:** Bazı Avrupa mühendislik okulları SAT puanlarını kabul eder (örneğin Politecnico di Torino, [Politecnico di Torino merkezimizde](/exams/politecnico-di-torino-til) 2026/27 mühendislik kabulü için SAT'yi alternatif bir yol olarak listelemiştir), buna karşın İtalyan kamu İngilizce bilim, mühendislik ve ekonomi programları merkezi olarak [CISIA CEnT-S](/tr/exams/cisia-cent-s) sınavını kullanır.`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Çözümlü Digital SAT örnek soruları',
    introMd:
      'Önce her soruyu çözün, ardından yanlış yanıtların aceleci okuyucuları nasıl tuzağa düşürdüğünü görmek için tam çözümü ve çeldirici notlarını açın.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Altı haftalık Digital SAT hazırlık planı',
    bodyMd: `Digital SAT hiçbir zaman yanlış yanıtları cezalandırmadığı ve kısa bağımsız metinleri yoğun cebirli Matematikle harmanladığı için, hedefe yönelik alan setlerini zamanlı tekli modüllerle eşleştirmek tam dayanıklılık öncesinde doğruluk kazandırır.

1. **1. Hafta: Temel teşhis testi ve hata günlüğü.** Hızın mı yoksa temel eksikliklerin mi daha fazla puana mal olduğunu belirlemek için tüm sekiz içerik alanında [16 soruluk Digital SAT teşhis testimizi](/tr/practice/digital-sat) çözün.
2. **2–3. Hafta: Sözel (Okuma ve Yazma) hassasiyeti.** Seçenekleri kontrol etmeden önce cümle sınırlarını ve geçiş rollerini belirleme konusunda kendinizi eğiterek [Zanaat ve Yapı](/tr/practice/digital-sat?domain=craft-and-structure), [Bilgi ve Fikirler](/tr/practice/digital-sat?domain=information-and-ideas), [Standart İngilizce Kuralları](/tr/practice/digital-sat?domain=standard-english-conventions) ve [Fikirlerin İfadesi](/tr/practice/digital-sat?domain=expression-of-ideas) alanlarında süresiz alıştırmalar yapın.
3. **4–5. Hafta: Cebir, İleri Düzey Matematik ve grid-in doğruluğu.** Hem cebirsel kurulum hem de hızlı grafiksel doğrulama alıştırması yaparak [Cebir](/tr/practice/digital-sat?domain=algebra), [İleri Düzey Matematik](/tr/practice/digital-sat?domain=advanced-math), [Problem Çözme ve Veri Analizi](/tr/practice/digital-sat?domain=problem-solving-and-data-analysis) ile [Geometri ve Trigonometri](/tr/practice/digital-sat?domain=geometry-and-trigonometry) konularında çalışın.
4. **6. Hafta: Zamanlı 27 ve 22 soruluk modüller + tam 134 dakikalık genel prova.** [Digital SAT pratik sayfasında](/tr/practice/digital-sat) tekli zamanlı modüllere geçin ve sınav günü öncesinde tempoyu, mola disiplinini ve işaretlenen sorularda tahmin yürütmeyi sabitlemek için iki adet tam 98 soruluk uyarlamalı simülasyonla tamamlayın.`,
  },
  translationNote: {
    title: 'İnceleme bekleyen çeviri',
    bodyMd: 'Bu sayfa UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından İngilizce aslından Türkçeye uyarlanmıştır. Dil veya içerik hatası fark ederseniz [bize yazın](/tr/about/support). Tereddüt hâlinde sınav kurumunun resmî kaynakları esas alınır.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'SAT test yapısı: iki bölüm, modül süreleri ve 10 dakikalık mola', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Bluebook sınav talimatları: modül sayıları, modül kilidi ve öğrenci üretimi yanıtlar', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Digital SAT paketi değerlendirme çerçevesi', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Digital SAT test özellikleri genel bakışı', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'SAT puanlarının hesaplanması', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'SAT sınav gününde sizi ne bekliyor', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'SAT Matematik hesap makinesi politikası ve gömülü Desmos', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Bluebook öğrenci test araçları', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
