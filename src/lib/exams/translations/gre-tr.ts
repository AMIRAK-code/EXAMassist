import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const STRUCTURE_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html';
const CONTENT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content.html';
const AW_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html';
const VERBAL_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html';
const QUANT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html';
const SCORES_URL = 'https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html';
const BULLETIN_PDF = 'https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-info-bulletin.pdf';

const greHubSamplesTr: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Çözümlü üç GRE Sözel ve Sayısal örnek sorusu',
      introMd:
        'Her çözümlü örnek, ücretsiz [GRE Genel Sınavı kursumuzdaki](/courses/gre) ilgili bir derse karşılık gelir; böylece bir çeldirici kafanızı karıştırırsa yöntemi hemen pratik yapabilirsiniz.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Bir cümleyi tamamlamak için zıtlık sinyallerini kullanma',
          topic: 'Sözel Akıl Yürütme: Metin Tamamlama',
          stemMd:
            'Belediye arşivcileri, nemli bodrum katlarındaki bir asırdan sonra on dokuzuncu yüzyıl liman defterlerinin umutsuzca _______ olmasını beklese de, kâğıt hamurundan ciltler küfe dikkat çekici bir şekilde direndi ve hemen her sayı sütununu korudu.',
          options: [
            { id: 'A', text: 'okunamaz', note: '' },
            { id: 'B', text: 'doğrulanmamış', note: 'Sayıların bağımsız olarak denetlenip denetlenmediği nemli bodrum depolamasından çıkmaz; zıtlık fiziksel okunabilirlik üzerine kuruludur.' },
            { id: 'C', text: 'kârlı', note: 'Finansal değer ne nemli bodrumlar tarafından tehdit edilir ne de küfe direnmek ve rakamları korumakla zıtlık oluşturur.' },
            { id: 'D', text: 'kapsamlı', note: 'Kapsamlı, kapsam bakımından eksiksiz anlamına gelir; arşivciler nemin okunabilirliği bozacağından endişeleniyordu, kapsamı azaltacağından değil.' },
            { id: 'E', text: 'düzenli', note: 'Düzenli, tertipli kayıt tutmayı över ve "umutsuzca" kelimesi ile "Rağmen" (Although) tarafından kurulan zıtlıkla çelişir.' },
          ],
          answer: 'A',
          workingMd: `Önce **Although** (Rağmen) yapısal dönüm noktasına ve virgülden sonraki yan cümleye bakın: kâğıt hamuru ciltler *"küfe dikkat çekici bir şekilde direndi ve hemen her sayı sütununu korudu."*

**Although**, beklenti ile gerçeklik arasında keskin bir zıtlık yarattığına göre, arşivciler nemli bodrumların defterleri okunamaz hale getirmesini beklemiş olmalıdır:

- **A (\`okunamaz\`)** bu beklentiyle doğrudan eşleşir: küf tarafından mahvedilmiş ve okunması imkânsız.
- **B (\`doğrulanmamış\`)**, **C (\`kârlı\`)**, **D (\`kapsamlı\`)** ve **E (\`düzenli\`)** ya "umutsuzca" kelimesiyle çelişir ya da fiziksel koruma ile olan zıtlığı göz ardı eder.`,
          lesson: 'Beş cevap seçeneğini okumadan önce ipucu kelimesinden ve yön değiştirici kelimeden ("although", "yet", "nevertheless") kendi sade kelimenizi tahmin edin.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Bir argümanda ikincil bir mekanizmanın rolünü belirleme',
          topic: 'Sözel Akıl Yürütme: Okuduğunu Anlama',
          stimulusMd:
            'Kentsel ısı adası çalışmaları uzun süre, gün batımından sonra şehir merkezlerinin kırsal meralardan birkaç derece daha sıcak kalmasının ana nedeni olarak koyu renkli asfalt kaplamalara odaklandı. On iki orta ölçekli Avrupa şehrinde yapılan son termal görüntüleme araştırmaları bu açıklamayı karmaşıklaştırıyor. Koyu yüzeyler gerçekten de öğleden sonra güneş radyasyonunu daha fazla emerken, taş ve tuğladan inşa edilmiş dar sokak kanyonları, çevredeki duvarlar açık gökyüzüne doğru giden kızılötesi radyasyonu bloke ettiği için ısıyı esas olarak tutar. Çatıları açık beyaza yeniden boyamak öğle vakti yüzey sıcaklıklarını mütevazı bir şekilde düşürebilir, ancak uzun dalga emisyonlarını yüksek cephelerin hapsettiği gece sıcaklığını neredeyse hiç değiştirmez.',
          stemMd:
            'Parçada yazar, **çatıları açık beyaza yeniden boyamayı** öncelikle aşağıdakilerden hangisi amacıyla belirtmektedir?',
          options: [
            { id: 'A', text: 'güneş emilimini tek başına hedefleyen müdahalelerin gece kentsel ısı üzerinde neden sınırlı etkiye sahip olduğunu örneklemek', note: '' },
            { id: 'B', text: 'şehirlerin sokak kanyonlarını genişletmenin yanı sıra hemen benimsemesi gereken uygun maliyetli bir politika önermek', note: 'Yazar açık renkli çatı önlemlerini gündüzleri yalnızca mütevazı ve geceleri büyük ölçüde etkisiz olarak nitelendirir, asla politika benimsenmesini savunmaz.' },
            { id: 'C', text: 'gün batımından önce ve sonra kaydedilen çelişkili termal görüntüleme ölçümlerini uzlaştırmak', note: 'Termal görüntüleme, uzlaştırmaya ihtiyaç duyan çelişkili veriler üretmekten ziyade mekanizmayı ortaya koymuştur.' },
            { id: 'D', text: 'asfalt kaplamaların gündüz ısınmasına tuğla cephelerden daha fazla katkıda bulunduğunu savunmak', note: 'Cümle açık renkli çatıları asfaltla değil, dar sokak kanyonlarıyla karşılaştırır.' },
            { id: 'E', text: 'Avrupa termal görüntüleme araştırmalarını daha geniş caddelere sahip şehirlere uygulanamaz olarak reddetmek', note: 'Avrupa araştırmalarının reddedilmesi gerektiğine dair hiçbir şey yoktur; bunlar yazarın ana iddiasını destekleyen kanıtları sağlar.' },
          ],
          answer: 'A',
          workingMd: `Son cümleyi hemen önündeki cümleyle ilişki içinde okuyun:

1. 2–3. Cümleler bir **karmaşıklık** sunar: gece sıcaklığı sadece güneş ışığını emen koyu yüzeylerden değil, giden kızılötesi radyasyonu engelleyen dar sokak kanyonlarından gelir.
2. 4. Cümle bu ayrımı tanıdık bir çözüm üzerinde test eder (**çatıları açık beyaza yeniden boyamak**): açık renkli boya gündüz emilimini gökyüzü görünümünü açmadan azalttığı için, *"gece sıcaklığını neredeyse hiç değiştirmez"*.

**A** seçeneği bu tam yapısal işlevi açıkça belirtmektedir; diğer tüm seçenekler parçada yer almayan bir tavsiye veya anlaşmazlık atfetmektedir.`,
          lesson: '"Öncelikle ... amacıyla" sorularında, alıntılanan detayın, detayı tek başına değerlendirmek yerine yazarın önceki iddiasına nasıl bağlandığını izleyin.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Bir yüzde artışını orijinal fiyata geri çevirme',
          topic: 'Sayısal Akıl Yürütme: Aritmetik (yüzdeler ve ardışık değişimler)',
          stemMd:
            'Bağımsız bir kitapçı, ocak ayında ciltli bir atlasın fiyatını $25\\%$ artırmış, ardından bahar tasfiye satışında ocak fiyatını $20\\%$ düşürmüştür. Satış fiyatı €48 ise, atlasın ocak ayından önceki orijinal fiyatı ne kadardır?',
          options: [
            { id: 'A', text: '€42', note: '$1.25 \\times 0.80 = 1.00$ çarpımını kontrol etmek yerine, iki yüzdelik oranın bir şekilde $+14\\%$ net artış bıraktığını varsayar.' },
            { id: 'B', text: '€45', note: '$25\\%$ artışı takip eden $20\\%$ kesintinin başlangıç değerinin tam olarak $100\\%$ oranına geri döndüğünü fark etmek yerine, €48 tutarının $5\\%$ oranını çıkarır.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: '$+25\\%$ ve $-20\\%$ oranlarını aynı tabana uygulanmış gibi ele alır ($+5\\%$ verir) ve ardından €48 tutarını yanlış bir şekilde ayarlar.' },
            { id: 'E', text: '€54', note: '$1.25$ ve $0.80$ değişim faktörlerini çarpmak yerine tasfiye çarpanını zayıf bir şekilde tersine çevirir.' },
          ],
          answer: 'C',
          workingMd: `Her yüzde değişimini başlangıç fiyatı $P$ üzerinde bir **ondalık çarpana** dönüştürün:

- $25\\%$ artış, $1 + 0.25 = 1.25 = \\frac{5}{4}$ ile çarpar.
- Yeni fiyat üzerindeki $20\\%$ azalış, $1 - 0.20 = 0.80 = \\frac{4}{5}$ ile çarpar.

İki faktörü birbiriyle çarpın:

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

İki değişiklik birbirini tam olarak geri alır, dolayısıyla $P = €48$ (48 euro).`,
          lesson: 'Farklı tabanlar üzerinden ham yüzde değişimlerini asla toplamayın veya çıkarmayın: $P \\times (1 + r_1)(1 + r_2)$ ifadesini hemen kesir veya ondalık olarak yazın.',
        },
      ],
    },
  ],
  afterMd: `## Bu örnekler hakkında

Bu hub için UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından yazılmış ve kontrol edilmiştir. Hiçbiri bir ETS sorusu değildir ve zamanlanmış GRE pratik setlerimizde yer almaz.`,
};

export const greTr: HubContent = {
  headline: 'GRE Genel Sınavı hazırlığı: daha kısa format, ücretsiz kurs, çözümlü örnekler ve pratik',
  metaTitle: 'GRE Genel Sınavı: Kurs, Format ve Pratik',
  metaDescription:
    '1s 58dk GRE Genel Sınavı hazırlığı: Sözel, Sayısal ve Analitik Yazma formatı, 130–170 puanlama, ücretsiz kurs, çözümlü örnekler ve pratik sorular.',
  translationNote: {
    title: 'İnceleme bekleyen çeviri',
    bodyMd: 'Bu sayfa UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından İngilizce aslından Türkçeye uyarlanmıştır. Dil veya içerik hatası fark ederseniz [bize yazın](/tr/about/support). Tereddüt hâlinde sınav kurumunun resmî kaynakları esas alınır.',
  },
  leadMd: `**ETS tarafından uygulanan mevcut daha kısa GRE Genel Sınavı, planlı bir ara ve puanlanmayan araştırma bölümü olmaksızın beş zamanlı bölüm halinde 1 saat 58 dakika (118 dakika) sürmektedir.** Sınav her zaman yarım puan adımlarla **0–6** üzerinden puanlanan bir adet 30 dakikalık **Analitik Yazma** ("Analyze an Issue") kompozisyonuyla başlar, ardından iki **Sözel Akıl Yürütme** bölümü (18 dakikada 12 soru, ardından 23 dakikada 15 soru; **130–170** üzerinden puanlanır) ve iki **Sayısal Akıl Yürütme** bölümü (21 dakikada 12 soru, ardından 26 dakikada 15 soru; temel bir ekrandaki hesap makinesiyle **130–170** üzerinden puanlanır) gelir.

Sözel ve Sayısal bölümler **bölüm düzeyinde uyarlamalıdır (section-level adaptive)**: bir ölçümün ilk bölümündeki performansınız ikinci bölümünün zorluğunu belirler ve **yanlış cevaplar için ceza yoktur**, bu nedenle hiçbir soruyu boş bırakmayın. [Ücretsiz GRE Genel Sınavı kursumuzla](/courses/gre) (Sözel, Sayısal ve Issue kompozisyonunu kapsayan) adım adım çalışın ve [zamanlanmış Sözel, Sayısal ve teşhis setleriyle](/tr/practice/gre) zaman yönetimini geliştirin.`,
  status: {
    heading: 'Daha kısa GRE kuralları: ETS ne yayınlıyor ve pratiklerimiz neden bölüm bölüm çalışıyor',
    checkedOn: '2026-09-18',
    bodyMd: `**ETS test spesifikasyonlarına göre onaylanmıştır**

- **Toplam süre ve bölümler (118 dakika):** Analitik Yazma (1 Issue görevi / 30 dk), Sözel 1 (12 soru / 18 dk), Sözel 2 (15 / 23), Sayısal 1 (12 / 21), Sayısal 2 (15 / 26) ([GRE test yapısı](${STRUCTURE_URL})).
- **Bölüm içi gezinti ve yanlış cevap cezası olmaması:** aktif bölüm içinde geriye ve ileriye serbestçe hareket edin, öğeleri İşaretle/İncele (Mark/Review) ile etiketleyin ve cevapları değiştirin; puanlar hatalar için sıfır çıkarma ile doğru cevapları ödüllendirir ([GRE stratejileri](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [GRE puanlarını anlama](${SCORES_URL})).
- **Yalnızca Sayısal bölümde temel ekran hesap makinesi:** parantezler, karekök, hafıza tuşları ve tek kutulu Sayısal Giriş (Numeric Entry) için Transfer Ekranlı sekiz haneli ekranı destekler ([Sayısal Akıl Yürütme genel bakışı](${QUANT_URL})).

**Neden tam beş bölümlük bir deneme yerine zamanlanmış bölümler ve teşhis testi sunuyoruz?**

- Analitik Yazma, 0–6 bandına güvenilir bir şekilde makine tarafından puanlanamaz ve ETS bölüm sıralama garantileri veya ham puandan 130–170'e uyarlamalı dönüşüm tabloları yayınlamaz. Yayınlanmamış kuralları tahmin etmek yerine UniExamer, tam uzunlukta zamanlanmış Sözel (12 / 15) ve Sayısal (12 / 15) bölümleri artı bölümler arası teşhis testimizi sunar.`,
  },
  routes: {
    heading: 'Doğru lisansüstü sınavını seçmek: GRE, GMAT Focus Edition veya Bocconi Master sınavı',
    bodyMd: `- **Dünya çapında yüksek lisans, doktora ve çift diploma programları:** GRE Genel Sınavı; STEM, ekonomi, sosyal bilimler, beşeri bilimler ve kamu politikası fakültelerinin yanı sıra MBA ve uzmanlaşmış Finans / Yönetim Yüksek Lisansı programlarının büyük çoğunluğunda kabul edilmektedir.
- **İş odaklı bir alternatif gerektiren işletme okulları:** yapı ve veri içgörüleri ağırlığını [GMAT Focus Edition](/exams/gmat) ile karşılaştırın.
- **Bocconi Yüksek Lisans programları:** Bocconi, kendi seçme sınavının yanı sıra birçok lisansüstü alanı için GRE veya GMAT puanlarını kabul etmektedir; soru tiplerini ve zamanlamayı [Bocconi lisansüstü sınav hub'ımızda](/exams/bocconi-master) karşılaştırın.`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Çözümlü GRE Sözel ve Sayısal örnek soruları',
    introMd:
      'Açıklamaları genişletmeden önce üç soruyu da çözün. Her örnek, ücretsiz GRE kursumuzdaki dersine doğrudan bağlantı verir.',
    set: greHubSamplesTr,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Sekiz haftalık GRE Genel Sınavı çalışma planı',
    bodyMd: `Etkili bir GRE rutini, kavramsal dersleri zamanlanmış bölüm uygulamalarıyla eşleştirir; böylece ne kelime bilgisi incelikleri ne de Sayısal tuzakları sınav gününde dakikalarınızı çalmaz.

1. **1–2. Haftalar: Teşhis + Sayısal temelleri.** [GRE pratik](/tr/practice/gre) bölümündeki bölümler arası teşhis testimizi çözün, ardından [ücretsiz GRE kursundaki](/courses/gre) Aritmetik ve Cebir ünitelerini çalışarak [Aritmetik](/tr/practice/gre?domain=quant-arithmetic) ve [Cebir](/tr/practice/gre?domain=quant-algebra) pratikleri yapın; özellikle Nicel Karşılaştırma (Quantitative Comparison) stratejisine dikkat edin.
2. **3–4. Haftalar: Metin Tamamlama, Cümle Eşdeğerliği ve Geometri/Veri.** [GRE kursunun](/courses/gre) Sözel ünitelerini tamamlayın, [Metin Tamamlama](/tr/practice/gre?domain=verbal-text-completion) ve [Cümle Eşdeğerliği](/tr/practice/gre?domain=verbal-sentence-equivalence) konularında sinyal kelime tahmini alıştırması yapın ve [Geometri](/tr/practice/gre?domain=quant-geometry) ile [Veri Analizi](/tr/practice/gre?domain=quant-data-analysis) çalışın.
3. **5–6. Haftalar: Okuduğunu Anlama ve Issue Kompozisyonu yapısı.** Analitik Yazma ünitemizi kullanarak [Okuduğunu Anlama](/tr/practice/gre?domain=verbal-reading-comprehension) bölümlerinde argüman rolü ve çıkarım sorularını pratik yapın ve [Analyze an Issue](/tr/practice/gre?domain=aw-analyze-an-issue) için 30 dakikalık taslaklar hazırlayın.
4. **7–8. Haftalar: Zamanlanmış 12 ve 15 soruluk bölümler.** Süre sıfırlanmadan önce hızlı iki geçişli önceliklendirme ve sıfır boş bırakma alıştırması yaparak [GRE pratik](/tr/practice/gre) alanında tam zamanlanmış Sözel (18 dk / 23 dk) ve Sayısal (21 dk / 26 dk) planlarını uygulayın.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'GRE Genel Sınav yapısı ve zamanlaması', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'GRE Genel Sınav içerik genel bakışı', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'GRE Analitik Yazma ölçümü', url: AW_URL, publisher: 'ETS' },
    { label: 'GRE Sözel Akıl Yürütme ölçümü', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'GRE Sayısal Akıl Yürütme ölçümü', url: QUANT_URL, publisher: 'ETS' },
    { label: 'GRE Genel Sınav puanlarınızı anlayın', url: SCORES_URL, publisher: 'ETS' },
    { label: 'GRE Genel Sınav stratejileri ve ipuçları', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'GRE Bilgi Bülteni (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
