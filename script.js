

// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı 2. Döngü Testi 2022-2023)
const questions = [
  {
    "qNumber": "1",
    "question": "Aşağıdaki antihipertansiflerden hangisi kreatinin artışına neden olur?",
    "options": [
      "Enalapril",
      "Nifedipin",
      "Amlodipin",
      "Hidralazin",
      "Nitroprussid"
    ],
    "correctAnswer": "Enalapril"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdaki durum/hastalıklardan hangisi hipertansiyon gelişme riski taşır?",
    "options": [
      "Düşük doğum ağırlıklı bebek",
      "Pnömokoksik pnömoni",
      "Sık sistit geçirme",
      "İşeme disfonksiyonu",
      "Temiz aralıklı kateter uygulanan hastalar"
    ],
    "correctAnswer": "Düşük doğum ağırlıklı bebek"
  },
  {
    "qNumber": "3",
    "question": "Aşağıda poliürinin görüldüğü hastalıkların klinik bulguları eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Distal renal tübüler asidoz - Böbrek taşı\nII. Gitelman Sendromu - Gelişme geriliği\nIII. Proksimal renal tübüler asidoz - Hipokalemiye bağlı kabızlık\nIV. Sistinozis - Gece körlüğü",
    "options": [
      "Yalnız I ve III",
      "I, II, III ve IV",
      "Yalnız III",
      "Yalnız I",
      "Yalnız I, II ve III"
    ],
    "correctAnswer": "Yalnız I ve III"
  },
  {
    "qNumber": "4",
    "question": "Aşağıdaki tübüler hastalıkların hangisinde ağır hiponatremi görülür?",
    "options": [
      "Nefronofitizis",
      "Bartter Sendromu",
      "Nefrojenik diyabet insipit",
      "Santral diyabet insipit",
      "Gitelman Sendromu"
    ],
    "correctAnswer": "Nefronofitizis"
  },
  {
    "qNumber": "5",
    "question": "Aşağıda sistemik lupus ertematozusu olan bir hastada görülebilen klinik bulgular verilmiştir. Doğruyu işaretleyiniz.\nI. Hemipleji\nII. Alopesi\nIII. Eklemlerde deformite\nIV. Malar döküntü\nV. Nefs almakla artan göğüs ağrısı",
    "options": [
      "Yalnız I, II, IV ve V",
      "I, II, III, IV, V",
      "Yalnız Il ve IV",
      "Yalnız III ve V",
      "Yalnız I, II ve III"
    ],
    "correctAnswer": "Yalnız I, II, IV ve V"
  },
  {
    "qNumber": "6",
    "question": "Beş yaşında erkek hasta altı gündür olan ateş, öksürük ve nefes darlığı yakınması ile başvurdu. Akciğer grafisinde yaygın pnömoni bulguları olan hastanın kan gazı değerleri; pH. 7,26, pCO2: 56 mmHg, HCO3: 27 mmHg şeklindedir. Oluşan kan gazı değişikliği aşağıdakilerden hangisidir?",
    "options": [
      "Solunumsal asidoz",
      "Solunumsal alkaloz",
      "Solunumsal asidoz ve metabolik alkaloz",
      "Solunumsal alkaloz ve metabolik asidoz",
      "Metabolik asidoz"
    ],
    "correctAnswer": "Solunumsal asidoz"
  },
  {
    "qNumber": "7",
    "question": "İki-üç gündür idrar yapaken yanma, sızlama, ağrı ve sık tuvalete gitme yakınması olan hastanın sabah pembe kırmızı renkli idrar yaptığı, takiben yaptığı idrarların sarı renkli olduğu, diğer yakınmalarının devam ettiği öğrenilmiştir. Fizik incelemesinde suprapubik bölgede hassasiyet dışında patolojik bulgu olmayan hastanın yapılan idrar tahlilinde pH: 5.5 Dansite: 1020 protein: eser, hemoglobin: +3 lökosit: +2 mikroskopide çok sayıda normal şekilli eritrosit ve 20-25 lökosit bulunan hastada hangi testi tercih etmezsiniz?",
    "options": [
      "Serum kompleman-3 düzeyi ölçümü",
      "İdrar kültürü",
      "İdrar kalsiyum atılımı",
      "Üriner ultrasonografi",
      "İdrar oksalat atılımı"
    ],
    "correctAnswer": "Serum kompleman-3 düzeyi ölçümü"
  },
  {
    "qNumber": "8",
    "question": "Vücutta şişlik nedeniyle başvuran çocuğun bu yakınmalar öncesinde karın ağrısı, ateş ve ishalinin olduğu, ailenin ateş düşürücü olarak ibuprofen verdiği, başvurdukları hastanede vücudunun susuz kaldığının söylendiği, yakınmalarının sebebini bulmaya yönelik radyokontrast madde kullanılarak batın tomografisi çekildiği, antibiyotik reçetelenerek evine gönderildiği ve takiben artık idrar çıkarmadığı öğrenilmiştir. Fizik incelemede kan basıncı yüksek, göz kapakları ödemli, bacaklarında orta sertlikte gode bırakıp kısa sürede normale dönen ödemi olan hastanın jugular venöz dolgunluğu, taşikardisi ve ağrılı-sert hepatomegalisi de mevcuttur. Biyokimyasal incelemede BUN: 40 mg/dL, Kreatinin: 4.2 mg/dL Sodyum: 128 mEq/L, Potasyum: 6.5 mEq/L Kan gazında pH: 7.30 HCO3: 18 mmol/L bulunmuş olup EKG'de T dalgası sivridir. Bu hasta ile ilgili aşağıdakilerde hangisi yanlıştırbulunuz.",
    "options": [
      "Bu hastanın hipertansiyonunun tedavisinde enalapril (anjiyotensin konverting enzim inhibitörleri) ilk seçenektir.",
      "Bu hastada akut böbrek hasarının etyolojisinde; dehidratasyonun da kolaylaştırıcı etkisiyle nonsteroid antiinflamatuvar ilaç ve radyokontrast madde kullanımına bağlı akut tubuler nekroz en olası tanıdır.",
      "Bu hastanın hiperpotasemisine yönelik tedavide kalsiyum glukonat'ın intravenöz yavaş infüzyonu ilk seçenektir.",
      "Bu hastanın hiponatremisine yönelik tedavide su ve tuz alımının kısıtlanması gereklidir.",
      "Bu hastada metabolik asidozun tedavisi için intravenöz sodyum bikarbonat uygulanması gerekmez."
    ],
    "correctAnswer": "Bu hastanın hipertansiyonunun tedavisinde enalapril (anjiyotensin konverting enzim inhibitörleri) ilk seçenektir."
  },
  {
    "qNumber": "9",
    "question": "Aşağıdaki aşılardan hangisinin akut bakteriyel menenjiti önlemede etkisi yoktur?",
    "options": [
      "Su çiçeği aşısı",
      "Konjüge Pnömokok aşısı",
      "Karma aşı",
      "Rekombinant Neisseria meningitidis grup B",
      "Neisseria meningitidis serogrup A, C, W, Y polisakkarit aşı"
    ],
    "correctAnswer": "Su çiçeği aşısı"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kızamık hastalığı damlacık yolu ile bulaşır.",
      "Kızamıktaki enanteme Koplik lekesi denilmektedir",
      "Kızamık virüsü Paramyxoviridea ailesinden bir RNA virüsüdür",
      "Kızamık enfeksiyonunun bulaştırıcılık süresi döküntü öncesi ve sonrası 4 gündür.",
      "Kızamık enfeksiyonunun inkübasyon süresi 8-12 gündür."
    ],
    "correctAnswer": "Kızamık hastalığı damlacık yolu ile bulaşır."
  },
  {
    "qNumber": "11",
    "question": "Aşağıdakilerden hangisi tekrarlayan akciğer enfeksiyonu nedenleri arasında yer almaz?",
    "options": [
      "Sol persistan vena cava superior",
      "Kistik Fibrozis",
      "Aspirasyon sendromu",
      "Pulmoner Sekestrasyon",
      "Kistik adenomatoid malformasyon"
    ],
    "correctAnswer": "Sol persistan vena cava superior"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdakilerden hangisi immünglobülin A vaskülitinin klinik bulgusudur?",
    "options": [
      "Alt ekstremitelerde veziküler döküntü",
      "Distal interfanlangial eklemlerde aşırı şişlik",
      "Nekrotik dijital ülseler",
      "Oral aft",
      "El sırtında lenfödem"
    ],
    "correctAnswer": "Alt ekstremitelerde veziküler döküntü"
  },
  {
    "qNumber": "13",
    "question": "Sistemik jüvenil idyopatik artritteki ateşin en az görülme süresi aşağıdakilerden hangisidir?",
    "options": [
      "İki hafta",
      "İki ay",
      "İki gün",
      "Beş gün",
      "Beş hafta"
    ],
    "correctAnswer": "İki hafta"
  },
  {
    "qNumber": "14",
    "question": "Çocukluk çağında görülen non-epileptik durumlar için, aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Non-epilepitik durumlarda, sadece nöbet sırasına EEG de epileptik aktivite görülür.",
      "Katılma nöbeti, süt çocukluğunda en sık görülen non-epileptik bir durumlardan biridir",
      "Senkop, adelosan dönemde epilepsi ile karışabilen sık görülen non-epileptik bir olaydır, uzun QT varlığı akılda tutulmalıdır.",
      "Non-epileptik durumlarda, çok nadir durumlar hariç non epileptik duruma bağlı idrar ve gaita inkontinansı görülmez",
      "Non-epileptik durumlar, bazen epilepsi ile beraber görülebilir."
    ],
    "correctAnswer": "Non-epilepitik durumlarda, sadece nöbet sırasına EEG de epileptik aktivite görülür."
  },
  {
    "qNumber": "15",
    "question": "Kronik yineleyen ürtiker benzeri kaşıntısız döküntü ve işitme kaybının eşlik ettiği otoinflamatuvar hastalık aşağıdakilerden hangisidir?",
    "options": [
      "Muckle-Wells Sendromu",
      "Sistemik lupus eritematozus",
      "Alport Sendromu",
      "İmmünglobülin A vasküliti",
      "Serum hastalığı"
    ],
    "correctAnswer": "Muckle-Wells Sendromu"
  },
  {
    "qNumber": "16",
    "question": "Çocukluk Çağı Epilepsileri ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Kompleks parsiyel nöbetler, fokal nöbet grubundandır ve nöbet sırasında bilinç açık olur",
      "West senromu, süt çocukluğu döneminin en sık görülen epileptik ensefalopatilerinden biridir.",
      "Absans epilepsisinde, genelde 4-20 sn süren, jeneralize 3 HZ'lik epileptik anomali izlenir",
      "Valproik Asid, mitokondrial hastalık kaynaklı epilepsilerde kullanımı kontrendikedir.",
      "Rolandik epilepsi, çocukluk döneminde en sık görülen idiopatik epileptik sendromlarından biridir."
    ],
    "correctAnswer": "Kompleks parsiyel nöbetler, fokal nöbet grubundandır ve nöbet sırasında bilinç açık olur"
  },
  {
    "qNumber": "17",
    "question": "Psöriatik artrit ile ilgili yanlışı işaretleyiniz.",
    "options": [
      "Eklem bulgularından önce psoriazis bulguları olmalıdır.",
      "Psöriatik bulgular eklem bulgularından sonra ortaya çıkabilir.",
      "Psöriatik döküntüler eklem bulgularıyla eş zamanlı ortaya çıkabilir.",
      "Psöriatik artrit jüvenil idyopatik artrit sınıflamasında yer alan bir artrittir.",
      "Psöriatik döküntü kulak arkasında ortaya çıkıp gözden kaçacak olursa psöriatik artrit tanısı alması gecikebilir."
    ],
    "correctAnswer": "Eklem bulgularından önce psoriazis bulguları olmalıdır."
  },
  {
    "qNumber": "18",
    "question": "4 yaşında erkek hasta idrar yolu enfeksiyonu proflaksisi olarak 2 yıldır oral 3. kuşak sefalosporin kullanıyor. Hastanın 2 aydır bacaklarında, sırtında morarmaları oluyormuş. 1 defa 5 gün önce kakasını yaparken kırmızı kanaması olmuş. Hastanın fizik muayenesinde cildinde solmak üzere olan 4-5 adet ekimozu var. Laboratuvar tetkiklerinde; Hb:12 g/dl, BK:8.000/mm3, 250.000/mm3, Periferik yaymada trombositler küme oluşturuyor, blast (-). PT:21 sn, aPTT:45 sn, INR:2.6. Bu hastada ilk defa aşağıdakilerden hangisini yaparsınız?",
    "options": [
      "Vitamin K 3 mg iv yaparım",
      "FX seviyesini isterim",
      "FVIII seviyesini isterim",
      "Fibrinojen seviyesini isterim",
      "FXIII seviyesini isterim"
    ],
    "correctAnswer": "Vitamin K 3 mg iv yaparım"
  },
  {
    "qNumber": "19",
    "question": "On iki yaşında erkek hasta, eklem ağrısı ve şişliği yakınması ile başvuruyor. Oral ve genital aftı olan hastanın akut faz yanıtı yüksek bulunuyor. Bu hastada tanınız aşağıdakilerden hangisidir?",
    "options": [
      "Behçet Hastalığı",
      "Hiperimmünglobülin D sendromu",
      "Sistemik lupus eritematozus",
      "Jüvenil ankilozan spondilit",
      "Inflamatuvar barsak hastalığı"
    ],
    "correctAnswer": "Behçet Hastalığı"
  },
  {
    "qNumber": "20",
    "question": "1 yaşında erkek hastanın 4 aydır solukluğu varmış. iştahı azalmış. sarılık olmamış. Anne sütü 2 ay almış, daha sonra formül mama ile ek gıdalara geçilmiş. Fizik muayenesinde solukluk ve 2 cm splenomegalisi var. Hb:6.7 g/dl BK:7.800/mm3, trom.350.000/mm3, retikülosit:%0.5, MCV: 56 fl, eritrosit: 3.500.000/mm3. Bu hastada en muhtemel tanınız nedir?",
    "options": [
      "demir eksikliği anemisi",
      "beta talasemi major",
      "beta talasemi minör",
      "sideroblastik anemi",
      "Kurşun intoksikasyonu"
    ],
    "correctAnswer": "demir eksikliği anemisi"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hemofili de kanama zamanı uzar",
      "TipIIB von Wille Brand hastalığında (vWBH) trombositopeni olur",
      "Tip III vWBH'da plazmada FVIII seviyesi saptanamaz",
      "Klineferter sendromlu kızlarda FVIII eksikliği görülebilir",
      "Hemofilide PT uzamaz"
    ],
    "correctAnswer": "Hemofili de kanama zamanı uzar"
  },
  {
    "qNumber": "22",
    "question": "Ekstremitelerde eritema nodozum yakınması ile başvuran hastada aşağıdakilerden hangi hastalık akla gelmelidir?",
    "options": [
      "Inflamatuvar barsak hastalığı",
      "PFAPA (periyodik ateş aftöz stomatit farenjit adenit sendromu)",
      "Eozinofilik granülomatöz polianjiitis",
      "Takayasu Hastalığı",
      "Kawasaki Hastalığı"
    ],
    "correctAnswer": "Inflamatuvar barsak hastalığı"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi spinal musküler atrofi tip1 için yanlıştır?",
    "options": [
      "otozomal dominant kalıtım",
      "dilde fasikülasyon",
      "hipotonik bebek",
      "akraba evliliğinin risk oluşturması",
      "kesin tanısının genetik olarak konulabileceği"
    ],
    "correctAnswer": "otozomal dominant kalıtım"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdakilerden hangisi tüberosklerozun major kriterlerinden değildir?",
    "options": [
      "kenfeti şeklindeki deri lezyonları",
      "fasial anjiofibroma",
      "deride sagreen patch adı verilen portakal kabuğu görünüm",
      "kortikal tüberler",
      "kardiyak rabdomiyom"
    ],
    "correctAnswer": "kenfeti şeklindeki deri lezyonları"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerin hangi eşleşme yanlıştır?",
    "options": [
      "18 aylık bebek- destekli oturabilir",
      "vertikal tutuş- hipotoni açısından bilgi verir",
      "dilde fasikülasyon- SMA tip1",
      "3 aylık bebek - başını dik tutabilir",
      "8 aylık bebek- destekli oturabilir"
    ],
    "correctAnswer": "18 aylık bebek- destekli oturabilir"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Demir eksikliği anemisi (DEA) 2. evrede Hemoglobin seviyesi normaldir",
      "MCV/KK>12 ise hastada talasemi taşıyıcılığı düşünülmelidir",
      "Demir terminal ileumdan emilir",
      "Total gastrektomi yapılan hastalar DEA gelişmesi açısından takip edilmelidirler",
      "Kronik hastalık anemisinde serum demir bağlama kapasitesi artmıştır"
    ],
    "correctAnswer": "Demir eksikliği anemisi (DEA) 2. evrede Hemoglobin seviyesi normaldir"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Holo transkobalamin, vitamin B12 nin hücre içi aktif metabolitidir",
      "Plazmadaki vit-B12 nin %80 ni transkobalamin -1 tarafından taşınır",
      "Metil kobalamin, homosisteinden metionin sentezinde kofaktör olarak rol oynar",
      "İdrarda protein, vit-B12 eksikliği olan hastalarda bakılması gereken bir tetkikdir",
      "Mitokondride vit-B12 nin aktif formu adenozil kobalamindir"
    ],
    "correctAnswer": "Holo transkobalamin, vitamin B12 nin hücre içi aktif metabolitidir"
  },
  {
    "qNumber": "28",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39°C, > 3 ay, beyaz küre > 20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangisi boğmaca hastalığına neden olan toksinlerden biri değildir?",
    "options": [
      "Eksfolyatif toksin",
      "Pertussis toksini",
      "Filamantöz hemaglutinin",
      "Adenilat siklaz",
      "Pertaktin"
    ],
    "correctAnswer": "Eksfolyatif toksin"
  },
  {
    "qNumber": "30",
    "question": "6-12 aylık bebeklerin tamamlayıcı beslenmesinde aşağıdaki gıdalardan hangisi veya hangilerini tercih etmemeliyiz?\nI. Tuzlu, baharatlı yiyecekler\nII. Nitrit, nitratlı gıdalar\nIII. Bal\nIV. İnek sütü\nV. Yumurta sarısı",
    "options": [
      "I-II-III-IV",
      "I-II-IV",
      "I-II-III-IV-V",
      "III-IV-V",
      "I-II-III"
    ],
    "correctAnswer": "I-II-III-IV"
  },
  {
    "qNumber": "31",
    "question": "Renal Fankoni Yapan Metabolik Hastalıklardan değildir?",
    "options": [
      "Hunter Sendromu",
      "Galaktozemi",
      "Tirozinemi Tip I",
      "Herediter Früktoz İntöleransı",
      "Lowe Sendromu"
    ],
    "correctAnswer": "Hunter Sendromu"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi ter testinde yalancı negatif sonuca neden olmaz?",
    "options": [
      "Hipotiroidi",
      "Malnutrisyon",
      "Dilüsyon",
      "Hiponatremi",
      "Ödem"
    ],
    "correctAnswer": "Hipotiroidi"
  },
  {
    "qNumber": "33",
    "question": "10 yaşında kız hasta boy kısalığı şikayeti ile başvuruyor. Hastanın tartı: 23 kg (3p) (-1,8 SDS), boy: 115 cm (<3p) (-3.5 SDS) saptanıyor. Fizik muayenesinde inspeksiyon ile değerlendirmesinde yele boyun, düşük saç çizgisi, ayrık meme başları saptanıyor. Kardiyak incelemesinde aort koarktasyonu tespit ediliyor. Hastadaki ön tanınız nedir?",
    "options": [
      "Turner Sendromu",
      "Hurler Sendromu",
      "Hipotiroidi",
      "Klippel Feil Sendromu",
      "Çölyak Hastalığı"
    ],
    "correctAnswer": "Turner Sendromu"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdakilerden hangisinin, Dekompanse Hipovolemik Şokta olan hastada görülmesi beklenmez ?",
    "options": [
      "Solunum sistemi muayenesinde akciğerde raller duyulması",
      "Taşikardi",
      "Kapiller dolum zamanının uzaması",
      "Oligüri",
      "hipotansiyon"
    ],
    "correctAnswer": "Solunum sistemi muayenesinde akciğerde raller duyulması"
  },
  {
    "qNumber": "35",
    "question": "Oral Rehidratasyon Sıvısı (ORS) ve parenteral sıvı tedavisi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "ORS, ishalli hastada Peristaltik hareketlerin artmasını sağlar",
      "ORS, ishalli dehidrate hastada kalori kaybını azaltır",
      "Hafif-orta derece dehidrate olan çocukların çoğu oral rehidratasyonla başarıyla düzeltilebilir",
      "ORS tedavisi ucuzdur ve uygulanması için girişimsel işleme gerek yoktur",
      "Hastada şok belirtileri varsa ilk tercih edilecek tedavi yöntemi parenteral sıvı tedavisidir"
    ],
    "correctAnswer": "ORS, ishalli hastada Peristaltik hareketlerin artmasını sağlar"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdaki hastalardan hangisine çölyak hastalığı açısından tarama yapmaya gerek yoktur?",
    "options": [
      "Ailevi akdeniz ateşi olan 15 yaşında kız hasta",
      "3 aydır demir tedavisi almasına rağmen hemoglobin değerleri yükselmeyen 5 yaşında kız hasta",
      "Kardeşinde çölyak hastalığı çıkan 6 yaşında erkek hasta",
      "Tip 1 diyabetes mellitus tanısı almış 10 yaşında kız hasta",
      "Osteopenisi tespit edilen 12 yaşında erkek hasta"
    ],
    "correctAnswer": "Ailevi akdeniz ateşi olan 15 yaşında kız hasta"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi akut karaciğer yetmezliği için yanlıştır?",
    "options": [
      "INR' si yüksek olan her hastaya sevk öncesi taze donmuş plazma verilmelidir.",
      "Etiyolojide ilk sırada enfeksiyonlar ve ilaçlar yer almaktadır.",
      "K vitaminine cevap vermeyen koagülopati vardır.",
      "Akut karaciğer yetmezliği kriterleri taşıyan her hasta acilen karaciğer nakil merkezine sevk edilmelidir.",
      "Hasta hipoglisemi, hiponatremi ve hipofostatemi açısından yakın takip edilmelidir."
    ],
    "correctAnswer": "INR' si yüksek olan her hastaya sevk öncesi taze donmuş plazma verilmelidir."
  },
  {
    "qNumber": "38",
    "question": "32 haftalık doğum sonrası 20 gün yoğun bakımda kalan ve bu sürenin bir haftasında mekanik ventilatör ile solunum desteği aldığını öğrendiğiniz 7 aylık erkek hastayı muayene ediyorsunuz. Anamnezde anne baba arasında birinci derece kan bağı olduğunu öğrendiniz. Sağlıklı yedi yaşında bir kız kardeşi var; 2 yaşındaki erkek kardeşinin henüz yürümediğini, konuşmadığını öğrendiniz. Muayenenizde çevreye ilgisi ve algısı iyi, baş tutması var, destekli oturabiliyor desteksiz oturması yok, cisim takibi iyi ve sesler çıkarabiliyor. Derin tendon refleksleri artmış. Sol el tercihi biraz daha öne çıkıyor. Bu hastanın muhtemel serebral palsi riskini değerlendirirken size göre serebral palsiyi destekleyen anamnez bilgileri ve bulgular hangi şıkta tamamiyle doğrudur?",
    "options": [
      "Erken doğum öyküsü, 1. motor nöron tutulum bulguları, hemiparezi",
      "Erken doğum öyküsü, hala desteksiz oturamıyor olması, akrabalık öyküsü",
      "Akrabalık öyküsü, hasta kardeş varlığı, hala oturamıyor oluşu",
      "Hasta kardeş varlığı, 1. motor nöron tutulum bulguları, hemiparezi varlığı",
      "Akrabalık öyküsü, çevreye ilginin iyi olması, desteksiz oturamıyor oluşu"
    ],
    "correctAnswer": "Erken doğum öyküsü, 1. motor nöron tutulum bulguları, hemiparezi"
  },
  {
    "qNumber": "39",
    "question": "Gelişimin bazı noktalarında karşılaşabilecek problemler ve bu problemlerin altında yatabilecek olan santral sinir sistemi konjenital malformasyonları eşleştirmesinden hangisi doğrudur?",
    "options": [
      "Vezikoüreteral reflü meningomyelosel",
      "Hemiparezi- meningosel",
      "Parmak ucu yürüme- akuaduktal stenoza bağlı konjenital hidrosefali",
      "Dirençli nöbetler- kavum septum pellusidum",
      "Makrosefali- Hipoksik iskemik ensefalopati"
    ],
    "correctAnswer": "Vezikoüreteral reflü meningomyelosel"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangisi yenidoğanda en sık tromboemboli sebebidir?",
    "options": [
      "Umblikal kateter",
      "MTHFR mutasyonu",
      "Homosistinüri",
      "Faktör XIII polimorfizmi",
      "Antifosfolipit sendromu"
    ],
    "correctAnswer": "Umblikal kateter"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdaki konjenital enfeksiyonlardan hangisinde trombositopeni görülmez ?",
    "options": [
      "Adenovirus",
      "Listeria monositogenez",
      "Toksoplazma",
      "Rubella",
      "HIV"
    ],
    "correctAnswer": "Adenovirus"
  },
  {
    "qNumber": "42",
    "question": "İnme ile gelen bir hastada aşağıdaki semptomlardan hangisi beklenmez?",
    "options": [
      "Paraparezi",
      "Afazi",
      "Hemiparezi",
      "Baş ağrısı ve kusma",
      "Bilinç değişikliği ve nöbet"
    ],
    "correctAnswer": "Paraparezi"
  },
  {
    "qNumber": "43",
    "question": "Postenfeksiyöz nörolojik hastalıklarla ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Akut dissemine ensefalomiyelitte suçiçeği en sık nedendir.",
      "İmmünolojik mekanizmalar sorumludur.",
      "Santral veya periferde ya da her ikisinde miyelin etkilenir.",
      "Santral etkilenme varsa, beyin ak maddede demiyelinizan lezyonlar izlenir.",
      "Guillain Barre sendromunda, nonspesifik enfeksiyondan 1-4 hafta sonra bulgular ortaya çıkar."
    ],
    "correctAnswer": "Akut dissemine ensefalomiyelitte suçiçeği en sık nedendir."
  },
  {
    "qNumber": "44",
    "question": "Aşağıdakilerden hangisi hızlı etkili insülin analoğudur?",
    "options": [
      "Insulin glulisin",
      "İnsülin detemir",
      "İnsülin glarjin",
      "Kristalize insülin",
      "İnsülin lente"
    ],
    "correctAnswer": "Insulin glulisin"
  },
  {
    "qNumber": "45",
    "question": "Nöbet geçirme yakınması ile getirilen 2 yaşındaki bir erkek çocuğun muayenesinde; el bilekleri geniş, raşitik rosary ve o-bacak deformitesi mevcut. Laboratuvar incelemesinde; serum kalsiyumu 7.1 mg/dl, magnezyum 2.2 mg/dl, alkalen fosfataz 555 U/L, fosfat 2.8 mg/dl, parathormon 655 pg/ml, 25(OH)D vitamini 32 ng/ml, 1,25(OH)2D vitamini 2.2 pg/ml (N 25-100) saptanıyor. El bilek ve diz grafisinde metafizer genişleme ve düzensizlik olan bu çocuk için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "D vitamini bağımlı rikets tip 1A",
      "Nutrisyonel rikets",
      "D vitamini bağımlı rikets tip 2A",
      "X'e bağlı dominant hipofosfatemik rikets",
      "Otozomal resesif hipofosfatemik rikets"
    ],
    "correctAnswer": "D vitamini bağımlı rikets tip 1A"
  },
  {
    "qNumber": "46",
    "question": "Aşağıdakilerden hangisi hipokalseminin klinik bulgularındandır?",
    "options": [
      "Papil ödemi",
      "Poliüri",
      "Konstipasyon",
      "Hematüri",
      "Dehidtratasyon"
    ],
    "correctAnswer": "Papil ödemi"
  },
  {
    "qNumber": "47",
    "question": "Hızlı nefes alma, halsizlik ve kusma yakınması ile getirilen 7 yaşındaki bir erkek çocuğun muayenesinde. genel durumu orta, bilinç açık, orta derecede dehidratasyonu mevcut. Laboratuvarında serum glukoz 450 mg/dl sodyum 133 mEq/L, klorür 101 mEq/L, potasyum 4.4 mEq/L, kan gazında pH 7.14, HCO3 12 mmol/l idrarda keton 3+ ve glukozüri saptanıyor. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Anyon açığı 20'dir",
      "Ağır diyabetik ketoasidoz tablosundadır",
      "Efektif osmolalitesi 350 mosm/kg H2O",
      "Hiperosmolalitesi nedeniyle insülin tedavisi verilmemelidir",
      "Hiperglisemi ve ketozis tablosundadır"
    ],
    "correctAnswer": "Anyon açığı 20'dir"
  },
  {
    "qNumber": "48",
    "question": "Konjenital adrenal hiperplazi nedenlerinden 21-OHlaz eksikliği için verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Hipertansiyon izlenir.",
      "Kız çocuklarında ambigus genitalya nedenlerindendir.",
      "Sıklıkla tuz kaybı ile seyreder.",
      "Tuz kaybettiren formda hiponatremi ve hiperpotasemi izlenir.",
      "Tarama testi ile erken tanı konulabilir."
    ],
    "correctAnswer": "Hipertansiyon izlenir."
  },
  {
    "qNumber": "49",
    "question": "Dokuz yaşında bir erkek çocuk 3-4 ay önce başlayan genital kıllanma, hızlı büyüme ve ter kokusu yakınmasıyla getiriliyor. Fizik muayenesinde; genel durumu iyi, nörolojik sistemle ilişkili patolojik bulgu yok, aksiller kıllanması yok, pubik kıllanma evresi 3, bilateral testis volümü 8 ml saptanıyor. Bu çocuk için aşağıdakilerden hangisi öncelikle değerlendirilmelidir?",
    "options": [
      "Kemik yaşı",
      "Serum IGF-1 düzeyi",
      "Serum 17-hidroksi progesteron düzeyi",
      "Beyin MRG",
      "Serum ACTH düzeyi"
    ],
    "correctAnswer": "Kemik yaşı"
  },
  {
    "qNumber": "50",
    "question": "Konjenital hipotiroidi ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Vakaların çoğu yenidoğan döneminde semptomatiktir.",
      "Tiroid disgenezisi vakaların büyük kısmından sorumludur.",
      "Guatr izlenebilir.",
      "lyot maruziyeti kaynaklı olabilir",
      "Özellikle tiroid disgenezisinde eşlik edebilecek dismorfik bulgular açısından dikkatli olunmalıdır."
    ],
    "correctAnswer": "Vakaların çoğu yenidoğan döneminde semptomatiktir."
  }
];

// Soruların devamı...
questions.push(
  {
    "qNumber": "51",
    "question": "Aşağıdaki hastalıklardan hangisi gecikmiş ergenliğe neden olmaz?",
    "options": [
      "McCune Albright sendromu",
      "Kallman sendromu",
      "Turner sendromu",
      "Çölyak hastalığı",
      "Anoreksi nervoza"
    ],
    "correctAnswer": "McCune Albright sendromu"
  },
  {
    "qNumber": "52",
    "question": "Konjenital hipotiroidi tedavisinde aşağıdakilerden hangisi kullanılır?",
    "options": [
      "Levotiroksin",
      "Salisilat",
      "Glukokortikoid",
      "Fenitoin",
      "Fenobarbital"
    ],
    "correctAnswer": "Levotiroksin"
  },
  {
    "qNumber": "53",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdakilerden hangisi \"46,XX cinsel gelişim bozukluğu\"nu destekleyen bir fizik muayene bulgusudur?",
    "options": [
      "Kliteromegali",
      "Hipospadias",
      "Epispadias",
      "Inguinal kanalda palpabl gonad",
      "Pubik kıllanma"
    ],
    "correctAnswer": "Kliteromegali"
  },
  {
    "qNumber": "55",
    "question": "Yenidoğan fizik muayenesi için aşağıdan verilen bilgilerden hangisi doğrudur?",
    "options": [
      "Polihidranlıyoruzlu fetüste doğum sonrası özofagus atrezisi araştırılmalıdır",
      "Gebelik yaşı 30 hafta olan bebek aşırı preterm olarak kabul edilir",
      "Doğum sonrasında bebekler ilk 3 saat aşırı uyanıktır sonra uykuya dalarlar",
      "Tip 1 diyabetli kadına gebe kalmadan 2 ay önce 0.4 miligram folik asit başlamalıdır",
      "Doğum sonrası ilk 4 saat içinde dışkısını yapmayan bebek mutlaka araştırılmalıdır"
    ],
    "correctAnswer": "Polihidranlıyoruzlu fetüste doğum sonrası özofagus atrezisi araştırılmalıdır"
  },
  {
    "qNumber": "56",
    "question": "Yenidoğan komisyonlarının en sık görülen tipi olan Subtle (Amorf) nöbet çok farklı bulgularla kendini gösterebilir. Aşağıdakilerden hangisi bu bulgulardan biri değildir?",
    "options": [
      "Spontan gülümseme atakları",
      "Beslenmeyen bebekte hıçkırık atakları",
      "Erkek bebekte penis ereksiyonu",
      "Pedal çevirme hareketleri",
      "Gözlerde nistagmus atakları"
    ],
    "correctAnswer": "Spontan gülümseme atakları"
  },
  {
    "qNumber": "57",
    "question": "Aşağıda verilenlerden hangisi doğum odasında canlandırma uygulanmış olan bir bebekte doğumdan sonra gelişmesi beklenen klinik patolojilerinden biri değildir?",
    "options": [
      "Umbilikal herni",
      "Miyokard enfarktüsü",
      "Persistan fetal dolaşım",
      "Sürrenal yetmezlik",
      "Konvülsiyon"
    ],
    "correctAnswer": "Umbilikal herni"
  },
  {
    "qNumber": "58",
    "question": "28 haftalık olarak doğrultulan bir yenidoğan bebeğin canlandırılması için aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Kan basıncı düşerse serebral iskemiyi önlemek için serum fizyolojik hızlı verilmelidir",
      "Canlandırmada en az 2 kişi görev almalı ve bunların biri bütün basamakları bilmelidir",
      "Başlangıç basamaklarında kurulamadan boynuna kadar polietilen poşete konulmalıdır",
      "Canlandırma esnasında entübe edilmiş ise canlandırma bitiminde surfaktan verilmelidir",
      "Başlangıç basamakları yapıldığında hala solunumu yok ise taktil uyaran verilmelidir"
    ],
    "correctAnswer": "Kan basıncı düşerse serebral iskemiyi önlemek için serum fizyolojik hızlı verilmelidir"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Çocukluk çağı sitopenilerinin en sık nedeni malinitelerdir",
      "Sitopeni etyolojisinde ayrıntılı muayene yapılmalı, vücutta cafeole lekeleri varsa Fanconi aplastik anemisi düşünülmelidir",
      "Çocukluk çağı enfeksiyonları sitopenilerin önemli bir nedenidir",
      "Diskeratozis konjenita pansitopeni ile gidebilen kalıtsal kemik iliği yetmezliğidir",
      "Ağır aplastik anemide nötrofil sayısı <500/mm3\"tor"
    ],
    "correctAnswer": "Çocukluk çağı sitopenilerinin en sık nedeni malinitelerdir"
  },
  {
    "qNumber": "60",
    "question": "8 yaş erkek hasta, acil servise ateş, halsizlik ve boyunda şişlik şikayetleri ile geliyor. Muayenesinde her iki servikal bölgede yaklaşık 2x3 cm LAP olan hastanın traubesi kapalı ve karaciğer ve dalak 2-3 cm ele geliyor. Labaratuvarında Hb: 11 gr/dl, WBC:3400/MM3, trombosit: 100.000/mm3. Hasta ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım",
      "Hastada mutlaka periferik yayma bakarım",
      "Hasta malinite olabilir, periferik yayma yapar, gerekirse kemik iliği aspirasyon incelemesi yaparım",
      "Hasta EBV enfeksiyonu geçiriyor olabilir",
      "Hasta EBV geçiriyorsa pariferik yaymada Downey hücreleri görülebilir."
    ],
    "correctAnswer": "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım"
  },
  {
    "qNumber": "61",
    "question": "Aşağıda Yenidoğanın Solunum sistemi hastalıkları ile ilgili bazı bilgiler verilmiştir. Bunlardan doğru olanı işaretleyiniz. (MAS: Mekonyum aspirasyon sendromu, PFD: Persistan fetal dolaşım, RDS: Respiratuar distres sendromu, YAH: Yaş akciğer hastalığı)",
    "options": [
      "MAS'da atelektazi, RDS, hava kaçakları ve bronkospazm gelişebilir",
      "Diyabetik anne bebeklerinde Fosfatidil kolin eksikliğine bağlı RDS gelişir",
      "Geç neontal pnömoninin kliniği erken pnömoniye göre daha çok sepsise benzer",
      "YAH'da kan gazlarında orta dereceya kadar hiperkarbi görülebilir",
      "Intrauterin hayatta Prostaglandin E1 analoğu alan annenin bebeğinde PFD gelişir"
    ],
    "correctAnswer": "MAS'da atelektazi, RDS, hava kaçakları ve bronkospazm gelişebilir"
  },
  {
    "qNumber": "62",
    "question": "İki günlük, kritik konjenital kalp hastalığı olmayan ve 28 haftalık olarak doğmuş premature bir bebekte hemodinamik anlamlı duktus tedavisinde aşağıdakilerden hangisi kullanılır?",
    "options": [
      "Indometazin",
      "Dobutamin",
      "Naloksan",
      "Betametazon",
      "Alprostadil"
    ],
    "correctAnswer": "Indometazin"
  },
  {
    "qNumber": "63",
    "question": "Sarılıkla başvuran bir yenidoğanda serum T/D bilirubin seviyesini 18.9/5.6 mg/dl olarak ölçtünüz. Bunun nedeni aşağıdakilerden hangisi olamaz?",
    "options": [
      "Fenilketonüri",
      "Galaktozemi",
      "Kistik fibrozis",
      "Alfa 1 antitripsin eksikliği",
      "Trozinemi"
    ],
    "correctAnswer": "Fenilketonüri"
  },
  {
    "qNumber": "64",
    "question": "Hangisi Bronşial astımda kontrol düzeyini belirlemede kullanılan bir ölçüt değildir?",
    "options": [
      "Soğuk algınlığı dönemleri dışında hışıltı olup olmaması",
      "Gündüz şikayetlerinin sayısı",
      "Gündüz bronkodilatör ihtiyacı sayısı",
      "Gece şikayetinin olup olmaması",
      "Aktivite kısıtlamasının olup olmaması"
    ],
    "correctAnswer": "Soğuk algınlığı dönemleri dışında hışıltı olup olmaması"
  },
  {
    "qNumber": "65",
    "question": "Hangisi, Atopik dermatitli hastalarda dermatit atağını en çok tetikleyebilecek mikroorganizmalardan biridir?",
    "options": [
      "Herpes simpleks virüs",
      "Rotavirüs",
      "Rinovirüs",
      "Influenza virüs",
      "Staphylococcus epidermidis"
    ],
    "correctAnswer": "Herpes simpleks virüs"
  },
  {
    "qNumber": "66",
    "question": "Son iki yıldır ilkbahar ve sonbaharda üçer hafta süreyle haftada 2-3 gün burun akıntısı, hapşırık, burun tıkanıklığı şikayetleri olan ve bu dönemlerde okula gidemeyen 10 yaşında bir erkek çocukta allerjik rinitin süre ve şiddetine göre sınıflandırması hangisidir?",
    "options": [
      "Aralıklı şiddetli",
      "Devamlı şiddetli",
      "Aralıklı hafif",
      "Devamlı hafif",
      "Devamlı orta"
    ],
    "correctAnswer": "Aralıklı şiddetli"
  },
  {
    "qNumber": "67",
    "question": "Aşağıdaki ifadelerden hangisi anafilaksi tanısı için doğru değildir?",
    "options": [
      "Atak sırasında triptaz yüksek değilse anafilaksi değildir",
      "Anafilaksi tanısında hastalık öyküsü esastır",
      "Ürtiker ve/veya anjioödem olmadan da anafilaksi gelişebilir",
      "Duyarlı allerjenle karşılaştıktan sonraki 2 saat içinde sadece hipotansiyon gelişmesi anafilaksi tanısı için yeterlidir",
      "Ani olarak ortaya çıkan ürtiker ve / veya anjioödem olan bir hastada birlikte stridor varsa anafilaksi tanısı konmalıdır"
    ],
    "correctAnswer": "Atak sırasında triptaz yüksek değilse anafilaksi değildir"
  },
  {
    "qNumber": "68",
    "question": "Ev tozu akarına duyarlı bronşial astımlı bir hastada allerjen spesifik immünoterapi (allerjen aşı tedavisi) uygulandıktan 20 dakika sonra vizing (hışıltı) gelişmiştir. Bu hastada tedaviye aşağıdakilerden hangisi ile başlamak gerekir?",
    "options": [
      "İntramüsküler adrenalin",
      "Nebülize salbutamol",
      "Nebülüze salbutamol + oral metilprednizolon",
      "Nebülüze salbutamol + oral metilprednizolon + oksijen",
      "Nebülüze salbutamol + oral metilprednizolon + antihistamin + oksijen"
    ],
    "correctAnswer": "İntramüsküler adrenalin"
  },
  {
    "qNumber": "69",
    "question": "Aşağıdakilerden hangisi intrauterin gelişme geriliği olan bebeklerde erken yenidoğan dönemde görülebilecek komplikasyonlar arasında sayılamaz?",
    "options": [
      "Bronkopulmoner displazi",
      "Hipoglisemi",
      "Hipokalsemi",
      "Respiruvar distres sendromu",
      "Yenidoğanın geçici takipnesi"
    ],
    "correctAnswer": "Bronkopulmoner displazi"
  },
  {
    "qNumber": "70",
    "question": "Postnatal izleminde 36. saatte laringospazmı gelişen ve takibinde nöbet geçiren bir diyabetik anne bebeğinde baktığınız kan şekeri normoglisemik aralıkta saptanıyor. Bu hastada bu tabloya yol açabilecek akut metabolik sorun aşağıdakilerden hangisi olabilir?",
    "options": [
      "Hipokalsemi",
      "Hipokalemi",
      "Hiponatremi",
      "Hipoürisemi",
      "Hiperbilurubinemi"
    ],
    "correctAnswer": "Hipokalsemi"
  },
  {
    "qNumber": "71",
    "question": "Ürtiker için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Solar ürtiker plakları genellikle yüz, eller, kollar gibi güneşe sürekli maruz kalan kısımlarda oluşur.",
      "Dermatografizm en sık fiziksel (uyarılabilir) ürtiker tipidir.",
      "Kronik ürtikerlerin çoğunluğu idiopatiktir.",
      "Çocuklarda akut ürtikerin en sık etkeni enfeksiyonlardır.",
      "Terlemeye neden olacak kadar vücut sıcaklığını arttıran durumlar kolinerjik ürtikerin en önemli uyaranlarıdır."
    ],
    "correctAnswer": "Solar ürtiker plakları genellikle yüz, eller, kollar gibi güneşe sürekli maruz kalan kısımlarda oluşur."
  },
  {
    "qNumber": "72",
    "question": "Hangi organın doğum travmasına bağlı kanamasında, ayırıcı tanı için HVA, VMA bakılması gerekir?",
    "options": [
      "Sürrenal",
      "Renal",
      "Karaciğer",
      "Dalak",
      "Testis"
    ],
    "correctAnswer": "Sürrenal"
  },
  {
    "qNumber": "73",
    "question": "1. Ventrikülerseptal defektler için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "En sık muskülerseptumda görülür",
      "Pansistolik üfürüm duyulur",
      "İzlemde üfürümün azalıyor olması pulmoner hipertansiyon lehine alınabilir",
      "İlerleyici pulmoner hipertansiyon saptanması kapatılma endikasyonudur",
      "Kontrol altına alınamayan kalp yetmezliği erken kapatılma endikasyonudur"
    ],
    "correctAnswer": "En sık muskülerseptumda görülür"
  },
  {
    "qNumber": "74",
    "question": "1. Gebeliğin 18. Haftasında yapılan fetal ekokardiyografide komple tatriyoventrikülerseptaldefekt saptanıyorsa, aile özellikle aşağıdaki sendromlardan hangisi yönünden uyarılmalıdır?",
    "options": [
      "Downsendromu",
      "Turnersendromu",
      "Marfansendromu",
      "Trizomi 18",
      "Trizomí 13"
    ],
    "correctAnswer": "Downsendromu"
  },
  {
    "qNumber": "75",
    "question": "1. Akut romatizmal ateş (ARA) için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Başka bir nedene bağlanamayan izole Sydenhamkorealı hastalara benzatin penisilin proflaksisi başlanmasına gerek yoktur",
      "Ülkemiz ARA yönünden orta-yüksek riskli ülkedir",
      "Ülkemiz için başka bir nedene bağlanamayan aseptik monoartirit majör bulgu olarak alınabilir",
      "ARA düşünülen bütün hastalara ekokardiyografi yapılması gerekir",
      "Klinikte en geç beliren majör bulgu Sydenhamkoreasıdır"
    ],
    "correctAnswer": "Başka bir nedene bağlanamayan izole Sydenhamkorealı hastalara benzatin penisilin proflaksisi başlanmasına gerek yoktur"
  },
  {
    "qNumber": "76",
    "question": "1. Çocuklarda supraventriküler taşikardiyi sonlandırmak amacıyla ilk tercih edilecek ilaç aşağıdakilerden hangisidir?",
    "options": [
      "Adenozin",
      "Amiodarone",
      "Propranolol",
      "Digoksin",
      "Lidokain"
    ],
    "correctAnswer": "Adenozin"
  },
  {
    "qNumber": "77",
    "question": "1. Fallottetralojisi için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Cerrahi düzeltme sonrası hastalara endokarditproflaksisi önerilmez",
      "Pulmoner kanlanma azalmıştır",
      "Pulmoner (infundibuler) darlığa bağlı sistolikejeksiyon üfürümü duyulur",
      "Telekardiyografide tahta pabuç görünümü oluşur",
      "Çomak parmak gelişir"
    ],
    "correctAnswer": "Cerrahi düzeltme sonrası hastalara endokarditproflaksisi önerilmez"
  },
  {
    "qNumber": "78",
    "question": "1. Atriytalseptaldefektler (ASD) için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Ek patoloji yoksa akım yönü sağdan sola doğrudur",
      "En sık ostiumsekundum tip ASD görülür",
      "Özellikle ostiumsekundum tip ASD'ler kendiliğinden kapanabilir",
      "Sternum sol üst bölgede sistolikejeksiyon üfürümü alınabilirbilir",
      "İkinci kalp sesinde sabit çiftleşme oluşabilir"
    ],
    "correctAnswer": "Ek patoloji yoksa akım yönü sağdan sola doğrudur"
  },
  {
    "qNumber": "79",
    "question": "8 yaş kız hasta, solukluk, ders başarısında düşme, unutkanlık şikayetleri ile başvurdu. Fizik muayenesinde solukluk dışında özellik olmayan hastanın labaratuvarında Hb:7,2 gr/dl, WBC:3400/MM3, trombosit sayısı 140.000/mm3, MCV 84, LDH:745 U/I, B 12: 114 mg/dl. Bu hasta ile ilgili hangisi yanlıstır?",
    "options": [
      "Hastada B 12 eksikliği vardır, B 12 tedavisi verip gönderirim.",
      "Hastanın normokromnormositer anemi açısından ayırıcı tanısı yapılmalıdır.",
      "Hastada hem demir eksikliği, hem B 12 eksikliği olabilir.",
      "Hastanın sitopenisi ağır B 12 eksikliğine bağlı olabilir",
      "Hastada yükselen LDH B 12 eksikliğine bağlı inefektif eritropoeze bağlı olabilir. Ancak periferik yayması hemoliz ve malinite açısından dikkatle incelenmelidir."
    ],
    "correctAnswer": "Hastada B 12 eksikliği vardır, B 12 tedavisi verip gönderirim."
  },
  {
    "qNumber": "80",
    "question": "Çocukluk çağı baş ağrıları ile ilişkili aşağıdaki ifadelerden hangisinde, beyin görütüleme endikasyonu değildir?",
    "options": [
      "Migren düşünülen bir çocukta",
      "6 yaşından küçük bir çocukta, yeni başlayan şiddetli başağrısında",
      "Oksipital bölgede yoğunlaşan başağrısında",
      "Baş ağrısı ile beraber, nörolojik anormallik saptanan başağrısında",
      "Baş ağrısı ile birlikte, göz dibinde papil stazı olan bir çocukta"
    ],
    "correctAnswer": "Migren düşünülen bir çocukta"
  },
  {
    "qNumber": "81",
    "question": "Acil servise aşırı hırçın, huzursuz halde getirilen 15 yaşında kız olgunun fizik incelemesinde pupillerde midriazis, taşikardi, hipertansiyon ve hiperrefleksisi olduğu tespit edilmiş. Takibinde nöbet geçirmeye de başlayan hastanın bu durumunun sorumlusu aşağıdakilerden hangisi olabilir?",
    "options": [
      "Kokain",
      "Benzodiazepinler",
      "Morfin",
      "Eroin",
      "Barbitüratlar"
    ],
    "correctAnswer": "Kokain"
  },
  {
    "qNumber": "82",
    "question": "2 gündür süren ve 39 dereceyi aşan ateş yakınması ile başvuran 10 aylık süt çocuğu halsiz ve düşkün görünümde olup fizik incelemesinde ateş odağına dair lokalizasyon saptanamamıştır. Bu hasta için hangisi yanlıştır?",
    "options": [
      "Hastamız sünnetli erkek bebek ise steril torba bağlanması yöntemi ile idrar kültürü alınmalıdır.",
      "Kültür ve tahlilleri alınıp, kültür sonucu beklenmeden antibiyotik başlanmalıdır.",
      "İdrar tahlilinde nitrit varsa derhal antibiyotik başlanmalıdır.",
      "Hastamız kız bebek ise kateter veya SPA ile idrar kültürü alınmalıdır.",
      "Hastamızda üriner ultrasonografi planlanmalıdır."
    ],
    "correctAnswer": "Hastamız sünnetli erkek bebek ise steril torba bağlanması yöntemi ile idrar kültürü alınmalıdır."
  },
  {
    "qNumber": "83",
    "question": "Çocukluk çağı idyopatik nefrotik sendromunda spesifik tedavi sürecinde hangisi uygun değildir?",
    "options": [
      "Tedavi öncesi tüm abdomen ultrasonografisi ile böbrekler görüntülenmelidir.",
      "Tedavi öncesinde PA akciğer grafisi çekilerek hiler lenfadenopati araştırılmalıdır.",
      "Tedavi sırasında boy ve tansiyon ölçülerek düzenli izlemi yapılmalıdır.",
      "Tedavi basamaklı olarak azaltılıp kesilmelidir.",
      "Tanı anından tedavi kesimine kadar tuz kısıtlaması yapılmalıdır."
    ],
    "correctAnswer": "Tedavi öncesi tüm abdomen ultrasonografisi ile böbrekler görüntülenmelidir."
  },
  {
    "qNumber": "84",
    "question": "Üst gastrointestinal sistem kanaması için hangisi yanlıştır?",
    "options": [
      "Kronik uzun dönem kanamalarda megaloblastik anemi gelişebilir",
      "Melena ile başvurabilir",
      "Pıhtılı kahve telvesi şeklindeki kanama varis kanmasını işaret eder",
      "NSAI ilaçlar midede erezyona neden olarak kanama yapabilir",
      "Duodenal ülser kanamaları üst gastrointestinal kanamaya neden olur"
    ],
    "correctAnswer": "Kronik uzun dönem kanamalarda megaloblastik anemi gelişebilir"
  },
  {
    "qNumber": "85",
    "question": "5 yaşında kız hasta kronik karın ağrısı ve ishal şikayetiyle başvuruyor. Fizik muayenede akut malnütrisyon bulguları olan hastanın laboratuvar bulgularında hipokrom mikrositer anemi saptanıyor. Bu hastada tanı için bir sonraki basamakta istenmesi gereken tetkik hangisidir?",
    "options": [
      "Doku transglutaminaz IgA ve total IgA seviyesi",
      "ANA ve anti-ds DNA",
      "Dışkıda gizli kan",
      "Kolonoskopi",
      "Üre nefes testi"
    ],
    "correctAnswer": "Doku transglutaminaz IgA ve total IgA seviyesi"
  },
  {
    "qNumber": "86",
    "question": "Semptomatik bradikardisi olan ve vagal uyarıya ait bulgusu olmayan 5 aylık bir bebeğe müdahale ediyorsunuz. Havayolu açık, etkin oksijenizasyon ve ventilasyona rağmen bradikardisi devam ediyor. Bu hastada ilk uygulanacak ilaç aşağıdakilerden hangisidir?",
    "options": [
      "Adrenalin",
      "Dopamin",
      "Atropin",
      "Adenozin",
      "Amiodaron"
    ],
    "correctAnswer": "Adrenalin"
  },
  {
    "qNumber": "87",
    "question": "Karaciğerin vasküler yapısı ile ilgili eşleştirmelerden hangisi yanlıştır?",
    "options": [
      "TIPS operasyonu - hepatik ven ile hepatik arter arasında şant",
      "Budd-Chiari - Hepatik vende darlık",
      "Ozofagus varis kanaması - Portal vende tromboz",
      "Rex şantı - Süperior mezenterik ven ve sol portal ven arasında şant",
      "Venookluzif hastalık - Santral ven etrafında fibroziz ve tıkanıklık"
    ],
    "correctAnswer": "TIPS operasyonu - hepatik ven ile hepatik arter arasında şant"
  },
  {
    "qNumber": "88",
    "question": "Aşağıdakilerden hangisi tedaviye bağlı görülen onkolojik acillerdendir?",
    "options": [
      "Veno okluzif hastalık",
      "Tümör lizis sendromu",
      "Superiyor vena cava sendromu",
      "Spinal kord basısı",
      "Hiperlökositoz"
    ],
    "correctAnswer": "Veno okluzif hastalık"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerden hangisi 2 yaş üstündeki çocuklarda Akut Karın Ağrısı'nın nedenleri arasında sayılmaz?",
    "options": [
      "Nekrotizan Enterokolit",
      "İdrar Yolu Enfeksiyonları",
      "Üst Solunum Yolu Enfeksiyonu (Tonsillit, Farenjit)",
      "Kabızlık",
      "Apandisit"
    ],
    "correctAnswer": "Nekrotizan Enterokolit"
  },
  {
    "qNumber": "90",
    "question": "Hangi şıkta ki patoloji doğumsal barsak tıkanıklığı nedeni değildir?",
    "options": [
      "Invajinasyon",
      "Intestinal Malrotasyon",
      "Anüler Pankreas",
      "Duedenal Atrezi",
      "Hirschsprung Hastalığı"
    ],
    "correctAnswer": "Invajinasyon"
  },
  {
    "qNumber": "91",
    "question": "Çocuklarda kabızlığın en sık nedeni hangisidir?",
    "options": [
      "Fonksiyonel kabızlık",
      "Kistik Fibrozis",
      "Konjenital aganglionik megakolon",
      "Hipotiroidi",
      "Intestinal Transit zamanın uzaması"
    ],
    "correctAnswer": "Fonksiyonel kabızlık"
  },
  {
    "qNumber": "92",
    "question": "1. Dokuz aylık bir bebek aralıklı ağlama atakları, kanlı mukuslu gaita çıkarma ve konfüze görüntüde kliniğe başvuruyor. Bu hastada en olası tanıya yönelik hangi radyolojik tetkik öncelikli olarak istenmelidir?",
    "options": [
      "Ultrasonografi",
      "Sintigrafi",
      "Bilgisayarlı tomografi",
      "Magnetik rezonans",
      "Baryumlu pasaj grafisi"
    ],
    "correctAnswer": "Ultrasonografi"
  },
  {
    "qNumber": "93",
    "question": "Rektal kanama ve intestinal obstrüksiyona neden olan aşağıdaki durumların hangisinde hiç zaman kaybetmeden acil cerrahi girişim gerekir?",
    "options": [
      "Malrotasyon ve orta barsak volvulusu",
      "İleal atrezi",
      "Hipertrofik pilor stenozu",
      "Dudenal stenoz",
      "Jejunal atrezi"
    ],
    "correctAnswer": "Malrotasyon ve orta barsak volvulusu"
  },
  {
    "qNumber": "94",
    "question": "Aşağıdakilerden hangisi en sık görülen penil anomalilerden değildir?",
    "options": [
      "Penis duplikasyonu",
      "Fimozis",
      "Hipospadias",
      "Gömülü penis",
      "Epispadias"
    ],
    "correctAnswer": "Penis duplikasyonu"
  },
  {
    "qNumber": "95",
    "question": "Bir yaşında kız bebekte boyun orta hatta ele gelen 2x1cm'lik sert, mobil kitle mevcuttur. USG'de, tiroid sol lob süperior kesiminde, orta hatta 17x8mm boyutunda posteriorda akustik qüçlenmesi bulunan anekoik kistik lezyon görülen hastada tanı ve tedaviniz nasıl olmalıdır?",
    "options": [
      "Tiroglossal kist, 2 yaşında cerrahi",
      "Brakial kleft artığı, 1 yaşında cerrahi",
      "Ektopik tiroid dokusu, izlem",
      "Tortikollis, boyun egzersizleri ile izlem",
      "Servikal nöroblastom, cerrahi eksizyon"
    ],
    "correctAnswer": "Tiroglossal kist, 2 yaşında cerrahi"
  },
  {
    "qNumber": "96",
    "question": "3 kez ateşli idrar yolu enfeksiyonu geçirme nedeni ile polikliniğe başvuran 10 aylık erkek bebeğin antenal hidronefrozu olduğu ancak doğum sonrası kontrole getirilmediği öğreniliyor. Fizik muayenede fimozis saptanmayan hastada bundan sonra yapılması gereken tetkik ve tedavi nasıl olmalıdır?",
    "options": [
      "Renal USG ve Voiding Sistoüretrografi istenir.",
      "Tekrar enfeksiyon geçirirse başvurması söylenir, ek tetkik istenmez.",
      "Profilaktik antibiyotik başlanır, ek tetkik istenmez.",
      "MAG3 sintigrafisi istenir.",
      "Sünnet yapılır."
    ],
    "correctAnswer": "Renal USG ve Voiding Sistoüretrografi istenir."
  },
  {
    "qNumber": "97",
    "question": "Enürezis tedavisinde kullanılan takvim yöntemi ile ilgili hangisi yanlıştır?",
    "options": [
      "Başlangıçta 6 gün/hafta olan ıslak gün sayısı, tedavi ile 4 gün/hafta olursa tedavi başarılıdır.",
      "Islak günlerde tepkisiz kalmak olumsuz pekiştireç görevi görür.",
      "Kuru günlerde övgü dolu sözler olumlu pekiştireç görevi görür.",
      "Takvimi çocuk oluşturur ve takip eder.",
      "Tedaviye motive olan çocuklarda etkinliği daha yüksektir."
    ],
    "correctAnswer": "Başlangıçta 6 gün/hafta olan ıslak gün sayısı, tedavi ile 4 gün/hafta olursa tedavi başarılıdır."
  },
  {
    "qNumber": "98",
    "question": "Enürezis etyolojisine yönelik hangisi yanlıştır?",
    "options": [
      "Çocuk ihmal/istismarı primer enürezis tablosuna yol açar",
      "Enürezis nokturna genelde uykunun birinci yarısında gözlenir",
      "Çocukta enürezis riski, babasında enürezis varsa 2 kat annesinde enürezis varsa 4 kat artar.",
      "Sık sık, sıkışarak idrara çıkma, damlama tarzı idrar kaçırma mesane fizyolojisi sorunu olabilir",
      "Tuvalet eğitimi sırasında cezalandırıcı, aşırı titiz tutumlar enürezise yol açabilir"
    ],
    "correctAnswer": "Çocuk ihmal/istismarı primer enürezis tablosuna yol açar"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi akciğer agenezisinin PA akciğer grafisinde izlenen bulgularından birisidir?",
    "options": [
      "Opak ve küçük hemitoraks",
      "İpsilateral interkostal aralıklarda genişleme",
      "Mediastende itilme",
      "Karşı akciğerde kollaps",
      "Diafragmda inferiora itilme"
    ],
    "correctAnswer": "Opak ve küçük hemitoraks"
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerden hangisi çocuk istismarında izlenen yüksek spesifisitesi olan kırıklardan değildir?",
    "options": [
      "Klavikula kırığı",
      "Posterior kosta kırığı",
      "Spinöz proses kırığı",
      "Sternum kırığı",
      "Skapula kırığı"
    ],
    "correctAnswer": "Klavikula kırığı"
  }
);


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();

