import type { ExamDetailsTranslation } from './hub-details-it';

export const IT_EXTRA: Readonly<Record<string, ExamDetailsTranslation>> = {
  'digital-sat': {
    name: 'Digital SAT (test di ammissione College Board)',
    scaleLabel: 'Punteggio totale SAT (Reading and Writing 200–800 + Math 200–800)',
    summary:
      'Due sezioni svolte nell’app Bluebook di College Board, ciascuna suddivisa in due moduli con tempi separati: Reading and Writing (2 × 27 domande / 32 minuti = 54 domande in 64 minuti) e Math (2 × 22 domande / 35 minuti = 44 domande in 70 minuti) — 98 domande in 134 minuti, più una pausa di 10 minuti tra le due sezioni. L’adattività è solo a livello di modulo: il rendimento nel primo modulo di ogni sezione determina se il secondo modulo sarà quello più impegnativo o più accessibile, perciò la navigazione all’interno del singolo modulo è libera. Chiuso un modulo, non si può più riaprire. Due domande per modulo sono di pretest e non concorrono al punteggio. I punteggi vanno da 400 a 1600 nel totale e da 200 a 800 per sezione tramite stima IRT, senza penalità per le risposte errate.',
    versionLabel: 'Digital SAT, formato Bluebook adattivo a due fasi (anno di test 2026–27 / ciclo di ammissione 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'rw-module-1': 'Reading and Writing — Modulo 1 (modulo di orientamento)',
      'rw-module-2': 'Reading and Writing — Modulo 2 (modulo adattivo)',
      'math-module-1': 'Matematica — Modulo 1 (modulo di orientamento)',
      'math-module-2': 'Matematica — Modulo 2 (modulo adattivo)',
    },
  },
  gre: {
    name: 'GRE General Test (esame generale ETS)',
    scaleLabel: 'Punteggio in scala per Verbal Reasoning e Quantitative Reasoning (riportati separatamente)',
    summary:
      'L’attuale GRE General Test dura circa 1 ora e 58 minuti (118 minuti) attraverso cinque sezioni con tempi separati: un saggio Analytical Writing "Analyze an Issue" in 30 minuti, due sezioni di Verbal Reasoning (12 domande in 18 minuti, poi 15 domande in 23 minuti) e due sezioni di Quantitative Reasoning (12 domande in 21 minuti, poi 15 domande in 26 minuti) — 54 domande valutate più un saggio. Analytical Writing è sempre per primo; le sezioni Verbal e Quantitative possono apparire in qualsiasi ordine dopo il saggio e sono adattive per sezione. All’interno di ciascuna sezione è possibile scorrere avanti e indietro, contrassegnare e modificare le risposte. La calcolatrice di base a schermo è disponibile solo in Quantitative Reasoning. Verbal e Quantitative sono valutati 130–170 a scatti di 1 punto e Analytical Writing 0–6 a mezzi punti, senza penalità per gli errori.',
    versionLabel: 'Shorter GRE General Test (struttura in vigore dal 22 settembre 2023; verificata per l’anno 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'analytical-writing': 'Analytical Writing — Analyze an Issue',
      'verbal-1': 'Verbal Reasoning — Sezione 1',
      'verbal-2': 'Verbal Reasoning — Sezione 2',
      'quant-1': 'Quantitative Reasoning — Sezione 1',
      'quant-2': 'Quantitative Reasoning — Sezione 2',
    },
    noSimulationReason:
      'Numero di domande e tempi delle singole sezioni sono verificati (30 / 18 / 23 / 21 / 26 minuti, 118 in totale), ma ETS non pubblica l’ordine esatto delle sezioni successive al saggio, le soglie di passaggio alla seconda sezione né le tabelle di conversione verso la scala 130–170, e il saggio non può essere corretto automaticamente in modo affidabile. Per evitare stime arbitrarie offriamo ciascuna sezione a tempo nel suo formato ufficiale più una verifica diagnostica.',
  },
};

export const TR: Readonly<Record<string, ExamDetailsTranslation>> = {
  'cent-s': {
    name: 'CISIA CEnT-S (Fen Bilimleri, İngilizce)',
    scaleLabel: '65 üzerinden CEnT-S ham (normalize edilmemiş) puanı',
    summary:
      'CEnT-S (CISIA English Test - Sciences), İtalyan devlet üniversitelerindeki İngilizce mühendislik, fen, ekonomi, eczacılık, biyoloji ve psikoloji lisans ile bütünleşik programları için CISIA’nın birleştirilmiş İngilizce kabul sınavıdır; eski English TOLC-I, TOLC-E ve TOLC-F’nin yerini almıştır. Her biri ayrı süreli altı ardışık bölümden oluşur: Okuma ve anlama 10 soru / 30 dakika, Matematik 15 / 30, Metinler ve veriler üzerinde akıl yürütme 15 / 30, Biyoloji 10 / 20, Kimya 10 / 20 ve Fizik 5 / 10 — hesap makinesi olmadan 140 dakikada beş seçenekli toplam 65 soru. Ham puanlama doğruya +1, boşa 0 ve yanlışa −0,25 verir; her makro dönem sonunda CISIA oturum zorluğuna göre normalize edilmiş puan da açıklar. Üniversitelerde (CEnT@UNI) veya Webex gözetiminde uzaktan (CEnT@HOME) makro dönem başına en fazla bir kez girilir.',
    versionLabel:
      'CISIA CEnT-S, 1 Kasım 2026 – 31 Ekim 2027 dönemi Ekim 2026 güncellemelerine göre CISIA müfredatı ve Rules-CEnT.pdf üzerinden doğrudan doğrulandı.',
    admissionsCycle: '1 Kasım 2026 – 31 Ekim 2027 (beş makro dönem; makro dönem başına en fazla bir giriş)',
    sections: {
      'reading-and-comprehension': 'Okuma ve anlama',
      mathematics: 'Matematik',
      'reasoning-on-texts-and-data': 'Metinler ve veriler üzerinde akıl yürütme',
      biology: 'Biyoloji',
      chemistry: 'Kimya',
      physics: 'Fizik',
    },
  },
  imat: {
    name: 'IMAT - İngilizce Tıp Fakültesi Ulusal Giriş Sınavı',
    scaleLabel: '90 üzerinden IMAT puanı',
    summary:
      'İtalya devlet üniversitelerindeki İngilizce Tıp ve Cerrahi, Diş Hekimliği ve Veterinerlik lisans programları için Üniversite ve Araştırma Bakanlığı (MUR) tarafından belirlenen ve CINECA tarafından uygulanan ulusal giriş sınavıdır. İngilizce basılı tek oturumda beş seçenekli 60 soru için 100 dakika verilir: Okuma becerileri ve genel kültür 4, Mantıksal akıl yürütme 5, Biyoloji 23, Kimya 15, Fizik ve matematik 13 soru. Doğru +1,5, boş 0 ve yanlış −0,4 puanla en yüksek puan 90’dır. AB adayları için sıralamaya giriş taban puanı 20’dir; iki ayrı ulusal sıralama (Tıp/Diş Hekimliği ve Veterinerlik) yapılır.',
    versionLabel:
      '2026/27 akademik yılı İngilizce Tıp, Diş Hekimliği ve Veterinerlik IMAT sınavı; 6 Ağustos 2026 tarihli 1005 sayılı Bakanlık Kararnamesine göre doğrulandı.',
    admissionsCycle: '2026/27 akademik yılı (sınav 29 Eylül 2026’da yapıldı; 2027/28 kararnamesi henüz yayımlanmadı)',
    sections: { imat: 'IMAT' },
  },
  'digital-sat': {
    name: 'Digital SAT (College Board Dijital SAT Sınavı)',
    scaleLabel: 'SAT toplam puanı (Reading and Writing 200–800 + Matematik 200–800)',
    summary:
      'College Board’un Bluebook uygulamasında uygulanan iki aşamalı uyarlamalı sınav iki bölümden ve her biri ayrı süreli dört modülden oluşur: Reading and Writing (2 × 27 soru / 32 dakika = 64 dakikada 54 soru) ve Matematik (2 × 22 soru / 35 dakika = 70 dakikada 44 soru) — bölümler arasında 10 dakikalık tek mola ile toplam 134 dakikada 98 soru. İlk modüldeki performans ikinci modülün zorluğunu belirler; modül içinde serbestçe gezinilebilir ancak gönderilen modüle dönülemez. Her modülde puanlanmayan 2 ön deneme sorusu bulunur. Puanlar IRT ile toplam 400–1600 arasında hesaplanır ve yanlış cevaplara ceza uygulanmaz.',
    versionLabel: 'Digital SAT, Bluebook iki aşamalı uyarlamalı biçim (2026–27 sınav ve başvuru dönemi)',
    admissionsCycle: '2026–27',
    sections: {
      'rw-module-1': 'Reading and Writing — Modül 1 (yönlendirme modülü)',
      'rw-module-2': 'Reading and Writing — Modül 2 (ikinci aşama uyarlamalı modül)',
      'math-module-1': 'Matematik — Modül 1 (yönlendirme modülü)',
      'math-module-2': 'Matematik — Modül 2 (ikinci aşama uyarlamalı modül)',
    },
  },
  gre: {
    name: 'GRE General Test (ETS Genel Lisansüstü Sınavı)',
    scaleLabel: 'Verbal Reasoning ve Quantitative Reasoning ölçekli puanları (ayrı ayrı raporlanır)',
    summary:
      'Güncel kısa GRE General Test beş ayrı süreli bölümde yaklaşık 1 saat 58 dakika (118 dakika) sürer: 30 dakikalık bir Analytical Writing "Analyze an Issue" denemesi, iki Verbal Reasoning bölümü (18 dakikada 12 soru, ardından 23 dakikada 15 soru) ve iki Quantitative Reasoning bölümü (21 dakikada 12 soru, ardından 26 dakikada 15 soru) — toplam 54 puanlanan soru ve bir deneme. Verbal ve Quantitative bölüm düzeyinde uyarlamalıdır; yanlış cevaplara ceza kesilmez ve temel ekran hesap makinesi yalnızca Quantitative bölümünde kullanılabilir. Verbal ve Quantitative 130–170, Analytical Writing 0–6 arasında puanlanır.',
    versionLabel: 'Kısa GRE General Test (22 Eylül 2023 tarihli yapı; 2026–27 dönemi için doğrulandı)',
    admissionsCycle: '2026–27',
    sections: {
      'analytical-writing': 'Analytical Writing — Analyze an Issue',
      'verbal-1': 'Verbal Reasoning — Bölüm 1',
      'verbal-2': 'Verbal Reasoning — Bölüm 2',
      'quant-1': 'Quantitative Reasoning — Bölüm 1',
      'quant-2': 'Quantitative Reasoning — Bölüm 2',
    },
    noSimulationReason:
      'Bölüm soru sayıları ve süreleri (30 / 18 / 23 / 21 / 26 dakika, toplam 118 dakika) kesin olarak doğrulanmıştır; ancak ETS deneme sonrasındaki bölüm sırasını, ikinci bölüm geçiş eşiklerini veya 130–170 ham puan dönüşüm tablolarını yayımlamaz ve deneme otomatik puanlanamaz. Yayımlanmamış kuralları tahmin etmek yerine her bölümü kendi resmi süreli formatında ve seviye belirleme testi olarak sunuyoruz.',
  },
};

export const ES: Readonly<Record<string, ExamDetailsTranslation>> = {
  'cent-s': {
    name: 'CISIA CEnT-S (Ciencias, en inglés)',
    scaleLabel: 'Puntuación bruta (sin normalizar) del CEnT-S sobre 65',
    summary:
      'El CEnT-S (CISIA English Test - Sciences) es la prueba unificada en inglés de CISIA para grados y ciclos únicos en inglés en ingeniería, ciencias, economía, farmacia, biología y psicología en universidades públicas italianas, sustituyendo a los antiguos English TOLC-I, TOLC-E y TOLC-F. Consta de seis secciones consecutivas con reloj propio: Lectura y comprensión (10 preguntas en 30 min), Matemáticas (15 en 30 min), Razonamiento sobre textos y datos (15 en 30 min), Biología (10 en 20 min), Química (10 en 20 min) y Física (5 en 10 min) — 65 preguntas de cinco opciones en 140 minutos, sin calculadora. La puntuación bruta otorga +1 por acierto, 0 en blanco y −0,25 por fallo; al final de cada macroperíodo CISIA publica también una puntuación normalizada según la dificultad del modelo. Se realiza en aula (CEnT@UNI) o en remoto con supervisión Webex (CEnT@HOME), como máximo una vez por macroperíodo.',
    versionLabel:
      'CISIA CEnT-S según las modificaciones de octubre de 2026 para el ciclo 1 de noviembre de 2026 – 31 de octubre de 2027, verificado directamente en la web de CISIA y Rules-CEnT.pdf.',
    admissionsCycle: '1 de noviembre de 2026 – 31 de octubre de 2027 (cinco macroperíodos; máximo un intento por macroperíodo)',
    sections: {
      'reading-and-comprehension': 'Lectura y comprensión',
      mathematics: 'Matemáticas',
      'reasoning-on-texts-and-data': 'Razonamiento sobre textos y datos',
      biology: 'Biología',
      chemistry: 'Química',
      physics: 'Física',
    },
  },
  imat: {
    name: 'IMAT - Prueba de acceso a Medicina en inglés en Italia',
    scaleLabel: 'Puntuación IMAT sobre 90',
    summary:
      'Prueba nacional de acceso a los grados en inglés de Medicina y Cirugía, Odontología y Veterinaria en universidades públicas italianas, fijada por el Ministerio de Universidad e Investigación (MUR) y gestionada por CINECA. Es un examen único en papel de 60 preguntas con cinco opciones en 100 minutos, en inglés: Comprensión lectora y cultura general 4, Razonamiento lógico y problemas 5, Biología 23, Química 15, Física y matemáticas 13. Cada acierto suma 1,5 puntos, en blanco 0 y cada error resta 0,4, sobre un máximo de 90. Los candidatos comunitarios necesitan al menos 20 puntos para entrar en las listas nacionales.',
    versionLabel:
      'IMAT para el acceso a Medicina, Odontología y Veterinaria en inglés, curso 2026/27. Verificado con el decreto ministerial D.M. 1005 de 6 de agosto de 2026.',
    admissionsCycle: 'Curso académico 2026/27 (prueba celebrada el 29 de septiembre de 2026; el decreto de 2027/28 aún no se ha publicado)',
    sections: { imat: 'IMAT' },
  },
  'digital-sat': {
    name: 'Digital SAT (examen SAT digital de College Board)',
    scaleLabel: 'Puntuación total del SAT (Reading and Writing 200–800 + Matemáticas 200–800)',
    summary:
      'Dos secciones realizadas en la aplicación Bluebook de College Board, cada una dividida en dos módulos cronometrados por separado: Reading and Writing (2 × 27 preguntas / 32 min = 54 preguntas en 64 min) y Matemáticas (2 × 22 preguntas / 35 min = 44 preguntas en 70 min) — 98 preguntas en 134 minutos, más una pausa de 10 minutos. El rendimiento en el primer módulo determina la dificultad del segundo; dentro de un módulo puedes navegar libremente, pero una vez enviado no se puede reabrir. Cada módulo incluye 2 preguntas de pretest sin puntuación. Las puntuaciones van de 400 a 1600 mediante IRT, sin penalización por errores.',
    versionLabel: 'Digital SAT, formato adaptativo Bluebook en dos fases (ciclo 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'rw-module-1': 'Reading and Writing — Módulo 1 (módulo de orientación)',
      'rw-module-2': 'Reading and Writing — Módulo 2 (módulo adaptativo)',
      'math-module-1': 'Matemáticas — Módulo 1 (módulo de orientación)',
      'math-module-2': 'Matemáticas — Módulo 2 (módulo adaptativo)',
    },
  },
  gre: {
    name: 'GRE General Test (examen general de ETS)',
    scaleLabel: 'Puntuación escalada de Verbal Reasoning y Quantitative Reasoning (reportadas por separado)',
    summary:
      'El GRE General Test actual dura aproximadamente 1 hora y 58 minutos (118 minutos) repartidos en cinco secciones cronometradas: un ensayo de Analytical Writing "Analyze an Issue" de 30 minutos, dos secciones de Verbal Reasoning (12 preguntas en 18 min y 15 en 23 min) y dos secciones de Quantitative Reasoning (12 preguntas en 21 min y 15 en 26 min) — 54 preguntas puntuables más un ensayo. Verbal y Quantitative son adaptativos por sección, sin penalización por fallo y con calculadora básica en pantalla únicamente en Quantitative. Las escalas son 130–170 para Verbal y Quantitative y 0–6 para Analytical Writing.',
    versionLabel: 'GRE General Test corto (vigente desde el 22 de septiembre de 2023; verificado para 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'analytical-writing': 'Analytical Writing — Analyze an Issue',
      'verbal-1': 'Verbal Reasoning — Sección 1',
      'verbal-2': 'Verbal Reasoning — Sección 2',
      'quant-1': 'Quantitative Reasoning — Sección 1',
      'quant-2': 'Quantitative Reasoning — Sección 2',
    },
    noSimulationReason:
      'La duración y el número de preguntas de cada sección están verificados (30 / 18 / 23 / 21 / 26 minutos, 118 en total), pero ETS no publica el orden fijo tras el ensayo, los umbrales de salto adaptativo ni las tablas de conversión a 130–170, y el ensayo no puede corregirse automáticamente con fiabilidad. En lugar de inventar reglas no publicadas, ofrecemos cada sección cronometrada oficial por separado junto con un diagnóstico.',
  },
};

export const PL: Readonly<Record<string, ExamDetailsTranslation>> = {
  'cent-s': {
    name: 'CISIA CEnT-S (Nauki ścisłe, po angielsku)',
    scaleLabel: 'Surowy wynik CEnT-S (przed normalizacją) na 65 punktów',
    summary:
      'CEnT-S (CISIA English Test - Sciences) to ujednolicony egzamin wstępny CISIA w języku angielskim na anglojęzyczne studia licencjackie i jednolite magisterskie z inżynierii, nauk ścisłych, ekonomii, farmacji, biologii i psychologii na włoskich uczelniach publicznych, zastępujący dawne testy English TOLC-I, TOLC-E i TOLC-F. Składa się z sześciu kolejnych, osobno mierzonych sekcji: Czytanie ze zrozumieniem (10 pytań w 30 min), Matematyka (15 w 30 min), Rozumowanie na tekstach i danych (15 w 30 min), Biologia (10 w 20 min), Chemia (10 w 20 min) oraz Fizyka (5 w 10 min) — łącznie 65 pytań pięcioopcyjnych w 140 minut, bez kalkulatora. Surowa punktacja przyznaje +1 pkt za poprawną odpowiedź, 0 za brak i −0,25 za błąd; po każdym makro-okresie CISIA publikuje też wynik znormalizowany. Zdaje się w sali uczelnianej (CEnT@UNI) lub zdalnie przez Webex (CEnT@HOME), raz na makro-okres.',
    versionLabel:
      'CISIA CEnT-S według poprawek z października 2026 na cykl 1 listopada 2026 – 31 października 2027, zweryfikowany bezpośrednio w dokumentacji CISIA i Rules-CEnT.pdf.',
    admissionsCycle: '1 listopada 2026 – 31 października 2027 (pięć makro-okresów; maks. jedno podejście w makro-okresie)',
    sections: {
      'reading-and-comprehension': 'Czytanie ze zrozumieniem',
      mathematics: 'Matematyka',
      'reasoning-on-texts-and-data': 'Rozumowanie na tekstach i danych',
      biology: 'Biologia',
      chemistry: 'Chemia',
      physics: 'Fizyka',
    },
  },
  imat: {
    name: 'IMAT - egzamin wstępny na studia medyczne po angielsku we Włoszech',
    scaleLabel: 'Wynik IMAT na 90 punktów',
    summary:
      'Ogólnokrajowy egzamin wstępny na prowadzone po angielsku kierunki lekarski, lekarsko-dentystyczny i weterynaryjny na włoskich uczelniach publicznych, określany przez Ministerstwo Szkolnictwa Wyższego i Badań (MUR) i obsługiwany przez CINECA. Jest to jeden test papierowy obejmujący 60 pytań pięcioopcyjnych w 100 minut po angielsku: umiejętności czytania i wiedza ogólna 4, rozumowanie logiczne 5, biologia 23, chemia 15, fizyka i matematyka 13. Poprawna odpowiedź daje 1,5 pkt, brak odpowiedzi 0, a błędna −0,4 pkt (maksymalnie 90). Kandydaci z UE muszą uzyskać co najmniej 20 punktów, aby znaleźć się na krajowej liście rankingowej.',
    versionLabel:
      'IMAT na studia medyczne, stomatologiczne i weterynaryjne po angielsku, rok akademicki 2026/27. Zweryfikowano na podstawie dekretu D.M. 1005 z 6 sierpnia 2026.',
    admissionsCycle: 'Rok akademicki 2026/27 (egzamin odbył się 29 września 2026; dekret na 2027/28 nie został jeszcze opublikowany)',
    sections: { imat: 'IMAT' },
  },
  'digital-sat': {
    name: 'Digital SAT (egzamin cyfrowy SAT College Board)',
    scaleLabel: 'Wynik łączny SAT (Reading and Writing 200–800 + Matematyka 200–800)',
    summary:
      'Dwie sekcje rozwiązywane w aplikacji Bluebook College Board, każda podzielona na dwa osobno mierzone moduły: Reading and Writing (2 × 27 pytań / 32 min = 54 pytania w 64 min) oraz Matematyka (2 × 22 pytania / 35 min = 44 pytania w 70 min) — łącznie 98 pytań w 134 minuty plus jedna 10-minutowa przerwa. Wynik pierwszego modułu wyznacza trudność drugiego modułu; w obrębie aktywnego modułu nawigacja jest dowolna, ale zamkniętego modułu nie można otworzyć ponownie. Każdy moduł zawiera 2 nieoceniane pytania pretestowe. Wynik łączny to 400–1600 w modelu IRT, bez punktów ujemnych za błędy.',
    versionLabel: 'Digital SAT, dwuetapowy adaptacyjny format Bluebook (rok rekrutacyjny 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'rw-module-1': 'Reading and Writing — Moduł 1 (moduł kwalifikujący)',
      'rw-module-2': 'Reading and Writing — Moduł 2 (moduł adaptacyjny)',
      'math-module-1': 'Matematyka — Moduł 1 (moduł kwalifikujący)',
      'math-module-2': 'Matematyka — Moduł 2 (moduł adaptacyjny)',
    },
  },
  gre: {
    name: 'GRE General Test (egzamin ogólny ETS)',
    scaleLabel: 'Wyniki przeliczone dla Verbal Reasoning i Quantitative Reasoning (podawane osobno)',
    summary:
      'Obecna krótsza wersja GRE General Test trwa około 1 godziny i 58 minut (118 minut) w pięciu osobno mierzonych sekcjach: jedno 30-minutowe zadanie Analytical Writing „Analyze an Issue”, dwie sekcje Verbal Reasoning (12 pytań w 18 min, potem 15 pytań w 23 min) i dwie sekcje Quantitative Reasoning (12 pytań w 21 min, potem 15 pytań w 26 min) — 54 oceniane pytania oraz jeden esej. Sekcje Verbal i Quantitative są adaptacyjne na poziomie sekcji, bez punktów ujemnych za błędne odpowiedzi, a prosty kalkulator ekranowy jest dostępny wyłącznie w Quantitative Reasoning. Skala wynosi 130–170 dla obu części oraz 0–6 dla eseju.',
    versionLabel: 'Krótszy GRE General Test (obowiązujący od 22 września 2023; zweryfikowany na rok 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'analytical-writing': 'Analytical Writing — Analyze an Issue',
      'verbal-1': 'Verbal Reasoning — Sekcja 1',
      'verbal-2': 'Verbal Reasoning — Sekcja 2',
      'quant-1': 'Quantitative Reasoning — Sekcja 1',
      'quant-2': 'Quantitative Reasoning — Sekcja 2',
    },
    noSimulationReason:
      'Liczba pytań i limity czasu poszczególnych sekcji są w pełni potwierdzone (30 / 18 / 23 / 21 / 26 minut, łącznie 118), ale ETS nie publikuje stałej kolejności sekcji po eseju, progów przydziału drugiej sekcji ani tabel przeliczania na skalę 130–170, a eseju nie można rzetelnie ocenić automatycznie. Zamiast zgadywać nieopublikowane reguły, udostępniamy każdą sekcję na czas w jej oficjalnym formacie oraz test diagnostyczny.',
  },
};

export const FR: Readonly<Record<string, ExamDetailsTranslation>> = {
  'cent-s': {
    name: 'CISIA CEnT-S (Sciences, en langue anglaise)',
    scaleLabel: 'Score brut (non normalisé) du CEnT-S sur 65',
    summary:
      'Le CEnT-S (CISIA English Test - Sciences) est le concours d’entrée unifié en anglais du consortium CISIA pour les licences et cursus uniques enseignés en anglais en ingénierie, sciences, économie, pharmacie, biologie et psychologie dans les universités publiques italiennes, remplaçant les anciens English TOLC-I, TOLC-E et TOLC-F. Il comprend six sections consécutives chronométrées séparément : Compréhension écrite (10 questions en 30 min), Mathématiques (15 en 30 min), Raisonnement sur textes et données (15 en 30 min), Biologie (10 en 20 min), Chimie (10 en 20 min) et Physique (5 en 10 min), soit 65 QCM à cinq options en 140 minutes, sans calculatrice. La notation brute attribue +1 par bonne réponse, 0 pour une abstention et −0,25 par erreur ; à la fin de chaque macro-période, le CISIA publie aussi un score normalisé. Passage sur ordinateur à l’université (CEnT@UNI) ou à distance sous Webex (CEnT@HOME), une fois maximum par macro-période.',
    versionLabel:
      'CISIA CEnT-S selon les amendements d’octobre 2026 pour le cycle 1er novembre 2026 – 31 octobre 2027, vérifié directement sur le site du CISIA et dans Rules-CEnT.pdf.',
    admissionsCycle: '1er novembre 2026 – 31 octobre 2027 (cinq macro-périodes ; une tentative maximum par macro-période)',
    sections: {
      'reading-and-comprehension': 'Compréhension écrite',
      mathematics: 'Mathématiques',
      'reasoning-on-texts-and-data': 'Raisonnement sur textes et données',
      biology: 'Biologie',
      chemistry: 'Chimie',
      physics: 'Physique',
    },
  },
  imat: {
    name: 'IMAT - Concours national d’accès à Médecine en anglais en Italie',
    scaleLabel: 'Score IMAT sur 90',
    summary:
      'Le concours national d’admission aux cursus enseignés en anglais de Médecine et Chirurgie, Odontologie et Médecine vétérinaire dans les universités publiques italiennes, fixé par le ministère de l’Université et de la Recherche (MUR) et géré par CINECA. Il s’agit d’une épreuve écrite unique sur papier de 60 QCM à cinq options en 100 minutes, en anglais : Lecture et culture générale 4, Raisonnement logique et problèmes 5, Biologie 23, Chimie 15, Physique et mathématiques 13. Chaque bonne réponse rapporte 1,5 point, une abstention vaut 0 et une erreur retire 0,4 point, sur un maximum de 90. Les candidats européens doivent obtenir au moins 20 points pour figurer au classement national.',
    versionLabel:
      'IMAT pour l’admission en Médecine, Odontologie et Médecine vétérinaire en anglais, année universitaire 2026/27. Vérifié selon le décret ministériel D.M. 1005 du 6 août 2026.',
    admissionsCycle: 'Année universitaire 2026/27 (épreuve tenue le 29 septembre 2026 ; le décret 2027/28 n’est pas encore publié)',
    sections: { imat: 'IMAT' },
  },
  'digital-sat': {
    name: 'Digital SAT (examen SAT numérique du College Board)',
    scaleLabel: 'Score total SAT (Reading and Writing 200–800 + Mathématiques 200–800)',
    summary:
      'Deux sections passées dans l’application Bluebook du College Board, chacune divisée en deux modules chronométrés séparément : Reading and Writing (2 × 27 questions / 32 min = 54 questions en 64 min) et Mathématiques (2 × 22 questions / 35 min = 44 questions en 70 min), soit 98 questions en 134 minutes plus une pause de 10 minutes. La performance au premier module détermine la difficulté du second ; la navigation est libre à l’intérieur d’un module, mais tout module validé est verrouillé. Chaque module comporte 2 questions pilotes non notées. Les scores vont de 400 à 1600 par modélisation IRT, sans pénalité pour les mauvaises réponses.',
    versionLabel: 'Digital SAT, format adaptatif Bluebook en deux étapes (cycle 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'rw-module-1': 'Reading and Writing — Module 1 (module d’orientation)',
      'rw-module-2': 'Reading and Writing — Module 2 (module adaptatif)',
      'math-module-1': 'Mathématiques — Module 1 (module d’orientation)',
      'math-module-2': 'Mathématiques — Module 2 (module adaptatif)',
    },
  },
  gre: {
    name: 'GRE General Test (test général ETS)',
    scaleLabel: 'Scores étalonnés Verbal Reasoning et Quantitative Reasoning (rapportés séparément)',
    summary:
      'Le GRE General Test actuel dure environ 1 heure 58 minutes (118 minutes) sur cinq sections chronométrées : une épreuve d’Analytical Writing « Analyze an Issue » de 30 minutes, deux sections Verbal Reasoning (12 questions en 18 min puis 15 en 23 min) et deux sections Quantitative Reasoning (12 questions en 21 min puis 15 en 26 min), soit 54 questions notées plus une dissertation. Verbal et Quantitative sont adaptatifs par section, sans pénalité d’erreur, avec une calculatrice basique à l’écran en Quantitative uniquement. Les échelles vont de 130 à 170 (et 0 à 6 pour la dissertation).',
    versionLabel: 'Format court du GRE General Test (en vigueur depuis le 22 septembre 2023 ; vérifié pour 2026–27)',
    admissionsCycle: '2026–27',
    sections: {
      'analytical-writing': 'Analytical Writing — Analyze an Issue',
      'verbal-1': 'Verbal Reasoning — Section 1',
      'verbal-2': 'Verbal Reasoning — Section 2',
      'quant-1': 'Quantitative Reasoning — Section 1',
      'quant-2': 'Quantitative Reasoning — Section 2',
    },
    noSimulationReason:
      'Le nombre de questions et les durées de chaque section sont vérifiés (30 / 18 / 23 / 21 / 26 minutes, 118 au total), mais ETS ne publie ni l’ordre exact des sections après la dissertation, ni les seuils d’orientation de seconde section ni la table de conversion vers 130–170, et l’essai ne peut être corrigé automatiquement de façon fiable. Plutôt que de deviner ces règles, nous proposons chaque section chronométrée officielle ainsi qu’un diagnostic.',
  },
};
