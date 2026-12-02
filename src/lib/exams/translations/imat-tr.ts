import type { HubContent } from '../hub-content';
import {
  IMAT_REFORM_EXCLUSION,
  MUR_IMAT_ANNEXES_2026,
  MUR_IMAT_DECREE_2026,
  MUR_IMAT_PLACES_2026,
  MUR_IMAT_PLACES_UPDATE_2026,
  MUR_IMAT_SYLLABUS_2026,
  UNIVERSITALY,
} from '../official-links';

export const imatTr: HubContent = {
  headline: 'IMAT hazırlığı: İngilizce tıp eğitimi için giriş sınavı',
  metaTitle: 'IMAT Hazırlığı: Format, Kontenjanlar ve Çalışma Planı',
  metaDescription:
    'IMAT sınavı formatı, soru dağılımı, kontenjanlar, resmî kaynaklar ve 8 haftalık çalışma planı ile İngilizce Tıp ve Diş Hekimliği hazırlık rehberi.',
  leadMd: `**IMAT, İtalyan üniversitelerindeki İngilizce eğitim veren Tıp ve Cerrahi, Diş Hekimliği ve Veterinerlik programları için giriş sınavıdır.** Üniversite ve Araştırma Bakanlığı (MUR) tarafından hazırlanan ve CINECA tarafından yürütülen sınav, İngilizce dilinde beş seçenekli 60 sorudan oluşan ve 100 dakikada uygulanan tek oturumluk bir testtir: Okuduğunu anlama ve akademik bilgi gerektiren sorular 4 tane, mantıksal akıl yürütme ve problemler 5, biyoloji 23, kimya 15, fizik ve matematik ise 13 tanedir. 90 üzerinden, doğru cevap 1,5 puan kazandırır, yanlış cevap −0,4 puan götürür, boş bırakılan sorular 0 puandır. AB vatandaşları ve İtalya'da ikamet eden AB dışı adayların sıralamaya girebilmesi için en az 20 puan alması gerekir; yerleştirmeler ulusal sıralamaya göre yapılır.

Giriş sınavını açık bir ilk döneme (*semestre filtro*) dönüştüren 2025 reformu yalnızca İtalyanca eğitim veren programları kapsamaktadır. 2026/27 dönemi IMAT sınavı 29 Eylül 2026 tarihinde gerçekleştirilmiştir; 3 Kasım 2026 tarihinde son kontrolümüzü yaptığımızda 2027/28 dönemi kuralları henüz yayımlanmamıştı.`,
  status: {
    heading: '2027/28 kabul dönemi: Neler kesinleşti, neler henüz belirsiz?',
    checkedOn: '2026-11-03',
    bodyMd: `**Bakanlık tarafından onaylananlar**

- İngilizce eğitim veren programlar 2025 reformunun kapsamı dışındadır: *semestre filtro*'yu getiren kararname, kuralların İngilizce işlenen programlar için geçerli olmadığını belirtmektedir ([D.Lgs. 71/2025, md. 8, İtalyanca](${IMAT_REFORM_EXCLUSION})).
- 2026/27 döneminde öğrenci alımları, 2025/26 dönemindekiyle aynı format, puanlama ve [müfredatla](${MUR_IMAT_SYLLABUS_2026}), [6 Ağustos 2026 tarihli ve 1005 sayılı D.M.](${MUR_IMAT_DECREE_2026}) uyarınca IMAT ile gerçekleştirilmiştir.
- 2026/27'deki yenilik: Kayıt sırasında her aday Tıp ve Cerrahi ile Diş Hekimliği **ya da** Veterinerlik seçeneklerinden birini tercih etmiş olup, kayıt süresi kapandıktan sonra bu tercih değiştirilememiştir. Her biri için ayrı olmak üzere iki ulusal sıralama yayımlanmıştır.
- Sınav, 26 Ağustos - 9 Eylül tarihleri arasında [Universitaly](${UNIVERSITALY}) üzerinden yapılan kayıtların ardından 29 Eylül 2026 tarihinde İtalya saatiyle 13:30'da yapılmıştır.

**Henüz yayımlanmamış olanlar**

- 2027/28 kararnamesi: Sınav tarihi, kayıt dönemi, kontenjanlar ile format, puanlama veya 20 puan barajının değiştirilip değiştirilmeyeceği. 2025 ve 2026 kararnamelerinin ikisi de ağustos ayı başında, sınavdan yaklaşık yedi hafta önce imzalanmıştır.
- Kayıt ücreti: Kayıtlar açıldığında Universitaly üzerinden duyurulmaktadır.`,
  },
  routes: {
    heading: 'IMAT ile öğrenci kabul eden programlar ve üniversiteler',
    bodyMd: `Tüm bu programlar için tek bir sınav uygulanmakta olup her merkezde aynı test kullanılmaktadır. 2026/27 döneminde bakanlığın [kontenjan tablosunda](${MUR_IMAT_PLACES_2026}) şunlar yer almıştır:

- **Tıp ve Cerrahi:** Bari, Bologna, Cagliari, Campania Vanvitelli (Napoli), Catania, Cattolica (Roma ve Bolzano), Floransa, Humanitas (Pieve Emanuele, iki kontenjan), Messina, Milano, Milano-Bicocca (Bergamo), Napoli Federico II, Neuromed (Pozzilli), Padova (Padova MedTech ve Venedik), Parma (Piacenza), Pavia, Politecnica delle Marche (Ancona), Roma La Sapienza, Roma Tor Vergata (Roma ve Tiran), Torino (Orbassano), UniCamillus (Roma), San Raffaele (Milano) ve Campus Bio-Medico (Roma, iki program) olmak üzere toplam 28 program. AB vatandaşları ve İtalya'da ikamet eden AB dışı adaylar için toplam 2.430 kontenjan, İtalya dışında ikamet eden AB dışı adaylar için ise 1.362 kontenjan ayrılmıştır; [30 Ekim 2026 tarihli ve 1472 sayılı D.M.](${MUR_IMAT_PLACES_UPDATE_2026}) ile Floransa'ya 5 kontenjan daha eklenmiş olup yaptığımız hesaba göre toplam 1.367 olmuştur.
- **Diş Hekimliği:** Roma La Sapienza ve Siena, 49 kontenjan ve İtalya dışında ikamet eden AB dışı adaylar için 11 kontenjan.
- **Veterinerlik:** Bologna (Ozzano dell'Emilia) ve Napoli Federico II, 63 kontenjan ve 7 kontenjan.

Bazı programların akreditasyon süreçleri devam etmekte olup kontenjanları buna bağlıydı. İtalya dışında ikamet eden AB dışı adayların 20 yerine 0'ın üzerinde puan alması gerekmekte ve yalnızca ön kayıt yaptırdıkları üniversitenin kontenjanları için yarışmaktadırlar. Her üniversite sınavdan önce kendi başvuru çağrısını yayımlar; kendi programınız için bunu inceleyin.`,
  },
  detailsNote: {
    title: 'Bunlar 2026/27 dönemi kurallarıdır',
    bodyMd: `Aşağıdaki ayrıntılar, 29 Eylül 2026 tarihinde yapılan sınav için [6 Ağustos 2026 tarihli ve 1005 sayılı D.M.](${MUR_IMAT_DECREE_2026}) ile [ilgili eklerinden](${MUR_IMAT_ANNEXES_2026}) alınmıştır. 2027/28 kararnamesi yayımlanıncaya kadar bir sonraki sınav için en iyi rehber niteliğindedir ancak bir taahhüt teşkil etmez.`,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'IMAT hazırlığı: Sekiz haftalık çalışma planı',
    bodyMd: `**Biyoloji ve kimya 60 sorudan 38'ini oluşturur**, bu nedenle zamanınızın büyük kısmı buraya ayrılmalıdır. Sınav İngilizce yapılmaktadır: Bilimleri İtalyanca öğrendiyseniz, ilerledikçe İngilizce terimleri de öğrenin. Çalışırken pratik sorularımız İtalyanca olarak görüntülenebilir ancak gerçek sınavda olduğu gibi tam simülasyon her zaman İngilizcedir. Hiçbir pratik puanı (bizimkiler dahil) size IMAT sonucunuzu veya sıralamadaki yerinizi garanti edemez.

1. **1–3. Haftalar: Biyoloji ve kimya, süresiz.** [Müfredatı](${MUR_IMAT_SYLLABUS_2026}) ve [ücretsiz IMAT kursumuzu](/courses/imat) konu konu takip edin, çalışırken pratik yapın: [biyoloji](/tr/practice/imat?domain=imat-biology) ve [kimya](/tr/practice/imat?domain=imat-chemistry). Yalnızca yanlış yaptığınızı not etmekle kalmayın, soruyu neden kaçırdığınızı da yazın.
2. **4–5. Haftalar: Fizik, matematik ve akıl yürütme.** [Fizik ve matematik](/tr/practice/imat?domain=imat-physics-maths), [mantıksal akıl yürütme](/tr/practice/imat?domain=imat-logic) ve [okuduğunu anlama ve genel kültür](/tr/practice/imat?domain=imat-reading-knowledge) konularında pratik yapın. Tüm hesaplamaları elinizle yapın: hesap makinesine izin verilmez.
3. **6–7. Haftalar: Süreye karşı karışık soru setleri.** Gerçek tempo 60 soru için 100 dakikadır: soru başına yaklaşık 1 dakika 40 saniye. Tahmin kuralınızı şimdi belirleyin: beş seçenek arasında tamamen rastgele bir tahmin ortalama −0,02 puan kazandırır ancak bir seçeneği eleyebildiğinizde tahmin +0,075 değerindedir, bu nedenle bir seçeneği eleyebildiğiniz her durumda cevaplayın.
4. **8. Hafta: Tam simülasyonlar.** Her biri tek oturumda 100 dakikada çözülecek ve ardından aynı detaylı incelemenin yapılacağı, birkaç gün arayla uygulanan 60 soruluk iki tam simülasyon. [Çözümlü IMAT örnek sorularımız](/guides/imat-sample-questions), iyi bir soru analizinin nasıl göründüğünü göstermektedir.

Daha az zamanınız varsa, sırayı koruyun ve her adımı kısaltın: önce ana konular, sonra süre yönetimi, en son tam simülasyon.`,
  },
  translationNote: {
    title: 'İnceleme bekleyen çeviri',
    bodyMd:
      'Bu sayfa UniExamer eğitim ve ölçme-değerlendirme ekibi tarafından İngilizce aslından Türkçeye uyarlanmıştır. Dil veya içerik hatası fark ederseniz [bize yazın](/tr/about/support). Tereddüt hâlinde sınav kurumunun resmî kaynakları esas alınır.',
  },
  updatedOn: '2026-12-02',
  sources: [
    {
      label: '6 Ağustos 2026 tarihli ve 1005 sayılı D.M.: IMAT 2026/27 (İtalyanca)',
      url: MUR_IMAT_DECREE_2026,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
    {
      label: 'D.M. 1005/2026, Ek 1–3: Sınavın yürütülmesi, kayıt ve sıralamalar',
      url: MUR_IMAT_ANNEXES_2026,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
    {
      label: 'D.M. 1005/2026, Ek A: Müfredat',
      url: MUR_IMAT_SYLLABUS_2026,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
    {
      label: 'D.M. 1005/2026, Tablo B: Kontenjanlar',
      url: MUR_IMAT_PLACES_2026,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
    {
      label: '30 Ekim 2026 tarihli ve 1472 sayılı D.M.: Floransa için 5 ek kontenjan',
      url: MUR_IMAT_PLACES_UPDATE_2026,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
    {
      label: '71/2025 sayılı Kanun Hükmünde Kararname, md. 8: Reform, İngilizce eğitim veren programlar için geçerli değildir',
      url: IMAT_REFORM_EXCLUSION,
      publisher: 'Normattiva',
    },
    {
      label: 'Universitaly: Kayıt, puanlar ve sıralamalar',
      url: UNIVERSITALY,
      publisher: 'Ministero dell’Università e della Ricerca',
    },
  ],
};
