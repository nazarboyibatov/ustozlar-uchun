const tests = {
  matematika: [
    {
      q: "f(x) = x² − 6x + 13 funksiyaning minimum qiymati?",
      a: [
        {t: "9", c: false},
        {t: "4", c: true},
        {t: "1", c: false},
        {t: "13", c: false}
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
        {t: "1", c: true},
        {t: "0", c: false},
        {t: "2", c: false},
        {t: "sin2x", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  algebra: [
    {
      q: "Agar (x + 2)(x - 3) = 0 bo‘lsa, x ning qiymatlari qanday?",
      a: [
        {t: "3 va -2", c: true},
        {t: "-3 va 2", c: false},
        {t: "5 va -1", c: false},
        {t: "0 va 1", c: false}
      ]
    },
    {
      q: "x² - 5x + 6 tenglamaning ildizlari nima?",
      a: [
        {t: "2 va 3", c: true},
        {t: "1 va 6", c: false},
        {t: "-2 va -3", c: false},
        {t: "0 va 5", c: false}
      ]
    },
    {
      q: "If x + y = 10 and x - y = 4, then x nima?",
      a: [
        {t: "7", c: true},
        {t: "3", c: false},
        {t: "6", c: false},
        {t: "4", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  geometriya: [
    {
      q: "To‘g‘ri to‘rtburchakning diagonali 5 ga teng, tomonlarining uzunliklari nima bo‘lishi mumkin?",
      a: [
        {t: "3 va 4", c: true},
        {t: "2 va 6", c: false},
        {t: "1 va 5", c: false},
        {t: "4 va 5", c: false}
      ]
    },
    {
      q: "Doiraning radiusi 7 bo‘lsa, uning aylana uzunligi qanday?",
      a: [
        {t: "44", c: true},
        {t: "49", c: false},
        {t: "14", c: false},
        {t: "22", c: false}
      ]
    },
    {
      q: "Teng yonli uchburchakning burchaklari qanday?",
      a: [
        {t: "60°, 60°, 60°", c: true},
        {t: "90°, 45°, 45°", c: false},
        {t: "30°, 60°, 90°", c: false},
        {t: "120°, 30°, 30°", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  fizika: [
    {
      q: "Yorug‘lik tezligi vakuumda nechaga teng?",
      a: [
        {t: "3×10⁸ m/s", c: true},
        {t: "1.5×10⁸ m/s", c: false},
        {t: "3×10⁶ m/s", c: false},
        {t: "10⁸ m/s", c: false}
      ]
    },
    {
      q: "Kuchlanish qanday o‘lchanadi?",
      a: [
        {t: "Volt", c: true},
        {t: "Amper", c: false},
        {t: "Vatt", c: false},
        {t: "Ohm", c: false}
      ]
    },
    {
      q: "Jismning og‘irlik kuchi qanday ataladi?",
      a: [
        {t: "Gravitatsiya kuchi", c: true},
        {t: "Elektromagnit kuchi", c: false},
        {t: "Neys kuchi", c: false},
        {t: "Magnit kuchi", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  kimyo: [
    {
      q: "Avogadro soni nechaga teng?",
      a: [
        {t: "6.02×10²³", c: true},
        {t: "3.14", c: false},
        {t: "9.8", c: false},
        {t: "1.6×10⁻¹⁹", c: false}
      ]
    },
    {
      q: "Vodorodning atom raqami nechchi?",
      a: [
        {t: "1", c: true},
        {t: "2", c: false},
        {t: "3", c: false},
        {t: "4", c: false}
      ]
    },
    {
      q: "Kimyoviy elementlarning jadvali kim tomonidan ishlab chiqilgan?",
      a: [
        {t: "Dmitriy Mendeleyev", c: true},
        {t: "Isaac Newton", c: false},
        {t: "Albert Einstein", c: false},
        {t: "Marie Curie", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  biologiya: [
    {
      q: "DNK ning asosiy vazifasi nima?",
      a: [
        {t: "Genetik axborotni saqlash", c: true},
        {t: "Energiya ishlab chiqarish", c: false},
        {t: "Nafas olish", c: false},
        {t: "Hazm qilish", c: false}
      ]
    },
    {
      q: "Qon aylanish tizimi qaysi organ tomonidan boshqariladi?",
      a: [
        {t: "Yurak", c: true},
        {t: "Jigar", c: false},
        {t: "O‘pka", c: false},
        {t: "Buyrak", c: false}
      ]
    },
    {
      q: "Fotosintez jarayoni qayerda sodir bo‘ladi?",
      a: [
        {t: "Yashil barglarda", c: true},
        {t: "Poyalarda", c: false},
        {t: "Kidonlarda", c: false},
        {t: "O‘simlik ildizlarida", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  tarix: [
    {
      q: "Amir Temur qaysi yilda tug‘ilgan?",
      a: [
        {t: "1336", c: true},
        {t: "1405", c: false},
        {t: "1300", c: false},
        {t: "1350", c: false}
      ]
    },
    {
      q: "O‘zbekiston mustaqillikka qachon erishgan?",
      a: [
        {t: "1991", c: true},
        {t: "1989", c: false},
        {t: "1995", c: false},
        {t: "2000", c: false}
      ]
    },
    {
      q: "Qadimgi Misr qaysi daryo bo‘yida joylashgan?",
      a: [
        {t: "Nil", c: true},
        {t: "Amazonka", c: false},
        {t: "Yangzi", c: false},
        {t: "Missisipi", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  geografiya: [
    {
      q: "Eng katta okean qaysi?",
      a: [
        {t: "Tinch okeani", c: true},
        {t: "Atlantika", c: false},
        {t: "Hind", c: false},
        {t: "Shimoliy Muz", c: false}
      ]
    },
    {
      q: "Dunyoning eng baland tog‘i qaysi?",
      a: [
        {t: "Everest", c: true},
        {t: "K2", c: false},
        {t: "Kangchenjunga", c: false},
        {t: "Lhotse", c: false}
      ]
    },
    {
      q: "Qaysi daryo eng uzun hisoblanadi?",
      a: [
        {t: "Nil", c: true},
        {t: "Amazonka", c: false},
        {t: "Missisipi", c: false},
        {t: "Yangzi", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  ona_tili: [
    {
      q: "So‘z turkumlari nechta?",
      a: [
        {t: "12", c: true},
        {t: "10", c: false},
        {t: "8", c: false},
        {t: "14", c: false}
      ]
    },
    {
      q: "Fe'l qanday so'z turkumiga kiradi?",
      a: [
        {t: "Harakat fe'li", c: true},
        {t: "Sifat", c: false},
        {t: "Ism", c: false},
        {t: "O‘rin so‘zi", c: false}
      ]
    },
    {
      q: "O‘zbek tilida nechta unli harf bor?",
      a: [
        {t: "12", c: true},
        {t: "14", c: false},
        {t: "10", c: false},
        {t: "11", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  adabiyot: [
    {
      q: "Alisher Navoiy qaysi janrda mashhur?",
      a: [
        {t: "G‘azal", c: true},
        {t: "Roman", c: false},
        {t: "Drama", c: false},
        {t: "Qissa", c: false}
      ]
    },
    {
      q: "Beruniy qaysi sohada mashhur olim edi?",
      a: [
        {t: "Tarix va geografiya", c: true},
        {t: "Adabiyot", c: false},
        {t: "Kimyo", c: false},
        {t: "Fizika", c: false}
      ]
    },
    {
      q: "O‘zbek adabiyotining asoschisi kim hisoblanadi?",
      a: [
        {t: "Abdulla Qodiriy", c: true},
        {t: "Alisher Navoiy", c: false},
        {t: "Cho‘lpon", c: false},
        {t: "Fitrat", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  ingliz_tili: [
    {
      q: "Past Simple zamoni qaysi?",
      a: [
        {t: "I went", c: true},
        {t: "I go", c: false},
        {t: "I am going", c: false},
        {t: "I will go", c: false}
      ]
    },
    {
      q: "‘He is reading’ jumlasining zamoni qanday?",
      a: [
        {t: "Present Continuous", c: true},
        {t: "Past Simple", c: false},
        {t: "Present Simple", c: false},
        {t: "Future Simple", c: false}
      ]
    },
    {
      q: "‘They have eaten’ jumlasining zamoni qanday?",
      a: [
        {t: "Present Perfect", c: true},
        {t: "Past Perfect", c: false},
        {t: "Future Perfect", c: false},
        {t: "Present Continuous", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ],

  informatika: [
    {
      q: "HTML nimaning qisqartmasi?",
      a: [
        {t: "HyperText Markup Language", c: true},
        {t: "HighText Machine Language", c: false},
        {t: "Hyper Tool Multi Language", c: false},
        {t: "Home Tool Markup Language", c: false}
      ]
    },
    {
      q: "CSS nimani boshqaradi?",
      a: [
        {t: "Sahifa ko‘rinishini", c: true},
        {t: "Matn tarkibini", c: false},
        {t: "Raqamlarni", c: false},
        {t: "Serverni", c: false}
      ]
    },
    {
      q: "JavaScript qaysi dasturlash tili hisoblanadi?",
      a: [
        {t: "Skript tili", c: true},
        {t: "Majburiy", c: false},
        {t: "Past darajali", c: false},
        {t: "Ma'lumotlar bazasi", c: false}
      ]
    }
    // 17 ta savol qo'shiladi
  ]
};
