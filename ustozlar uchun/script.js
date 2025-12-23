const POINT = 5;
let score = 0;
let currentQuestionIndex = 0;
let currentSubject = "";

// Testlar (misol: matematika va geometriya)
const tests = {
  matematika: [
    {
      q: "f(x) = x² − 6x + 13 funksiyaning minimum qiymati nima?",
      a: [
        {t: "13", c: false},
        {t: "1", c: false},
        {t: "4", c: true},
        {t: "9", c: false}
      ]
    },
    {
      q: "log₂ 64 ning qiymati nima?",
      a: [
        {t: "5", c: false},
        {t: "3", c: false},
        {t: "6", c: true},
        {t: "4", c: false}
      ]
    },
    {
      q: "sin²x + cos²x tenglama natijasi nima?",
      a: [
        {t: "2", c: false},
        {t: "1", c: true},
        {t: "sin2x", c: false},
        {t: "0", c: false}
      ]
    },
    {
      q: "2x + 3 = 7 tenglamaning ildizi nima?",
      a: [
        {t: "3", c: false},
        {t: "2", c: true},
        {t: "4", c: false},
        {t: "1", c: false}
      ]
    },
    {
      q: "Kvadratning yuzi qanday hisoblanadi?",
      a: [
        {t: "Tomon × 2", c: false},
        {t: "Tomon²", c: true},
        {t: "Tomon × 3", c: false},
        {t: "4 × tomon", c: false}
      ]
    },
    {
      q: "3x - 5 = 16 tenglama ildizi nima?",
      a: [
        {t: "6", c: false},
        {t: "7", c: true},
        {t: "5", c: false},
        {t: "8", c: false}
      ]
    },
    {
      q: "10 ning kvadrat ildizi nima?",
      a: [
        {t: "10", c: false},
        {t: "√10", c: true},
        {t: "3", c: false},
        {t: "5", c: false}
      ]
    },
    {
      q: "3! (faktorial) qiymati qancha?",
      a: [
        {t: "9", c: false},
        {t: "12", c: false},
        {t: "3", c: false},
        {t: "6", c: true}
      ]
    },
    {
      q: "Ko‘paytirish amali distributivligi nimani anglatadi?",
      a: [
        {t: "a(b + c) = ab + ac", c: true},
        {t: "a/b = b/a", c: false},
        {t: "a(b - c) = ab - ac", c: true},
        {t: "a + b = b + a", c: false}
      ]
    },
    {
      q: "Kvadrat tenglama umumiy ko‘rinishi qanday?",
      a: [
        {t: "ax² + bx + c = 0", c: true},
        {t: "ax + b = 0", c: false},
        {t: "x² + y² = z²", c: false},
        {t: "a² + b² = c²", c: false}
      ]
    },
    {
      q: "Pifagor teoremasi qanday ifodalanadi?",
      a: [
        {t: "a² - b² = c²", c: false},
        {t: "a² + b² = c²", c: true},
        {t: "a/b = c", c: false},
        {t: "a + b = c", c: false}
      ]
    },
    {
      q: "logₐ (xy) ning qiymati qanday ifodalanadi?",
      a: [
        {t: "logₐ x × logₐ y", c: false},
        {t: "logₐ (x/y)", c: false},
        {t: "logₐ x + logₐ y", c: true},
        {t: "logₐ x - logₐ y", c: false}
      ]
    },
    {
      q: "2 ning 5-darajasi nechiga teng?",
      a: [
        {t: "16", c: false},
        {t: "25", c: false},
        {t: "32", c: true},
        {t: "10", c: false}
      ]
    },
    {
      q: "a ≠ 0 bo‘lsa, (aⁿ)ᵐ qanday ifodalanadi?",
      a: [
        {t: "aⁿᵐ", c: true},
        {t: "aⁿ + ᵐ", c: false},
        {t: "aⁿ - ᵐ", c: false},
        {t: "aⁿ / ᵐ", c: false}
      ]
    },
    {
      q: "Chiziqli funksiyaning umumiy ko‘rinishi qanday?",
      a: [
        {t: "y = k/x + b", c: false},
        {t: "y = kx² + b", c: false},
        {t: "y = kx + b", c: true},
        {t: "y = x² + b", c: false}
      ]
    },
    {
      q: "If a = 2 and b = 3, what is a × b?",
      a: [
        {t: "6", c: true},
        {t: "5", c: false},
        {t: "8", c: false},
        {t: "9", c: false}
      ]
    },
    {
      q: "Tangens burchak funksiyasi qanday hisoblanadi?",
      a: [
        {t: "cos x / sin x", c: false},
        {t: "cos x - sin x", c: false},
        {t: "sin x × cos x", c: false},
        {t: "sin x / cos x", c: true}
      ]
    },
    {
      q: "Ikkita sonning o‘rta arifmetigi qanday hisoblanadi?",
      a: [
        {t: "a × b", c: false},
        {t: "(a + b) / 2", c: true},
        {t: "a - b", c: false},
        {t: "a / b", c: false}
      ]
    },
    {
      q: "Ikkilik sanoq tizimida 1010 raqami o‘nlik sanoqda nechiga teng?",
      a: [
        {t: "20", c: false},
        {t: "15", c: false},
        {t: "5", c: false},
        {t: "10", c: true}
      ]
    }
  ],
  
  geometriya: [
    {
      q: "To‘g‘ri to‘rtburchakning diagonali 5 ga teng, tomonlarining uzunliklari nima bo‘lishi mumkin?",
      a: [
        {t: "2 va 6", c: false},
        {t: "3 va 4", c: true},
        {t: "1 va 5", c: false},
        {t: "4 va 5", c: false}
      ]
    },
    {
      q: "Doiraning radiusi 7 bo‘lsa, uning aylana uzunligi qanday?",
      a: [
        {t: "44", c: true},
        {t: "22", c: false},
        {t: "14", c: false},
        {t: "49", c: false}
      ]
    },
    {
      q: "Teng yonli uchburchakning burchaklari qanday?",
      a: [
        {t: "30°, 60°, 90°", c: false},
        {t: "60°, 60°, 60°", c: true},
        {t: "90°, 45°, 45°", c: false},
        {t: "120°, 30°, 30°", c: false}
      ]
    },
    {
      q: "To‘g‘ri burchakli uchburchakning katetlari 6 va 8 bo‘lsa, gipotenuza uzunligi?",
      a: [
        {t: "12", c: false},
        {t: "14", c: false},
        {t: "10", c: true},
        {t: "3", c: false}
      ]
    },
    {
      q: "Kvadratning yuzi 81 ga teng bo‘lsa, uning tomoni nechchi?",
      a: [
        {t: "7", c: false},
        {t: "6", c: false},
        {t: "9", c: true},
        {t: "8", c: false}
      ]
    },
    {
      q: "Aylananing diametri 10 bo‘lsa, radiusi?",
      a: [
        {t: "15", c: false},
        {t: "5", c: true},
        {t: "10", c: false},
        {t: "20", c: false}
      ]
    },
    {
      q: "Doiraning yuzasi S = πr², radius 3 bo‘lsa, yuzasi?",
      a: [
        {t: "6π", c: false},
        {t: "3π", c: false},
        {t: "9π", c: true},
        {t: "12π", c: false}
      ]
    },
    {
      q: "Agar uchburchakning burchaklari 50° va 60° bo‘lsa, uchinchi burchak?",
      a: [
        {t: "50°", c: false},
        {t: "60°", c: false},
        {t: "70°", c: true},
        {t: "80°", c: false}
      ]
    },
    {
      q: "Kvadrat perimetri 40 ga teng bo‘lsa, tomoni nechchi?",
      a: [
        {t: "5", c: false},
        {t: "8", c: false},
        {t: "10", c: true},
        {t: "12", c: false}
      ]
    },
    {
      q: "Rombning diagonallari 6 va 8 bo‘lsa, yuzi?",
      a: [
        {t: "24", c: true},
        {t: "14", c: false},
        {t: "18", c: false},
        {t: "20", c: false}
      ]
    },
    {
      q: "Agar to‘g‘ri burchakli uchburchakda katetlar 5 va 12 bo‘lsa, gipotenuza?",
      a: [
        {t: "15", c: false},
        {t: "13", c: true},
        {t: "17", c: false},
        {t: "12", c: false}
      ]
    },
    {
      q: "Paralelogramning qarama-qarshi burchaklari qanday?",
      a: [
        {t: "O‘zgarmas", c: false},
        {t: "To‘g‘ri burchak", c: false},
        {t: "Teng", c: true},
        {t: "Har doim 90°", c: false}
      ]
    },
    {
      q: "Teng yonli uchburchakning balandligi qanday hisoblanadi?",
      a: [
        {t: "√3/2 × tomon", c: true},
        {t: "1/2 × tomon", c: false},
        {t: "To‘g‘ridan-to‘g‘ri tomon", c: false},
        {t: "2 × tomon", c: false}
      ]
    },
    {
      q: "Doiraning radiusi 14, aylana uzunligi?",
      a: [
        {t: "56π", c: false},
        {t: "28π", c: true},
        {t: "14π", c: false},
        {t: "7π", c: false}
      ]
    },
    {
      q: "Kvadrat diagonali 10 bo‘lsa, tomoni?",
      a: [
        {t: "10", c: false},
        {t: "5√2", c: true},
        {t: "5", c: false},
        {t: "√50", c: false}
      ]
    },
    {
      q: "Agar to‘rtburchakning tomonlari 5, 5, 8, 8 bo‘lsa, u qanday shakl?",
      a: [
        {t: "Romb", c: false},
        {t: "Paralelogram", c: true},
        {t: "To‘rtburchak", c: false},
        {t: "Kvadrat", c: false}
      ]
    },
    {
      q: "Teng yonli uchburchakning perimetri 24 bo‘lsa, har bir tomon?",
      a: [
        {t: "9", c: false},
        {t: "12", c: false},
        {t: "8", c: true},
        {t: "6", c: false}
      ]
    },
    {
      q: "Doira yuzasi 154 ga teng, radius π = 3.14 bo‘lsa, radius?",
      a: [
        {t: "5", c: false},
        {t: "7", c: true},
        {t: "11", c: false},
        {t: "14", c: false}
      ]
    },
    {
      q: "Trapeziya yuqori asos 6, pastki asos 10, balandlik 4, yuzi?",
      a: [
        {t: "32", c: true},
        {t: "16", c: false},
        {t: "24", c: false},
        {t: "28", c: false}
      ]
    },
    {
      q: "To‘g‘ri burchakli uchburchakning perimetri 30, katetlar 6 va 8, gipotenuza?",
      a: [
        {t: "8", c: false},
        {t: "14", c: false},
        {t: "10", c: true},
        {t: "12", c: false}
      ]
    }
  ],


  fizika: [
    {
      q: "Yorug‘lik tezligi vakuumda nechaga teng?",
      a: [
        {t: "1.5×10⁸ m/s", c: false},
        {t: "3×10⁶ m/s", c: false},
        {t: "3×10⁸ m/s", c: true},
        {t: "10⁸ m/s", c: false}
      ]
    },
    {
      q: "Kuchlanish qanday o‘lchanadi?",
      a: [
        {t: "Ohm", c: false},
        {t: "Volt", c: true},
        {t: "Amper", c: false},
        {t: "Vatt", c: false}
      ]
    },
    {
      q: "Jismning og‘irlik kuchi qanday ataladi?",
      a: [
        {t: "Gravitatsiya kuchi", c: true},
        {t: "Elektromagnit kuchi", c: false},
        {t: "Magnit kuchi", c: false},
        {t: "Neys kuchi", c: false}
      ]
    },
    {
      q: "Massaning SI birlik o‘lchovi nima?",
      a: [
        {t: "Gram", c: false},
        {t: "Funt", c: false},
        {t: "Tonna", c: false},
        {t: "Kilogram", c: true}
      ]
    },
    {
      q: "Quvvatning formulasi qanday?",
      a: [
        {t: "F = m × a", c: false},
        {t: "P = W / t", c: true},
        {t: "E = m × c²", c: false},
        {t: "v = s / t", c: false}
      ]
    },
    {
      q: "Ohm qonuni qanday ifodalanadi?",
      a: [
        {t: "P = I² × R", c: false},
        {t: "V = I × R", c: true},
        {t: "F = m × a", c: false},
        {t: "E = h × f", c: false}
      ]
    },
    {
      q: "Magnit maydon kuch chizig‘ining yo‘nalishi qanday aniqlanadi?",
      a: [
        {t: "Chap qo‘l qoidasi", c: false},
        {t: "F = m × a", c: false},
        {t: "O‘ng qo‘l qoidasi", c: true},
        {t: "V = I × R", c: false}
      ]
    },
    {
      q: "Harakat qonunlari nechta?",
      a: [
        {t: "2", c: false},
        {t: "4", c: false},
        {t: "3", c: true},
        {t: "1", c: false}
      ]
    },
    {
      q: "Suvning qaynash harorati necha daraja Selsiy?",
      a: [
        {t: "100°C", c: true},
        {t: "90°C", c: false},
        {t: "212°C", c: false},
        {t: "50°C", c: false}
      ]
    },
    {
      q: "Yerdagi tortishish tezlanishi necha m/s²?",
      a: [
        {t: "10", c: false},
        {t: "8.9", c: false},
        {t: "9.8", c: true},
        {t: "9", c: false}
      ]
    },
    {
      q: "Energiya SI birlik o‘lchovi nima?",
      a: [
        {t: "Vatt", c: false},
        {t: "Joul", c: true},
        {t: "Amper", c: false},
        {t: "Volt", c: false}
      ]
    },
    {
      q: "Quvvatning SI birlik o‘lchovi nima?",
      a: [
        {t: "Joul", c: false},
        {t: "Ohm", c: false},
        {t: "Vatt", c: true},
        {t: "Newton", c: false}
      ]
    },
    {
      q: "Boyle qonuni qanday ifodalanadi?",
      a: [
        {t: "V / T = constant", c: false},
        {t: "P + V = constant", c: false},
        {t: "P × V = constant", c: true},
        {t: "P × T = constant", c: false}
      ]
    },
    {
      q: "Hooke qonuni qanday ifodalanadi?",
      a: [
        {t: "F = m × a", c: false},
        {t: "F = k × x", c: true},
        {t: "P = W / t", c: false},
        {t: "E = m × c²", c: false}
      ]
    },
    {
      q: "Tezlik va yo‘nalish ko‘rsatkichini o‘lchash birligi nima?",
      a: [
        {t: "km/h", c: false},
        {t: "kg", c: false},
        {t: "m/s", c: true},
        {t: "N", c: false}
      ]
    },
    {
      q: "Isitish energiyasi qanday o‘lchanadi?",
      a: [
        {t: "Volt", c: false},
        {t: "Amper", c: false},
        {t: "Kelvin", c: false},
        {t: "Joul", c: true}
      ]
    },
    {
      q: "Elektromotor kuchi nima?",
      a: [
        {t: "Magnit maydon yaratish", c: false},
        {t: "Elektr energiyasini kuchga aylantirish", c: true},
        {t: "Harakat energiyasini issiqlikka aylantirish", c: false},
        {t: "Tortishish kuchi", c: false}
      ]
    },
    {
      q: "Temperatura o‘lchash birligi nima?",
      a: [
        {t: "Joul", c: false},
        {t: "Kelvin", c: true},
        {t: "Amper", c: false},
        {t: "Volt", c: false}
      ]
    },
    {
      q: "Relyativistik tezlik nazariyasi kim tomonidan ishlab chiqilgan?",
      a: [
        {t: "Isaac Newton", c: false},
        {t: "Galileo Galilei", c: false},
        {t: "Albert Einstein", c: true},
        {t: "Nikola Tesla", c: false}
      ]
    },
    {
      q: "Magnit induksiya qanday o‘lchanadi?",
      a: [
        {t: "Volt", c: false},
        {t: "Joul", c: false},
        {t: "Newton", c: false},
        {t: "Tesla", c: true}
      ]
    }
  ],


  kimyo: [
    {
      q: "Avogadro soni nechaga teng?",
      a: [
        {t: "3.14", c: false},
        {t: "6.02×10²³", c: true},
        {t: "1.6×10⁻¹⁹", c: false},
        {t: "9.8", c: false}
      ]
    },
    {
      q: "Vodorodning atom raqami nechchi?",
      a: [
        {t: "2", c: false},
        {t: "3", c: false},
        {t: "1", c: true},
        {t: "4", c: false}
      ]
    },
    {
      q: "Kimyoviy elementlarning davriy jadvali kim tomonidan ishlab chiqilgan?",
      a: [
        {t: "Isaac Newton", c: false},
        {t: "Dmitriy Mendeleyev", c: true},
        {t: "Albert Einstein", c: false},
        {t: "Marie Curie", c: false}
      ]
    },
    {
      q: "Suvning kimyoviy formulasi nima?",
      a: [
        {t: "CO₂", c: false},
        {t: "O₂", c: false},
        {t: "H₂O", c: true},
        {t: "NaCl", c: false}
      ]
    },
    {
      q: "Soliq kislotaning kimyoviy formulasi qanday?",
      a: [
        {t: "HCl", c: false},
        {t: "NaOH", c: false},
        {t: "H₂SO₄", c: true},
        {t: "CH₄", c: false}
      ]
    },
    {
      q: "Qaysi element metallar orasida eng yengil hisoblanadi?",
      a: [
        {t: "Litiy", c: true},
        {t: "Temir", c: false},
        {t: "Mis", c: false},
        {t: "Oltin", c: false}
      ]
    },
    {
      q: "Elektronning zaryadi qancha?",
      a: [
        {t: "1.6×10⁻¹⁹ C", c: false},
        {t: "-1.6×10⁻¹⁹ C", c: true},
        {t: "0 C", c: false},
        {t: "9.8×10⁻¹⁹ C", c: false}
      ]
    },
    {
      q: "Qaysi gaz yonuvchan hisoblanadi?",
      a: [
        {t: "Oksigen", c: false},
        {t: "Metan", c: true},
        {t: "Azot", c: false},
        {t: "Argon", c: false}
      ]
    },
    {
      q: "Kimyoviy reaksiyada massa saqlanish qonuni kim tomonidan kashf qilindi?",
      a: [
        {t: "Dalton", c: false},
        {t: "Mendeleyev", c: false},
        {t: "Lavoisier", c: true},
        {t: "Boyle", c: false}
      ]
    },
    {
      q: "Oksid nima?",
      a: [
        {t: "Kislorod bilan birikkan modda", c: true},
        {t: "Vodorod bilan birikkan modda", c: false},
        {t: "Uglerod bilan birikkan modda", c: false},
        {t: "Azot bilan birikkan modda", c: false}
      ]
    },
    {
      q: "Qaysi element gaz holatida tabiiy mavjud?",
      a: [
        {t: "Temir", c: false},
        {t: "Kaliy", c: false},
        {t: "Azot", c: true},
        {t: "Mis", c: false}
      ]
    },
    {
      q: "Kimyoviy elementlarning simvollari qayerdan kelib chiqqan?",
      a: [
        {t: "Greka tilidan", c: false},
        {t: "Lotin tilidan", c: true},
        {t: "Arab tilidan", c: false},
        {t: "Nemis tilidan", c: false}
      ]
    },
    {
      q: "Qaysi gaz suvda eng yaxshi eriydi?",
      a: [
        {t: "Azot", c: false},
        {t: "Argon", c: false},
        {t: "He", c: false},
        {t: "Kislorod", c: true}
      ]
    },
    {
      q: "Karbon dioksidning kimyoviy formulasi nima?",
      a: [
        {t: "CO", c: false},
        {t: "CO₂", c: true},
        {t: "C₂O", c: false},
        {t: "C₂O₂", c: false}
      ]
    },
    {
      q: "pH 7 nima hisoblanadi?",
      a: [
        {t: "Kislota", c: false},
        {t: "Neytral", c: true},
        {t: "Asos", c: false},
        {t: "Gaz", c: false}
      ]
    },
    {
      q: "Qaysi element eng og‘ir metallar qatoriga kiradi?",
      a: [
        {t: "Litiy", c: false},
        {t: "Kaliy", c: false},
        {t: "Oltin", c: true},
        {t: "Magniy", c: false}
      ]
    },
    {
      q: "Kimyoviy elementlar qanday tartibda joylashgan?",
      a: [
        {t: "Davriy jadval bo‘yicha", c: true},
        {t: "Tasodifiy", c: false},
        {t: "Alifbo bo‘yicha", c: false},
        {t: "Massaga qarab", c: false}
      ]
    },
    {
      q: "Vodorodning tabiiy holati qanday?",
      a: [
        {t: "Suyuqlik", c: false},
        {t: "Qattiq", c: false},
        {t: "Gaz", c: true},
        {t: "Plazma", c: false}
      ]
    },
    {
      q: "Qaysi element metall va gaz xususiyatiga ega?",
      a: [
        {t: "Azot", c: false},
        {t: "Bizmut", c: true},
        {t: "Kislorod", c: false},
        {t: "Temir", c: false}
      ]
    },
    {
      q: "Qaysi moddalar asosiy elementlar guruhiga kiradi?",
      a: [
        {t: "Temir, Mis, Alyuminiy", c: false},
        {t: "Argon, Neon, Heliy", c: false},
        {t: "Uglerod, Kislorod, Vodorod", c: true},
        {t: "Nikel, Kobalt, Xrom", c: false}
      ]
    }
  ],

  biologiya: [
    {
      q: "DNK ning asosiy vazifasi nima?",
      a: [
        {t: "Energiya ishlab chiqarish", c: false},
        {t: "Genetik axborotni saqlash", c: true},
        {t: "Nafas olish", c: false},
        {t: "Hazm qilish", c: false}
      ]
    },
    {
      q: "Qon aylanish tizimi qaysi organ tomonidan boshqariladi?",
      a: [
        {t: "Jigar", c: false},
        {t: "O‘pka", c: false},
        {t: "Yurak", c: true},
        {t: "Buyrak", c: false}
      ]
    },
    {
      q: "Fotosintez jarayoni qayerda sodir bo‘ladi?",
      a: [
        {t: "Yashil barglarda", c: true},
        {t: "Poyalarda", c: false},
        {t: "Ildizlarda", c: false},
        {t: "Gul qismida", c: false}
      ]
    },
    {
      q: "Odam organizmida eng katta organ qaysi?",
      a: [
        {t: "Yurak", c: false},
        {t: "Jigar", c: true},
        {t: "O‘pka", c: false},
        {t: "Buyrak", c: false}
      ]
    },
    {
      q: "Qon qizil qon hujayralarini nima tashiydi?",
      a: [
        {t: "Karbon dioksid", c: false},
        {t: "Shakar", c: false},
        {t: "Oksigen", c: true},
        {t: "Vitaminlar", c: false}
      ]
    },
    {
      q: "Odamda nechta tish mavjud?",
      a: [
        {t: "30", c: false},
        {t: "32", c: true},
        {t: "28", c: false},
        {t: "34", c: false}
      ]
    },
    {
      q: "Qaysi organ hazm jarayonida asosiy rol o‘ynaydi?",
      a: [
        {t: "Me’da", c: true},
        {t: "Jigar", c: false},
        {t: "O‘pka", c: false},
        {t: "Buyrak", c: false}
      ]
    },
    {
      q: "O‘simliklar qanday oziq moddalarni ishlab chiqaradi?",
      a: [
        {t: "Oqsil", c: false},
        {t: "Shakar", c: true},
        {t: "Yog‘", c: false},
        {t: "Vitaminlar", c: false}
      ]
    },
    {
      q: "Odam organizmida eng katta suyak qaysi?",
      a: [
        {t: "Bilak suyak", c: false},
        {t: "Son suyagi", c: true},
        {t: "Bosh suyagi", c: false},
        {t: "Tirsak suyak", c: false}
      ]
    },
    {
      q: "Qon ivishini qanday hujayralar ta’minlaydi?",
      a: [
        {t: "Leukositlar", c: false},
        {t: "Trombositlar", c: true},
        {t: "Eritrotsitlar", c: false},
        {t: "Nevronlar", c: false}
      ]
    },
    {
      q: "Qaysi hujayra organellasi energiya ishlab chiqaradi?",
      a: [
        {t: "Yadro", c: false},
        {t: "Ribosoma", c: false},
        {t: "Mitoxondriya", c: true},
        {t: "Xloroplast", c: false}
      ]
    },
    {
      q: "Odamda nechta buyrak mavjud?",
      a: [
        {t: "1", c: false},
        {t: "2", c: true},
        {t: "3", c: false},
        {t: "4", c: false}
      ]
    },
    {
      q: "Qaysi vitamin quyosh nuri orqali ishlab chiqariladi?",
      a: [
        {t: "Vitamin C", c: false},
        {t: "Vitamin B12", c: false},
        {t: "Vitamin D", c: true},
        {t: "Vitamin A", c: false}
      ]
    },
    {
      q: "Odamda nechta turdagi qon mavjud?",
      a: [
        {t: "4", c: true},
        {t: "3", c: false},
        {t: "5", c: false},
        {t: "6", c: false}
      ]
    },
    {
      q: "Qaysi organ kislorod va karbon dioksid almashinuvida asosiy rol o‘ynaydi?",
      a: [
        {t: "Yurak", c: false},
        {t: "Jigar", c: false},
        {t: "O‘pka", c: true},
        {t: "Buyrak", c: false}
      ]
    },
    {
      q: "O‘simliklarda suvni so‘rib oladigan qism qaysi?",
      a: [
        {t: "Barg", c: false},
        {t: "Poya", c: false},
        {t: "Ildiz", c: true},
        {t: "Gul", c: false}
      ]
    },
    {
      q: "Qon oqimi qay tomondan yurakdan chiqadi?",
      a: [
        {t: "O‘ng yurakdan", c: false},
        {t: "Chap yurakdan", c: true},
        {t: "Ikkala yurakdan", c: false},
        {t: "Hech qaysi", c: false}
      ]
    },
    {
      q: "Qaysi hujayra turlari immun tizimida asosiy rol o‘ynaydi?",
      a: [
        {t: "Eritrotsitlar", c: false},
        {t: "Leukotsitlar", c: true},
        {t: "Trombositlar", c: false},
        {t: "Nevronlar", c: false}
      ]
    },
    {
      q: "Qaysi moddalar o‘simliklarda fotosintez natijasida hosil bo‘ladi?",
      a: [
        {t: "Uglerod va suv", c: false},
        {t: "Glikoz va kislorod", c: true},
        {t: "Azot va kislorod", c: false},
        {t: "Vitamin va mineral", c: false}
      ]
    },
    {
      q: "Odam organizmida eng tez ishlovchi organ qaysi?",
      a: [
        {t: "Jigar", c: false},
        {t: "O‘pka", c: false},
        {t: "Buyrak", c: false},
        {t: "Yurak", c: true}
      ]
    }
  ],

  tarix: [
    {
      q: "Amir Temur qaysi yilda tug‘ilgan?",
      a: [
        {t: "1405", c: false},
        {t: "1350", c: false},
        {t: "1336", c: true},
        {t: "1300", c: false}
      ]
    },
    {
      q: "O‘zbekiston mustaqillikka qachon erishgan?",
      a: [
        {t: "1989", c: false},
        {t: "1991", c: true},
        {t: "2000", c: false},
        {t: "1995", c: false}
      ]
    },
    {
      q: "Qadimgi Misr qaysi daryo bo‘yida joylashgan?",
      a: [
        {t: "Nil", c: true},
        {t: "Amazonka", c: false},
        {t: "Missisipi", c: false},
        {t: "Yangzi", c: false}
      ]
    },
    {
      q: "Renessans davri qaysi asrga to‘g‘ri keladi?",
      a: [
        {t: "10-12 asr", c: false},
        {t: "18-19 asr", c: false},
        {t: "12-13 asr", c: false},
        {t: "14-17 asr", c: true}
      ]
    },
    {
      q: "Qaysi sulola Buyuk Britaniyada hukmronlik qilgan?",
      a: [
        {t: "Bourbonlar", c: false},
        {t: "Styuartlar", c: true},
        {t: "Romanovlar", c: false},
        {t: "Habsburglar", c: false}
      ]
    },
    {
      q: "Ilk insonlar qayerda paydo bo‘lgan?",
      a: [
        {t: "Evropa", c: false},
        {t: "Osiyo", c: false},
        {t: "Afrika", c: true},
        {t: "Amerika", c: false}
      ]
    },
    {
      q: "O‘rta asrlar davomida qaysi hududda feodal tizim mavjud bo‘lgan?",
      a: [
        {t: "Afrika", c: false},
        {t: "Yevropa", c: true},
        {t: "Amerika", c: false},
        {t: "Osiyo", c: false}
      ]
    },
    {
      q: "Fransiya inqilobi qaysi yilda sodir bo‘lgan?",
      a: [
        {t: "1776", c: false},
        {t: "1804", c: false},
        {t: "1799", c: false},
        {t: "1789", c: true}
      ]
    },
    {
      q: "O‘zbekiston hududi tarixida qaysi imperiya hukmron bo‘lgan?",
      a: [
        {t: "Rim imperiyasi", c: false},
        {t: "Buyuk Movarounnahr", c: true},
        {t: "Misr imperiyasi", c: false},
        {t: "Xitoy imperiyasi", c: false}
      ]
    },
    {
      q: "Napoleon Bonapart qaysi davlatni boshqargan?",
      a: [
        {t: "Angliya", c: false},
        {t: "Rossiya", c: false},
        {t: "Fransiya", c: true},
        {t: "Ispaniya", c: false}
      ]
    },
    {
      q: "O‘zbekiston qadimgi tarixida Sog‘diyona qaysi sohada mashhur edi?",
      a: [
        {t: "Harbiy", c: false},
        {t: "Agrar", c: false},
        {t: "Savdo va madaniyat", c: true},
        {t: "Ilm-fan", c: false}
      ]
    },
    {
      q: "Ikkinchi jahon urushi qachon boshlangan?",
      a: [
        {t: "1914", c: false},
        {t: "1945", c: false},
        {t: "1939", c: true},
        {t: "1929", c: false}
      ]
    },
    {
      q: "Qaysi sulola Rossiyada hukmronlik qilgan?",
      a: [
        {t: "Styuartlar", c: false},
        {t: "Romanovlar", c: true},
        {t: "Bourbonlar", c: false},
        {t: "Habsburglar", c: false}
      ]
    },
    {
      q: "Qaysi imperator Buyuk Movarounnahrni birlashtirgan?",
      a: [
        {t: "Chingizxon", c: false},
        {t: "Aleksandr Makedonskiy", c: false},
        {t: "Dariyus", c: false},
        {t: "Amir Temur", c: true}
      ]
    },
    {
      q: "Qaysi inqilob AQSh mustaqilligi uchun olib borilgan?",
      a: [
        {t: "Fransiya inqilobi", c: false},
        {t: "Rus inqilobi", c: false},
        {t: "Amerika inqilobi", c: true},
        {t: "Xitoy inqilobi", c: false}
      ]
    },
    {
      q: "O‘rta asrlar davrida Evropada qaysi kasblar keng tarqalgan edi?",
      a: [
        {t: "Chorvadorlar", c: false},
        {t: "Savdogarlar", c: false},
        {t: "Fermalar", c: false},
        {t: "Hunarmandlar", c: true}
      ]
    },
    {
      q: "Qaysi davlat qadimgi Misrni egallagan?",
      a: [
        {t: "Rim", c: true},
        {t: "Gretsiya", c: false},
        {t: "Xitoy", c: false},
        {t: "Hindiston", c: false}
      ]
    },
    {
      q: "Buyuk Ipak yo‘li qaysi hududni bog‘lagan?",
      a: [
        {t: "Hindiston va Afrika", c: false},
        {t: "Xitoy va Yevropa", c: true},
        {t: "Rossiya va Shimoliy Amerika", c: false},
        {t: "Yaponiya va Osiyo", c: false}
      ]
    },
    {
      q: "Qaysi davr Buyuk Inqiloblar davri deb ataladi?",
      a: [
        {t: "17 asr", c: false},
        {t: "19 asr", c: false},
        {t: "16 asr", c: false},
        {t: "18 asr", c: true}
      ]
    },
    {
      q: "O‘zbekiston hududidagi qadimgi shaharlar qaysilar?",
      a: [
        {t: "Toshkent, Namangan, Andijon", c: false},
        {t: "Samarqand, Buxoro, Xiva", c: true},
        {t: "Farg‘ona, Marg‘ilon, Qo‘qon", c: false},
        {t: "Navoiy, Jizzax, Qarshi", c: false}
      ]
    }
  ],

  geografiya: [
    {
      q: "Dunyoning eng uzun daryosi qaysi?",
      a: [
        {t: "Nil", c: false},
        {t: "Yangzi", c: false},
        {t: "Amazonka", c: true},
        {t: "Missisipi", c: false}
      ]
    },
    {
      q: "O‘zbekiston qaysi qit’ada joylashgan?",
      a: [
        {t: "Osiyo", c: true},
        {t: "Evropa", c: false},
        {t: "Afrika", c: false},
        {t: "Amerika", c: false}
      ]
    },
    {
      q: "Qaysi davlat eng ko‘p aholiga ega?",
      a: [
        {t: "Hindiston", c: false},
        {t: "AQSh", c: false},
        {t: "Xitoy", c: true},
        {t: "Rossiya", c: false}
      ]
    },
    {
      q: "Dunyoning eng baland tog‘i qaysi?",
      a: [
        {t: "K2", c: false},
        {t: "Everest", c: true},
        {t: "Kanchenjunga", c: false},
        {t: "Makalu", c: false}
      ]
    },
    {
      q: "Qaysi okean eng katta?",
      a: [
        {t: "Atlantika", c: false},
        {t: "Tinch okeani", c: true},
        {t: "Hind okeani", c: false},
        {t: "Shimoliy muz okeani", c: false}
      ]
    },
    {
      q: "Sahara cho‘li qaysi qit’ada joylashgan?",
      a: [
        {t: "Osiyo", c: false},
        {t: "Avstraliya", c: false},
        {t: "Afrika", c: true},
        {t: "Janubiy Amerika", c: false}
      ]
    },
    {
      q: "Dunyoning eng chuqur joyi qaysi?",
      a: [
        {t: "Tonga chuqurligi", c: false},
        {t: "Mariana chuqurligi", c: true},
        {t: "Filippin chuqurligi", c: false},
        {t: "Aleut chuqurligi", c: false}
      ]
    },
    {
      q: "Qaysi davlat Sharqiy Yevropada joylashgan?",
      a: [
        {t: "Fransiya", c: false},
        {t: "Polsha", c: true},
        {t: "Ispaniya", c: false},
        {t: "Italiya", c: false}
      ]
    },
    {
      q: "O‘zbekistonning poytaxti qaysi shahar?",
      a: [
        {t: "Samarqand", c: false},
        {t: "Buxoro", c: false},
        {t: "Toshkent", c: true},
        {t: "Namangan", c: false}
      ]
    },
    {
      q: "Dunyo okeanlari nechta?",
      a: [
        {t: "4", c: false},
        {t: "6", c: false},
        {t: "5", c: true},
        {t: "7", c: false}
      ]
    },
    {
      q: "Qaysi daryo Yevropadan oqib o‘tadi?",
      a: [
        {t: "Niger", c: false},
        {t: "Danube", c: true},
        {t: "Amazonka", c: false},
        {t: "Yangzi", c: false}
      ]
    },
    {
      q: "Eng uzun tog‘ tizmasi qaysi?",
      a: [
        {t: "Alp", c: false},
        {t: "And", c: true},
        {t: "Himoloy", c: false},
        {t: "Qoralqum", c: false}
      ]
    },
    {
      q: "Qaysi davlat Karib dengizi hududida joylashgan?",
      a: [
        {t: "Misr", c: false},
        {t: "O‘zbekiston", c: false},
        {t: "Kuba", c: true},
        {t: "Turkiya", c: false}
      ]
    },
    {
      q: "Qaysi dengiz eng sho‘r suvga ega?",
      a: [
        {t: "Qora dengiz", c: false},
        {t: "Qizil dengiz", c: false},
        {t: "O‘lik dengiz", c: true},
        {t: "Oq dengiz", c: false}
      ]
    },
    {
      q: "Qaysi davlat orol davlatidir?",
      a: [
        {t: "Yaponiya", c: true},
        {t: "Xitoy", c: false},
        {t: "Rossiya", c: false},
        {t: "AQSh", c: false}
      ]
    },
    {
      q: "Qaysi qit’a eng kichik hisoblanadi?",
      a: [
        {t: "Antarktida", c: false},
        {t: "Evropa", c: false},
        {t: "Avstraliya", c: true},
        {t: "Janubiy Amerika", c: false}
      ]
    },
    {
      q: "Eng katta davlat maydoni bo‘yicha?",
      a: [
        {t: "Kanada", c: false},
        {t: "Rossiya", c: true},
        {t: "Xitoy", c: false},
        {t: "AQSh", c: false}
      ]
    },
    {
      q: "Qaysi tog‘ Osiyoda joylashgan?",
      a: [
        {t: "Himoloy", c: true},
        {t: "And", c: false},
        {t: "Alp", c: false},
        {t: "Qoralqum", c: false}
      ]
    },
    {
      q: "O‘zbekiston qaysi dengiz bilan chegaradosh?",
      a: [
        {t: "Qora dengiz", c: false},
        {t: "Oq dengiz", c: false},
        {t: "Aral dengizi", c: true},
        {t: "Qizil dengiz", c: false}
      ]
    },
    {
      q: "Qaysi daryo Afrikada joylashgan?",
      a: [
        {t: "Yangzi", c: false},
        {t: "Nil", c: true},
        {t: "Amazonka", c: false},
        {t: "Missisipi", c: false}
      ]
    }
  ],


  ona_tili: [
    {
      q: "So‘z turkumlari nechta?",
      a: [
        {t: "10", c: false},
        {t: "12", c: true},
        {t: "14", c: false},
        {t: "8", c: false}
      ]
    },
    {
      q: "Fe’l qanday so‘z turkumiga kiradi?",
      a: [
        {t: "Sifat", c: false},
        {t: "Harakat fe'li", c: true},
        {t: "Ism", c: false},
        {t: "O‘rin so‘zi", c: false}
      ]
    },
    {
      q: "O‘zbek tilida nechta unli harf bor?",
      a: [
        {t: "14", c: false},
        {t: "11", c: false},
        {t: "10", c: false},
        {t: "12", c: true}
      ]
    },
    {
      q: "Sifat so‘z turkumiga kiradigan so‘z nima?",
      a: [
        {t: "Yugurdi", c: false},
        {t: "Kitob", c: false},
        {t: "U", c: false},
        {t: "Chiroyli", c: true}
      ]
    },
    {
      q: "Predlog nima vazifani bajaradi?",
      a: [
        {t: "So‘zlarni bog‘laydi", c: true},
        {t: "Harakatni bildiradi", c: false},
        {t: "Ob’ektni ko‘rsatadi", c: false},
        {t: "Sifat beradi", c: false}
      ]
    },
    {
      q: "Sinonim so‘z nima?",
      a: [
        {t: "Ma’nosi qarama-qarshi so‘z", c: false},
        {t: "Turkum so‘z", c: false},
        {t: "Ma’nosi bir xil so‘z", c: true},
        {t: "O‘rin so‘zi", c: false}
      ]
    },
    {
      q: "Antonim so‘z nima?",
      a: [
        {t: "Ma’nosi bir xil so‘z", c: false},
        {t: "Ma’nosi qarama-qarshi so‘z", c: true},
        {t: "Fe’l", c: false},
        {t: "Sifat", c: false}
      ]
    },
    {
      q: "O‘zbek tilida nechta undosh harf bor?",
      a: [
        {t: "12", c: false},
        {t: "24", c: true},
        {t: "20", c: false},
        {t: "26", c: false}
      ]
    },
    {
      q: "Ravish so‘z turkumiga misol?",
      a: [
        {t: "Chiroyli kitob", c: false},
        {t: "Maktab", c: false},
        {t: "Tez yugurdi", c: true},
        {t: "U", c: false}
      ]
    },
    {
      q: "O‘zbek tilidagi otlar qanday tasniflanadi?",
      a: [
        {t: "Fe’l va sifat", c: false},
        {t: "Predlog va ot", c: false},
        {t: "Ravish va sifat", c: false},
        {t: "Jismoniy va mavhum", c: true}
      ]
    },
    {
      q: "Ishonch bildiruvchi so‘z turkumi qaysi?",
      a: [
        {t: "Fe’l", c: false},
        {t: "Modal so‘z", c: true},
        {t: "Ot", c: false},
        {t: "Sifat", c: false}
      ]
    },
    {
      q: "Ko‘plikni bildiruvchi qo‘shimcha qanday qo‘shiladi?",
      a: [
        {t: "-ing / -ing", c: false},
        {t: "-da / -da", c: false},
        {t: "-lar / -lar", c: true},
        {t: "-ni / -ni", c: false}
      ]
    },
    {
      q: "Raddiya so‘z nima vazifani bajaradi?",
      a: [
        {t: "So‘zlarni bog‘laydi", c: false},
        {t: "Hayrat, taajjub bildiradi", c: true},
        {t: "Ob’ektni bildiradi", c: false},
        {t: "Fe’lni bildiradi", c: false}
      ]
    },
    {
      q: "E’tiborli so‘z turkumi qaysi?",
      a: [
        {t: "Fe’l", c: false},
        {t: "Sifat", c: false},
        {t: "Ot", c: false},
        {t: "O‘rin so‘zi", c: true}
      ]
    },
    {
      q: "O‘zbek tilidagi so‘z turkumlari nechta asosiyga bo‘linadi?",
      a: [
        {t: "12", c: false},
        {t: "9", c: true},
        {t: "10", c: false},
        {t: "11", c: false}
      ]
    },
    {
      q: "Ot so‘z turkumiga misol?",
      a: [
        {t: "Yugurdi", c: false},
        {t: "Chiroyli", c: false},
        {t: "Tez", c: false},
        {t: "Kitob", c: true}
      ]
    },
    {
      q: "Sifat so‘z turkumi nima vazifani bajaradi?",
      a: [
        {t: "Ob’ektni tavsiflaydi", c: true},
        {t: "Harakatni bildiradi", c: false},
        {t: "So‘zlarni bog‘laydi", c: false},
        {t: "Modal ma’no beradi", c: false}
      ]
    },
    {
      q: "Fe’lning zamoni qaysi turkumga kiradi?",
      a: [
        {t: "Ot", c: false},
        {t: "Harakat turkumi", c: true},
        {t: "Sifat", c: false},
        {t: "Ravish", c: false}
      ]
    },
    {
      q: "So‘zning ildiz qismi nima?",
      a: [
        {t: "Qo‘shimcha", c: false},
        {t: "Birlashma qismi", c: false},
        {t: "Asosiy ma’nosi bo‘lgan qism", c: true},
        {t: "Tugatqich", c: false}
      ]
    },
    {
      q: "O‘zbek tilidagi predloglar nima vazifani bajaradi?",
      a: [
        {t: "Ob’ektni bildiradi", c: false},
        {t: "Fe’lni bildiradi", c: false},
        {t: "Sifat beradi", c: false},
        {t: "So‘zlarni bog‘laydi", c: true}
      ]
    }
  ],

  adabiyot: [
    {
      q: "O‘zbek klassik adabiyotidagi Alisher Navoiy qaysi asari bilan mashhur?",
      a: [
        {t: "Layli va Majnun", c: false},
        {t: "Xamsa", c: true},
        {t: "Shum bola", c: false},
        {t: "O‘tgan kunlar", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotidagi hikoya janriga misol?",
      a: [
        {t: "Layli va Majnun", c: false},
        {t: "Xamsa", c: false},
        {t: "O‘tgan kunlar", c: false},
        {t: "Bo‘ri va quyon", c: true}
      ]
    },
    {
      q: "Drama janriga misol?",
      a: [
        {t: "Xamsa", c: false},
        {t: "Alpomish", c: true},
        {t: "Bo‘ri va quyon", c: false},
        {t: "Shum bola", c: false}
      ]
    },
    {
      q: "O‘zbek she’riyatida ruboiy janri kim bilan bog‘liq?",
      a: [
        {t: "Abdulla Qodiriy", c: false},
        {t: "Alisher Navoiy", c: true},
        {t: "Cholpon", c: false},
        {t: "Erkin Vohidov", c: false}
      ]
    },
    {
      q: "Romanning asosiy xususiyati nima?",
      a: [
        {t: "Doimo she’r bo‘lishi", c: false},
        {t: "Hikoya janriga qaraganda uzun bo‘lishi", c: true},
        {t: "Faol dramaturgik shakl", c: false},
        {t: "Faqat bolalar uchun yozilgan", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotidagi «O‘tgan kunlar» romani muallifi?",
      a: [
        {t: "Alisher Navoiy", c: false},
        {t: "Cho‘lpon", c: false},
        {t: "Abdulla Qodiriy", c: true},
        {t: "Erkin Vohidov", c: false}
      ]
    },
    {
      q: "Lirik janr nima bilan bog‘liq?",
      a: [
        {t: "Shaxsiy his-tuyg‘ularni ifodalash", c: true},
        {t: "Voqeani hikoya qilish", c: false},
        {t: "Drama sahnasida", c: false},
        {t: "Nasr asarlarida", c: false}
      ]
    },
    {
      q: "O‘zbek xalq dostonlariga misol?",
      a: [
        {t: "Xamsa", c: false},
        {t: "Shum bola", c: false},
        {t: "Layli va Majnun", c: false},
        {t: "Alpomish", c: true}
      ]
    },
    {
      q: "Metafora nima?",
      a: [
        {t: "So‘zning to‘g‘ridan-to‘g‘ri ma’nosi", c: false},
        {t: "So‘zning ma’noni bilvosita ifodasi", c: true},
        {t: "Jumlaning grammatik qismi", c: false},
        {t: "Voqea joyi", c: false}
      ]
    },
    {
      q: "Simvol nima?",
      a: [
        {t: "Ma’noni ramziy ifodalash", c: true},
        {t: "Haqiqiy obyekt", c: false},
        {t: "Matnning birinchi qismi", c: false},
        {t: "Gapning oxiri", c: false}
      ]
    },
    {
      q: "Personaj kim?",
      a: [
        {t: "Muallif", c: false},
        {t: "Asardagi qahramon", c: true},
        {t: "O‘quvchi", c: false},
        {t: "Janr", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotidagi «Shum bola» asari muallifi?",
      a: [
        {t: "Abdulla Qodiriy", c: false},
        {t: "G‘afur G‘ulom", c: true},
        {t: "Alisher Navoiy", c: false},
        {t: "Cho‘lpon", c: false}
      ]
    },
    {
      q: "Epik janr nima bilan bog‘liq?",
      a: [
        {t: "Shaxsiy his-tuyg‘ular", c: false},
        {t: "Drama sahnasi", c: false},
        {t: "Voqeani hikoya qilish", c: true},
        {t: "She’rlar", c: false}
      ]
    },
    {
      q: "O‘zbek she’riyatida Cho‘lpon qaysi janr bilan mashhur?",
      a: [
        {t: "Lirik she’riyat", c: true},
        {t: "Doston", c: false},
        {t: "Nasr", c: false},
        {t: "Drama", c: false}
      ]
    },
    {
      q: "Dialog nima?",
      a: [
        {t: "Fikrning ichki monologi", c: false},
        {t: "Metafora", c: false},
        {t: "Ikki yoki bir nechta odamning suhbat shakli", c: true},
        {t: "Asar nomi", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotida Erkin Vohidov qaysi janr bilan tanilgan?",
      a: [
        {t: "Nasr", c: false},
        {t: "Drama", c: false},
        {t: "She’riyat", c: true},
        {t: "Doston", c: false}
      ]
    },
    {
      q: "Alegoriya nima?",
      a: [
        {t: "Asardagi voqea", c: false},
        {t: "Fikr yoki tushunchani ramziy tarzda ifodalash", c: true},
        {t: "Personaj nomi", c: false},
        {t: "Janr", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotida satira nima bilan bog‘liq?",
      a: [
        {t: "Shaxsiy his-tuyg‘ular", c: false},
        {t: "Drama sahnasi", c: false},
        {t: "Jamiyatni tanqid qilish", c: true},
        {t: "Doston", c: false}
      ]
    },
    {
      q: "Fokus nima?",
      a: [
        {t: "Hikoya qahramoni", c: false},
        {t: "Muallif ismi", c: false},
        {t: "Asar nomi", c: false},
        {t: "Asarning markaziy g‘oyasi", c: true}
      ]
    },
    {
      q: "O‘zbek adabiyotida fantastika janri nima?",
      a: [
        {t: "Haqiqiy voqealar", c: false},
        {t: "Faqat tarixiy voqealar", c: false},
        {t: "O‘rta va kelajakdagi voqealarni tasvirlaydi", c: true},
        {t: "Shaxsiy his-tuyg‘ular", c: false}
      ]
    }
  ],


  ingliz_tili: [
    {
      q: "What is the plural form of 'child'?",
      a: [
        {t: "childs", c: false},
        {t: "children", c: true},
        {t: "childes", c: false},
        {t: "child", c: false}
      ]
    },
    {
      q: "Choose the correct past tense: 'I ____ to the store yesterday.'",
      a: [
        {t: "goes", c: false},
        {t: "gone", c: false},
        {t: "went", c: true},
        {t: "going", c: false}
      ]
    },
    {
      q: "Select the correct article: 'She bought ____ apple.'",
      a: [
        {t: "a", c: false},
        {t: "the", c: false},
        {t: "an", c: true},
        {t: "no article", c: false}
      ]
    },
    {
      q: "What is the opposite of 'happy'?",
      a: [
        {t: "sad", c: true},
        {t: "angry", c: false},
        {t: "tired", c: false},
        {t: "excited", c: false}
      ]
    },
    {
      q: "Fill in the blank: 'I have ____ my homework.'",
      a: [
        {t: "do", c: false},
        {t: "done", c: true},
        {t: "did", c: false},
        {t: "doing", c: false}
      ]
    },
    {
      q: "Choose the correct question form: '_____ you like pizza?'",
      a: [
        {t: "Did", c: false},
        {t: "Does", c: false},
        {t: "Do", c: true},
        {t: "Doing", c: false}
      ]
    },
    {
      q: "Select the synonym for 'big'.",
      a: [
        {t: "small", c: false},
        {t: "large", c: true},
        {t: "tiny", c: false},
        {t: "short", c: false}
      ]
    },
    {
      q: "Choose the correct preposition: 'He is good ___ math.'",
      a: [
        {t: "at", c: true},
        {t: "in", c: false},
        {t: "on", c: false},
        {t: "for", c: false}
      ]
    },
    {
      q: "Which word is an adjective?",
      a: [
        {t: "run", c: false},
        {t: "quickly", c: false},
        {t: "beautiful", c: true},
        {t: "happiness", c: false}
      ]
    },
    {
      q: "Fill in the blank: 'She ____ to school every day.'",
      a: [
        {t: "go", c: false},
        {t: "goes", c: true},
        {t: "went", c: false},
        {t: "gone", c: false}
      ]
    },
    {
      q: "What is the plural of 'mouse'?",
      a: [
        {t: "mouses", c: false},
        {t: "mouse", c: false},
        {t: "mice", c: true},
        {t: "mices", c: false}
      ]
    },
    {
      q: "Choose the correct word: 'I have never ____ to Paris.'",
      a: [
        {t: "been", c: true},
        {t: "go", c: false},
        {t: "went", c: false},
        {t: "being", c: false}
      ]
    },
    {
      q: "Select the correct comparative form: 'My house is ____ than yours.'",
      a: [
        {t: "big", c: false},
        {t: "biggest", c: false},
        {t: "bigger", c: true},
        {t: "more big", c: false}
      ]
    },
    {
      q: "Choose the correct negative sentence: 'I ____ like coffee.'",
      a: [
        {t: "does", c: false},
        {t: "do not", c: true},
        {t: "am not", c: false},
        {t: "did", c: false}
      ]
    },
    {
      q: "Fill in the blank: 'He ____ playing football now.'",
      a: [
        {t: "are", c: false},
        {t: "is", c: true},
        {t: "was", c: false},
        {t: "be", c: false}
      ]
    },
    {
      q: "Which word is a verb?",
      a: [
        {t: "beautiful", c: false},
        {t: "run", c: true},
        {t: "happiness", c: false},
        {t: "quick", c: false}
      ]
    },
    {
      q: "Choose the correct future form: 'I ____ go to the park tomorrow.'",
      a: [
        {t: "am", c: false},
        {t: "will", c: true},
        {t: "have", c: false},
        {t: "did", c: false}
      ]
    },
    {
      q: "Select the synonym for 'happy'.",
      a: [
        {t: "sad", c: false},
        {t: "angry", c: false},
        {t: "joyful", c: true},
        {t: "tired", c: false}
      ]
    },
    {
      q: "Fill in the blank: 'They ____ dinner at 7 pm every day.'",
      a: [
        {t: "has", c: false},
        {t: "had", c: false},
        {t: "have", c: true},
        {t: "having", c: false}
      ]
    },
    {
      q: "Choose the correct past continuous: 'I ____ reading when she called.'",
      a: [
        {t: "am", c: false},
        {t: "were", c: false},
        {t: "be", c: false},
        {t: "was", c: true}
      ]
    }
  ],


  informatika: [
    {
      q: "HTML nimaning qisqartmasi?",
      a: [
        {t: "HighText Machine Language", c: false},
        {t: "HyperText Markup Language", c: true},
        {t: "Home Tool Markup Language", c: false},
        {t: "Hyper Tool Multi Language", c: false}
      ]
    },
    {
      q: "CSS nimani boshqaradi?",
      a: [
        {t: "Matn tarkibini", c: false},
        {t: "Serverni", c: false},
        {t: "Sahifa ko‘rinishini", c: true},
        {t: "Raqamlarni", c: false}
      ]
    },
    {
      q: "JavaScript qaysi dasturlash tili hisoblanadi?",
      a: [
        {t: "Skript tili", c: true},
        {t: "Past darajali", c: false},
        {t: "Majburiy", c: false},
        {t: "Ma'lumotlar bazasi", c: false}
      ]
    },
    {
      q: "Kompyuter viruslari nima qiladi?",
      a: [
        {t: "Tez ishlashini oshiradi", c: false},
        {t: "Ma'lumotlarni saqlaydi", c: false},
        {t: "Internetni tezlashtiradi", c: false},
        {t: "Tizimga zarar yetkazadi", c: true}
      ]
    },
    {
      q: "RAM nima vazifani bajaradi?",
      a: [
        {t: "Vaqtinchalik ma'lumot saqlaydi", c: true},
        {t: "Doimiy ma'lumot saqlaydi", c: false},
        {t: "Internetni boshqaradi", c: false},
        {t: "Ekran rangini sozlaydi", c: false}
      ]
    },
    {
      q: "IP manzil nima uchun ishlatiladi?",
      a: [
        {t: "Parolni saqlash uchun", c: false},
        {t: "Tarmoqdagi qurilmani aniqlash uchun", c: true},
        {t: "Rasm yaratish uchun", c: false},
        {t: "Virusni aniqlash uchun", c: false}
      ]
    },
    {
      q: "HTML da havola (link) qanday belgilanadi?",
      a: [
        {t: "<p>", c: false},
        {t: "<div>", c: false},
        {t: "<a>", c: true},
        {t: "<h1>", c: false}
      ]
    },
    {
      q: "Python dasturlash tilida izoh yozish uchun nima ishlatiladi?",
      a: [
        {t: "//", c: false},
        {t: "#", c: true},
        {t: "/* */", c: false},
        {t: "", c: false}
      ]
    },
    {
      q: "Kompyuter tarmog‘i nima?",
      a: [
        {t: "Qurilmalar orasidagi ma'lumot uzatish tizimi", c: true},
        {t: "Internet brauzeri", c: false},
        {t: "Fayl yaratish dasturi", c: false},
        {t: "Parolni saqlash dasturi", c: false}
      ]
    },
    {
      q: "Binar sanoq tizimida nechta raqam ishlatiladi?",
      a: [
        {t: "10", c: false},
        {t: "16", c: false},
        {t: "2", c: true},
        {t: "8", c: false}
      ]
    },
    {
      q: "CD-ROM nima uchun ishlatiladi?",
      a: [
        {t: "Ma'lumotlarni tez yozish uchun", c: false},
        {t: "Ma'lumotlarni o‘qish uchun", c: true},
        {t: "Internetga ulanish uchun", c: false},
        {t: "Ekran sozlash uchun", c: false}
      ]
    },
    {
      q: "Java dasturlash tilida sinfni (class) qanday e’lon qilamiz?",
      a: [
        {t: "function ClassName {}", c: false},
        {t: "var ClassName {}", c: false},
        {t: "def ClassName {}", c: false},
        {t: "class ClassName {}", c: true}
      ]
    },
    {
      q: "Algoritm nima?",
      a: [
        {t: "Masalani yechish bo‘yicha aniq qadamlar ketma-ketligi", c: true},
        {t: "Dastur kodi", c: false},
        {t: "Internet protokoli", c: false},
        {t: "Grafik interfeys", c: false}
      ]
    },
    {
      q: "WWW nimaning qisqartmasi?",
      a: [
        {t: "Wide World Web", c: false},
        {t: "Web World Wide", c: false},
        {t: "World Wide Web", c: true},
        {t: "World Web Wide", c: false}
      ]
    },
    {
      q: "Fayl kengaytmasi .jpg qaysi turga kiradi?",
      a: [
        {t: "Matn fayli", c: false},
        {t: "Video fayli", c: false},
        {t: "Rasm fayli", c: true},
        {t: "Dastur fayli", c: false}
      ]
    },
    {
      q: "DNS nima vazifani bajaradi?",
      a: [
        {t: "Domen nomini IP manzilga aylantiradi", c: true},
        {t: "Ma’lumotlarni shifrlaydi", c: false},
        {t: "Tarmoq tezligini oshiradi", c: false},
        {t: "Parollarni saqlaydi", c: false}
      ]
    },
    {
      q: "USB port nima uchun ishlatiladi?",
      a: [
        {t: "Internetni tezlashtirish uchun", c: false},
        {t: "Dastur yozish uchun", c: false},
        {t: "Qurilmalarni ulash uchun", c: true},
        {t: "Virusni yo‘q qilish uchun", c: false}
      ]
    },
    {
      q: "Firewall nima qilmoqda?",
      a: [
        {t: "Tarmoq xavfsizligini ta’minlaydi", c: true},
        {t: "Internet tezligini oshiradi", c: false},
        {t: "Ma’lumotlarni saqlaydi", c: false},
        {t: "Ekran rangini sozlaydi", c: false}
      ]
    },
    {
      q: "Kompyuterning qattiq diski nima qiladi?",
      a: [
        {t: "Vaqtinchalik ma’lumot saqlaydi", c: false},
        {t: "Doimiy ma’lumot saqlaydi", c: true},
        {t: "Internetga ulanadi", c: false},
        {t: "Dastur yaratadi", c: false}
      ]
    },
    {
      q: "HTML da sarlavha (heading) tagi qaysi?",
      a: [
        {t: "<p>", c: false},
        {t: "<div>", c: false},
        {t: "<span>", c: false},
        {t: "<h1>", c: true}
      ]
    }
  ],
  rus_tili: [
    {
      q: "Какой из разделов языкознания изучает устойчивые сочетания слов?",
      a: [
        {t: "Морфология", c: false},
        {t: "Фразеология", c: true},
        {t: "Лексикология", c: false},
        {t: "Этимология", c: false}
      ]
    },
    {
      q: "В каком ряду во всех словах пропущена буква Ь?",
      a: [
        {t: "Интерв_ю, ад_ютант, из_ян", c: false},
        {t: "Под_язд, суб_ект, в_юга", c: false},
        {t: "П_едестал, прем_ера, ар_ергард", c: true},
        {t: "Об_явление, с_ёмка, бур_ян", c: false}
      ]
    },
    {
      q: "Какой метод обучения предполагает самостоятельное открытие учащимися новых знаний?",
      a: [
        {t: "Иллюстративный", c: false},
        {t: "Проблемный", c: true},
        {t: "Репродуктивный", c: false},
        {t: "Объяснительный", c: false}
      ]
    },
    {
      q: "Укажите предложение с обособленным приложением:",
      a: [
        {t: "Уставшие, дети быстро уснули.", c: false},
        {t: "Мой брат, врач по профессии, живет в Ташкенте.", c: true},
        {t: "Несмотря на дождь, мы вышли.", c: false},
        {t: "Читая книгу, я забыл о времени.", c: false}
      ]
    },
    {
      q: "Какое слово является архаизмом?",
      a: [
        {t: "Компьютер", c: false},
        {t: "Ланиты", c: true},
        {t: "Спутник", c: false},
        {t: "Маркетинг", c: false}
      ]
    },
    {
      q: "В каком слове пишется буква О после шипящей?",
      a: [
        {t: "Туш_нка", c: false},
        {t: "Ноч_вка", c: false},
        {t: "Крюч_к", c: true},
        {t: "Ш_пот", c: false}
      ]
    },
    {
      q: "Какой термин обозначает повторение одинаковых гласных звуков в стихе?",
      a: [
        {t: "Аллитерация", c: false},
        {t: "Ассонанс", c: true},
        {t: "Метафора", c: false},
        {t: "Эпитет", c: false}
      ]
    },
    {
      q: "Укажите верное количество Н в предложении: 'Девочка воспита_а бабушкой, она очень воспита_а'.",
      a: [
        {t: "НН и Н", c: false},
        {t: "Н и НН", c: true},
        {t: "Н и Н", c: false},
        {t: "НН и НН", c: false}
      ]
    },
    {
      q: "К какому типу относится сказуемое в предложении: 'Он пустился в рассуждения'?",
      a: [
        {t: "Простое глагольное", c: true},
        {t: "Составное глагольное", c: false},
        {t: "Составное именное", c: false},
        {t: "Сложное", c: false}
      ]
    },
    {
      q: "Выберите вариант, где пишется И:",
      a: [
        {t: "Пр_одолеть", c: false},
        {t: "Пр_чудливый", c: true},
        {t: "Пр_зидент", c: false},
        {t: "Пр_образовать", c: false}
      ]
    },
    {
      q: "Какое из существительных является общим родом?",
      a: [
        {t: "Директор", c: false},
        {t: "Врач", c: false},
        {t: "Забияка", c: true},
        {t: "Профессор", c: false}
      ]
    },
    {
      q: "Какое из этих слов пишется СЛИТНО?",
      a: [
        {t: "(В)течение дня", c: false},
        {t: "(В)виду обстоятельств", c: true},
        {t: "(В)продолжение урока", c: false},
        {t: "(В)связи с этим", c: false}
      ]
    },
    {
      q: "Укажите безличное предложение:",
      a: [
        {t: "Светает.", c: true},
        {t: "Люблю грозу в начале мая.", c: false},
        {t: "Цыплят по осени считают.", c: false},
        {t: "Иду в школу.", c: false}
      ]
    },
    {
      q: "В каком варианте ударение указано НЕВЕРНО?",
      a: [
        {t: "КаталОг", c: false},
        {t: "КвартАл", c: false},
        {t: "ОблегчИть", c: false},
        {t: "СредствА", c: true}
      ]
    },
    {
      q: "Как называется минимальная значимая часть слова?",
      a: [
        {t: "Фонема", c: false},
        {t: "Морфема", c: true},
        {t: "Графема", c: false},
        {t: "Лексема", c: false}
      ]
    },
    {
      q: "Какой союз является подчинительным?",
      a: [
        {t: "Однако", c: false},
        {t: "Потому что", c: true},
        {t: "Ибо (в значении И)", c: false},
        {t: "Зато", c: false}
      ]
    },
    {
      q: "Укажите предложение, где НЕ со словом пишется раздельно:",
      a: [
        {t: "Это был (не)забываемый вечер.", c: false},
        {t: "Он (не)рад встрече.", c: true},
        {t: "(Не)счастье, а горе.", c: false},
        {t: "(Не)брежный почерк.", c: false}
      ]
    },
    {
      q: "Какой литературный троп использован: 'И слышно было до рассвета, как ликовал француз'?",
      a: [
        {t: "Метонимия", c: true},
        {t: "Гипербола", c: false},
        {t: "Олицетворение", c: false},
        {t: "Литота", c: false}
      ]
    },
    {
      q: "В каком слове после Ц пишется буква И?",
      a: [
        {t: "Ц_ган", c: false},
        {t: "Ц_плёнок", c: false},
        {t: "Ц_вилизация", c: true},
        {t: "Ц_почки", c: false}
      ]
    },
    {
      q: "Какой падеж никогда не употребляется с предлогом?",
      a: [
        {t: "Родительный", c: false},
        {t: "Именительный", c: true},
        {t: "Творительный", c: false},
        {t: "Предложный", c: false}
      ]
    }
  ]
};

// ---------------- Savolni ko‘rsatish ----------------
function loadQuestion() {
    const subjectSelect = document.getElementById("subject");
    const newSubject = subjectSelect.value;

    if (!tests[newSubject]) {
        alert("Ushbu fan uchun test mavjud emas!");
        return;
    }

    // Agar fan o‘zgarsa, reset qilamiz
    if (currentSubject !== newSubject) {
        currentSubject = newSubject;
        currentQuestionIndex = 0;
        score = 0;
    }

    showQuestion();
}

function showQuestion() {
    if (!currentSubject) return;

    const questions = tests[currentSubject];

    if (!questions || currentQuestionIndex >= questions.length) {
        finish();
        return;
    }

    const q = questions[currentQuestionIndex];
    document.getElementById("question").innerHTML = `(${currentQuestionIndex+1}/${questions.length}) ${q.q}`;

    const shuffledAnswers = shuffleArray([...q.a]);
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    shuffledAnswers.forEach(ans => {
        const btn = document.createElement("button");
        btn.innerText = ans.t;
        btn.onclick = () => {
            document.querySelectorAll("#answers button").forEach(b=>b.disabled=true);

            if(ans.c){
                btn.style.background = "green";
                score += POINT;
            } else {
                btn.style.background = "red";
                score -= POINT;
                if(score < 0) score = 0;
            }

            setTimeout(() => {
                currentQuestionIndex++;
                showQuestion();
            }, 500);
        };
        answersDiv.appendChild(btn);
    });
}

// ---------------- Test tugagach ----------------
function finish() {
    const name = document.getElementById("name").value || "Anonim";
    alert(`Test tugadi!\nIsm: ${name}\nFan: ${currentSubject}\nBall: ${score}`);

    sendToTelegram(name, currentSubject, score);

    currentQuestionIndex = 0;
    score = 0;
    document.getElementById("question").innerHTML = "";
    document.getElementById("answers").innerHTML = "";
}
function showQuestion() {
    if (!currentSubject) return;

    const questions = tests[currentSubject];
    const POINT = 5; // Har bir to'g'ri javob uchun 5 ball

    if (!questions || currentQuestionIndex >= questions.length) {
        finish();
        return;
    }

    const q = questions[currentQuestionIndex];
    document.getElementById("question").innerHTML = `(${currentQuestionIndex + 1}/${questions.length}) ${q.q}`;

    const shuffledAnswers = shuffleArray([...q.a]);
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    shuffledAnswers.forEach(ans => {
        const btn = document.createElement("button");
        btn.innerText = ans.t;
        btn.onclick = () => {
            // Bir marta bosilgandan keyin boshqa tugmalarni bloklash
            document.querySelectorAll("#answers button").forEach(b => b.disabled = true);

            if (ans.c) {
                // To'g'ri javob bo'lsa
                btn.style.background = "green";
                score += POINT; // 5 ball qo'shiladi
            } else {
                // Noto'g'ri javob bo'lsa
                btn.style.background = "red";
                // score o'zgarishsiz qoladi (hech narsa ayirilmaydi)
            }

            setTimeout(() => {
                currentQuestionIndex++;
                showQuestion();
            }, 600); // 0.6 soniyadan keyin keyingi savol
        };
        answersDiv.appendChild(btn);
    });
}
// ---------------- Telegramga yuborish ----------------
function sendToTelegram(name, fan, score){
    const token = "8459209047:AAEor00-rMi2ZoISAvug1fXkIME8yXMpbO8"; 
    const chat_id = "7050310480"; 
  const year = document.getElementById("year").value;

const text = `Online Test natijasi  
Ism: ${name}
Tug‘ilgan yil: ${year}
Fan: ${fan}
Ball: ${score}`;


    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({chat_id, text})
    }).then(res=>console.log(res))
      .catch(err=>console.error(err));
}

// ---------------- Helper ----------------
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
