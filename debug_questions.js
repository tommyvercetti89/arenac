// builder/build_all.js üretir, elle düzenleme.
const DEBUG_QUESTIONS = {
 "beginner": [
  {
   "id": "db-semicolon",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5\n    printf(\"%d\", x);\n    return 0;\n}",
   "old": "debug:beginner:0",
   "options": [
    {
     "tr": "x'e başlangıç değeri verilmemiş",
     "en": "x was given no starting value"
    },
    {
     "tr": "int x = 5 satırında ; eksik",
     "en": "The int x = 5 line has no ;"
    },
    {
     "tr": "%d yerine %s kullanılmalı",
     "en": "%s should be used, not %d"
    },
    {
     "tr": "printf yerine print yazılmalı",
     "en": "It should be print, not printf"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "C'de her deyim ; ile biter. Derleyici hatayı çoğu zaman bir sonraki satırda gösterir, o yüzden bir üst satıra da bak.",
    "en": "Every statement in C ends with ;. The compiler often points at the next line, so check the one above too."
   }
  },
  {
   "id": "db-assign-if",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int lives = 3;\n    if (lives = 0) {\n        printf(\"GAME OVER\");\n    } else {\n        printf(\"PLAY %d\", lives);\n    }\n    return 0;\n}",
   "old": "debug:beginner:1",
   "options": [
    {
     "tr": "lives eksi bir sayı olmalıydı",
     "en": "lives should be a negative number"
    },
    {
     "tr": "= karşılaştırmaz, değer atar",
     "en": "= assigns, it does not compare"
    },
    {
     "tr": "printf iki kez kullanılamaz",
     "en": "printf cannot be used twice"
    },
    {
     "tr": "else kısmı hiç yazılmamalıydı",
     "en": "The else part should not exist"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "lives = 0 oyuncunun bütün canlarını siler ve PLAY 0 yazar. Karşılaştırma için == gerekir.",
    "en": "lives = 0 wipes out the player's lives and prints PLAY 0. Comparing needs ==."
   }
  },
  {
   "id": "db-scanf-amp",
   "topic": "pointers",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int age = 0;\n    scanf(\"%d\", age);\n    printf(\"%d\", age);\n    return 0;\n}",
   "old": "debug:beginner:2",
   "options": [
    {
     "tr": "printf'e &age verilmeli",
     "en": "printf needs &age"
    },
    {
     "tr": "scanf'e &age verilmeli",
     "en": "scanf needs &age"
    },
    {
     "tr": "age float tipinde olmalı",
     "en": "age should be a float"
    },
    {
     "tr": "scanf %s ile kullanılmalı",
     "en": "scanf should use %s"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "scanf'in sayıyı yazabilmesi için kutunun adresini bilmesi gerekir. & \"adresi\" demektir.",
    "en": "scanf must know the address of the box to write into it, and & means \"address of\"."
   }
  },
  {
   "id": "db-off-by-one",
   "topic": "arrays",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {1, 2, 3, 4, 5};\n    int sum = 0;\n    for (int i = 0; i <= 5; i++) {\n        sum += a[i];\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "old": "debug:beginner:3",
   "options": [
    {
     "tr": "sum en başta 1 olmalıydı",
     "en": "sum should have started at 1"
    },
    {
     "tr": "Dizide yalnızca dört sayı var",
     "en": "The array only has four numbers"
    },
    {
     "tr": "Döngü ilk elemanı atlıyor",
     "en": "The loop skips the first element"
    },
    {
     "tr": "Döngü bir eleman fazla okuyor",
     "en": "The loop reads one element too many"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "5 elemanın numaraları 0'dan 4'e kadardır. i <= 5 olunca dizinin dışındaki a[5] de okunur. Doğrusu i < 5.",
    "en": "Five elements are numbered 0 to 4. With i <= 5 it also reads a[5], which is outside. It should be i < 5."
   }
  },
  {
   "id": "db-no-increment",
   "topic": "loops",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int i = 0;\n    while (i < 3) {\n        printf(\"%d\", i);\n    }\n    return 0;\n}",
   "old": "debug:beginner:8",
   "options": [
    {
     "tr": "while yerine if yazılması gerekiyordu",
     "en": "It should have been if instead of while"
    },
    {
     "tr": "i hiç artmadığı için döngü bitmiyor",
     "en": "i never grows so the loop never ends"
    },
    {
     "tr": "i en başta 3 olarak verilmeliydi",
     "en": "i should have been set to 3 at the start"
    },
    {
     "tr": "printf döngünün içinde kullanılamaz",
     "en": "printf cannot be used inside the loop"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Döngünün bitişe yaklaşması gerekir. Sonuna i++ eklenmezse sonsuza kadar 0 yazar.",
    "en": "A loop has to move towards its end. Without i++ it prints 0 forever."
   }
  },
  {
   "id": "db-stray-semi",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int temp = 10;\n    if (temp > 30); {\n        printf(\"HOT\");\n    }\n    printf(\"-\");\n    return 0;\n}",
   "old": "debug:intermediate:9",
   "options": [
    {
     "tr": "if için mutlaka else de gerekir",
     "en": "An if always needs an else as well"
    },
    {
     "tr": "temp > 30 yerine temp < 30 olmalı",
     "en": "It should be temp < 30, not temp > 30"
    },
    {
     "tr": "Süslü parantezler ters yazılmış",
     "en": "The braces are written backwards"
    },
    {
     "tr": "if satırının sonunda fazladan ; var",
     "en": "There is an extra ; after the if"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "O ; if'i orada bitirir. Aşağıdaki blok koşuldan kopar ve hava 10 derece olsa da HOT yazar.",
    "en": "That ; ends the if right there. The block below is cut off from the condition and prints HOT even at 10 degrees."
   }
  },
  {
   "id": "db-string-char",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char grade = \"A\";\n    printf(\"%c\", grade);\n    return 0;\n}",
   "old": "debug:beginner:7",
   "options": [
    {
     "tr": "grade adı C'de yasaktır",
     "en": "The name grade is reserved"
    },
    {
     "tr": "Tek harf için 'A' yazılmalı",
     "en": "A single letter needs 'A'"
    },
    {
     "tr": "char yerine int yazılmalı",
     "en": "int is needed, not char"
    },
    {
     "tr": "Büyük harf kullanılamaz",
     "en": "Capital letters are not allowed"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Çift tırnak bir kelimedir, tek tırnak bir harf. char yalnızca tek harf tutar.",
    "en": "Double quotes make a word, single quotes make one letter. A char holds only one letter."
   }
  },
  {
   "id": "db-format-float",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    double price = 3.5;\n    printf(\"%d\", price);\n    return 0;\n}",
   "old": "debug:beginner:9",
   "options": [
    {
     "tr": "price tamsayı ile bölünmeli",
     "en": "price should be divided by an int"
    },
    {
     "tr": "Ondalıklı sayı %f ile yazılır",
     "en": "A decimal number needs %f"
    },
    {
     "tr": "3.5 yerine 3,5 yazılmalı",
     "en": "It should be 3,5 and not 3.5"
    },
    {
     "tr": "printf ondalık sayı yazamaz",
     "en": "printf cannot print decimals"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "%d tamsayı bekler. Yanlış belirteç verince ekrana anlamsız bir sayı çıkar.",
    "en": "%d expects an integer. With the wrong specifier a meaningless number appears."
   }
  },
  {
   "id": "db-sum-reset",
   "topic": "loops",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int sum;\n    for (int i = 1; i <= 3; i++) {\n        sum = 0;\n        sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "options": [
    {
     "tr": "i 0'dan başlaması gerekiyor",
     "en": "i has to start from 0"
    },
    {
     "tr": "sum her turda sıfırlanıyor",
     "en": "sum is reset in every round"
    },
    {
     "tr": "Döngü bir tur eksik dönüyor",
     "en": "The loop runs one round short"
    },
    {
     "tr": "sum += i yerine sum = i olmalı",
     "en": "It should be sum = i, not sum += i"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "sum = 0 döngünün içinde kalınca önceki toplam her turda silinir ve geriye yalnızca 3 kalır. Sıfırlama döngüden önce yapılmalı.",
    "en": "With sum = 0 inside the loop, the previous total is erased each round and only 3 remains. Reset it before the loop."
   }
  },
  {
   "id": "db-int-average",
   "topic": "operators",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 3, b = 4;\n    double avg = (a + b) / 2;\n    printf(\"%.1f\", avg);\n    return 0;\n}",
   "options": [
    {
     "tr": "avg değişkeni int olmalı",
     "en": "The avg variable should be int"
    },
    {
     "tr": "Bölme tamsayılarla yapılıyor",
     "en": "The division uses integers"
    },
    {
     "tr": "Önce bölüp sonra toplanmalı",
     "en": "It should divide first, then add"
    },
    {
     "tr": "%.1f yerine %d kullanılmalı",
     "en": "It should use %d, not %.1f"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "7 / 2 iki tamsayıdır ve 3 verir, .5 daha avg'ye varmadan kaybolur. 2.0 ile bölmek yeter.",
    "en": "7 / 2 uses two ints and gives 3, so the .5 is lost before it reaches avg. Dividing by 2.0 is enough."
   }
  },
  {
   "id": "db-braces",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int paid = 0;\n    if (paid)\n        printf(\"OK \");\n        printf(\"OPEN\");\n    printf(\".\");\n    return 0;\n}",
   "options": [
    {
     "tr": "{ } yok, OPEN koşula bağlı değil",
     "en": "No { }, so OPEN ignores the if"
    },
    {
     "tr": "paid en başta 1 olmak zorunda",
     "en": "paid must be 1 at the start"
    },
    {
     "tr": "OK ile OPEN yer değiştirmeli",
     "en": "OK and OPEN should swap places"
    },
    {
     "tr": "if (paid) yerine if (!paid) olmalı",
     "en": "It should be if (!paid), not if (paid)"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Parantezsiz if yalnızca bir satırı kapsar. Girinti insana bir şey söyler, C'ye hiçbir şey söylemez. Apple'ın 2014'teki ünlü \"goto fail\" açığı da buna benzer bir hataydı.",
    "en": "An if without braces covers a single line. Indentation speaks to people and says nothing to C. Apple's famous \"goto fail\" bug in 2014 was a similar mistake."
   }
  },
  {
   "id": "db-and-or",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int age = 40;\n    if (age < 13 && age > 65) {\n        printf(\"FREE\");\n    }\n    age = 70;\n    if (age < 13 && age > 65) {\n        printf(\"FREE\");\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "13 ile 65 yer değiştirmeli",
     "en": "13 and 65 should swap places"
    },
    {
     "tr": "else olmadan if çalışmaz",
     "en": "if does not work without else"
    },
    {
     "tr": "age iki kez değiştirilemez",
     "en": "age cannot be changed twice"
    },
    {
     "tr": "&& yerine || kullanılmalı",
     "en": "It needs || instead of &&"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Kimse aynı anda hem 13'ten küçük hem 65'ten büyük olamaz. Çocuklara veya yaşlılara ücretsiz demek için || gerekir.",
    "en": "Nobody is both under 13 and over 65. Free for children or seniors needs ||."
   }
  },
  {
   "id": "db-loop-direction",
   "topic": "loops",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 3; i > 0; i++) {\n        printf(\"%d\", i);\n        if (i > 20) break;\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "Sayaç azalacakken artıyor",
     "en": "The counter grows instead of shrinking"
    },
    {
     "tr": "i en başta 0 olarak verilmeli",
     "en": "i should be set to 0 at the start"
    },
    {
     "tr": "break yalnızca while içinde olur",
     "en": "break is only allowed inside while"
    },
    {
     "tr": "i > 0 yerine i < 0 yazılmalı",
     "en": "It should be i < 0 and not i > 0"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "3'ten geriye sayılmak isteniyor ama i++ sayıyı büyütüyor. i > 0 hep doğru kalır, i-- olmalı.",
    "en": "It wants to count down from 3 but i++ makes it bigger. i > 0 stays true, so it should be i--."
   }
  },
  {
   "id": "db-divide-zero",
   "topic": "operators",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int total = 10;\n    int people = 0;\n    printf(\"%d\", total / people);\n    return 0;\n}",
   "old": "debug:beginner:6",
   "options": [
    {
     "tr": "total daha küçük olmalı",
     "en": "total should be smaller"
    },
    {
     "tr": "Sayı sıfıra bölünüyor",
     "en": "A number is divided by zero"
    },
    {
     "tr": "Sonuç int'e sığmıyor",
     "en": "The result does not fit an int"
    },
    {
     "tr": "/ yerine % kullanılmalı",
     "en": "It should use %, not /"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Sıfıra bölme programı çökertir. Bölmeden önce people > 0 mı diye bakmak gerekir.",
    "en": "Dividing by zero crashes the program. Check that people > 0 before dividing."
   }
  },
  {
   "id": "db-switch-break",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int day = 1;\n    switch (day) {\n        case 1: printf(\"Mon \");\n        case 2: printf(\"Tue \");\n        case 3: printf(\"Wed \");\n    }\n    return 0;\n}",
   "old": "debug:intermediate:0",
   "options": [
    {
     "tr": "case 1 en sona yazılmalı",
     "en": "case 1 should be written last"
    },
    {
     "tr": "switch sayılarla çalışmaz",
     "en": "switch does not work with numbers"
    },
    {
     "tr": "day 0'dan başlamak zorunda",
     "en": "day has to start from 0"
    },
    {
     "tr": "case sonlarında break eksik",
     "en": "break is missing after the cases"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "break olmayınca switch alttaki satırlara akar ve bütün günleri yazar.",
    "en": "Without break, switch falls into the lines below and prints every day."
   }
  }
 ],
 "intermediate": [
  {
   "id": "di-max-zero",
   "topic": "logic",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int temps[] = {-8, -3, -5};\n    int max = 0;\n    for (int i = 0; i < 3; i++) {\n        if (temps[i] > max) max = temps[i];\n    }\n    printf(\"%d\", max);\n    return 0;\n}",
   "options": [
    {
     "tr": "Dizi eksi sayı tutamaz",
     "en": "The array cannot hold negatives"
    },
    {
     "tr": "Döngü 1'den başlamak zorunda",
     "en": "The loop has to start from 1"
    },
    {
     "tr": "max'ın başlangıç değeri 0 olmamalı",
     "en": "max should not start at 0"
    },
    {
     "tr": "> işareti yerine < yazılmalı",
     "en": "It should use < instead of >"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Bütün sıcaklıklar eksi olunca hiçbiri 0'ı geçemez ve olmayan bir değer, 0, yazılır. max ilk elemanla başlamalı.",
    "en": "When every temperature is negative none beats 0, so it prints a value that is not even there. max should start with the first element."
   }
  },
  {
   "id": "di-no-return",
   "topic": "functions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint twice(int n) {\n    return n * 2;\n}\n\nint main() {\n    int x = 5;\n    twice(x);\n    printf(\"%d\", x);\n    return 0;\n}",
   "options": [
    {
     "tr": "Dönen değer bir yere konmuyor",
     "en": "The returned value is not stored"
    },
    {
     "tr": "n yerine x yazılmalı",
     "en": "It should say x instead of n"
    },
    {
     "tr": "return parantez içinde olmalı",
     "en": "return needs parentheses"
    },
    {
     "tr": "twice fonksiyonu void olmalı",
     "en": "The twice function should be void"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Fonksiyon 10'u hesaplar ama kimse almaz. x = twice(x) yazılmalı.",
    "en": "The function computes 10 and nobody picks it up. It should be x = twice(x)."
   }
  },
  {
   "id": "di-string-compare",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char input[] = \"admin\";\n    char name[] = \"admin\";\n    if (input == name) {\n        printf(\"WELCOME\");\n    } else {\n        printf(\"NO\");\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "== yerine = kullanılmalı",
     "en": "It should use = instead of =="
    },
    {
     "tr": "== adresleri karşılaştırıyor",
     "en": "== compares the addresses"
    },
    {
     "tr": "WELCOME tek tırnakla yazılmalı",
     "en": "WELCOME needs single quotes"
    },
    {
     "tr": "Diziler çok kısa tanımlanmış",
     "en": "The arrays are too short"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "İki dizi aynı harfleri tutsa da bellekte ayrı yerdedir. İçeriği karşılaştırmak için strcmp(input, name) == 0 kullanılır.",
    "en": "The arrays hold the same letters but live in different places. Use strcmp(input, name) == 0 to compare the contents."
   }
  },
  {
   "id": "di-null-room",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[5] = \"Arena\";\n    printf(\"%s\", s);\n    return 0;\n}",
   "old": "debug:intermediate:2",
   "options": [
    {
     "tr": "Arena kelimesi çift tırnaklı olmamalı",
     "en": "Arena should not be in double quotes"
    },
    {
     "tr": "Dizi boyutu en fazla 4 olabilir",
     "en": "The array size can be 4 at most"
    },
    {
     "tr": "Bitiş işareti '\\0' için yer yok",
     "en": "There is no room for the '\\0'"
    },
    {
     "tr": "%s yerine %c ile yazılması gerekir",
     "en": "It should be printed with %c, not %s"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "5 harf ve 1 bitiş işareti, toplam 6 yer gerekir. char s[] yazarsan derleyici doğru boyutu kendisi bulur.",
    "en": "Five letters plus one end marker need 6 places. Write char s[] and the compiler finds the right size itself."
   }
  },
  {
   "id": "di-missing-null",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = {'H', 'i'};\n    printf(\"%s\", s);\n    return 0;\n}",
   "old": "debug:intermediate:7",
   "options": [
    {
     "tr": "printf dizileri hiçbir zaman yazamaz",
     "en": "printf can never print arrays"
    },
    {
     "tr": "Sonda '\\0' olmadığı için durmuyor",
     "en": "It has no '\\0' to stop at"
    },
    {
     "tr": "Harfler çift tırnakla yazılmalıydı",
     "en": "The letters needed double quotes"
    },
    {
     "tr": "Dizinin boyutu elle verilmeliydi",
     "en": "The size had to be given by hand"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "%s, '\\0' görene kadar okur. Listeye '\\0' eklenmeli ya da \"Hi\" yazılmalı.",
    "en": "%s keeps reading until it sees '\\0'. Add '\\0' to the list or simply write \"Hi\"."
   }
  },
  {
   "id": "di-macro",
   "topic": "operators",
   "kind": "bug",
   "code": "#include <stdio.h>\n#define DOUBLE(x) x + x\n\nint main() {\n    printf(\"%d\", 3 * DOUBLE(2));\n    return 0;\n}",
   "old": "debug:intermediate:3",
   "options": [
    {
     "tr": "Makrolar sayı döndüremez",
     "en": "Macros cannot return numbers"
    },
    {
     "tr": "DOUBLE küçük harf olmalı",
     "en": "DOUBLE should be lower case"
    },
    {
     "tr": "Makro paranteze alınmamış",
     "en": "The macro has no parentheses"
    },
    {
     "tr": "#define ; ile bitmeliydi",
     "en": "#define had to end with ;"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Makro metni olduğu gibi yapıştırır: 3 * 2 + 2 = 8. ((x) + (x)) yazılırsa 12 çıkar.",
    "en": "A macro pastes text as it is: 3 * 2 + 2 = 8. With ((x) + (x)) it gives 12."
   }
  },
  {
   "id": "di-array-size",
   "topic": "functions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nvoid print_len(int a[]) {\n    int len = sizeof(a) / sizeof(a[0]);\n    printf(\"%d\", len);\n}\n\nint main() {\n    int data[10] = {0};\n    print_len(data);\n    return 0;\n}",
   "old": "debug:intermediate:4",
   "options": [
    {
     "tr": "Fonksiyon dizinin boyutunu bilemez",
     "en": "The function cannot know the size"
    },
    {
     "tr": "sizeof yalnızca main içinde çalışır",
     "en": "sizeof only works inside main"
    },
    {
     "tr": "Dizi boyutu 10 yerine 11 olmalıydı",
     "en": "The size had to be 11, not 10"
    },
    {
     "tr": "len değişkeni double olmalıydı",
     "en": "The len variable had to be double"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Fonksiyona dizinin kendisi değil, ilk elemanının adresi gider. Uzunluğu ayrı bir parametre olarak vermek gerekir.",
    "en": "The function gets the address of the first element and not the array itself. Pass the length as a separate parameter."
   }
  },
  {
   "id": "di-dangling",
   "topic": "scope",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint *make() {\n    int value = 42;\n    return &value;\n}\n\nint main() {\n    int *p = make();\n    printf(\"%d\", *p);\n    return 0;\n}",
   "old": "debug:intermediate:1",
   "options": [
    {
     "tr": "42 sayısı int'e sığmıyor",
     "en": "The number 42 does not fit an int"
    },
    {
     "tr": "p en başta NULL yapılmalıydı",
     "en": "p had to be set to NULL first"
    },
    {
     "tr": "make içinde printf kullanılmamış",
     "en": "make does not contain a printf"
    },
    {
     "tr": "Fonksiyon bitince value yok oluyor",
     "en": "value dies when the function ends"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Yerel değişkenin adresi, boşaltılmış bir otel odasının anahtarı gibidir. value static yapılırsa ya da malloc kullanılırsa yaşamaya devam eder.",
    "en": "The address of a local variable is like the key to a hotel room you checked out of. Make value static or use malloc to keep it alive."
   }
  },
  {
   "id": "di-else-order",
   "topic": "conditions",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int score = 95;\n    if (score >= 50) printf(\"PASS\");\n    else if (score >= 90) printf(\"TOP\");\n    else printf(\"FAIL\");\n    return 0;\n}",
   "options": [
    {
     "tr": "score 100'den büyük olmalıydı",
     "en": "score had to be above 100"
    },
    {
     "tr": "TOP koşuluna hiç sıra gelmiyor",
     "en": "The TOP check is never reached"
    },
    {
     "tr": "else if yerine switch gerekir",
     "en": "It needs switch, not else if"
    },
    {
     "tr": ">= yerine > yazılmalıydı",
     "en": "It had to be > instead of >="
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "95 ilk koşulu da sağladığı için zincir orada biter. En dar koşul en üste yazılır.",
    "en": "95 also passes the first check and the chain ends there. Put the strictest condition first."
   }
  },
  {
   "id": "di-shared-index",
   "topic": "loops",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int count = 0;\n    int i;\n    for (i = 0; i < 3; i++) {\n        for (i = 0; i < 3; i++) {\n            count++;\n        }\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
   "options": [
    {
     "tr": "i en fazla 2 olabilir",
     "en": "i can be 2 at most"
    },
    {
     "tr": "İki döngü aynı i'yi kullanıyor",
     "en": "Both loops use the same i"
    },
    {
     "tr": "count en başta 1 olmalıydı",
     "en": "count had to start at 1"
    },
    {
     "tr": "İç döngü while olmalıydı",
     "en": "The inner loop had to be while"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "İç döngü i'yi 3 yapıp bırakır, dış döngü de bittiğini sanır. 9 yerine 3 sayılır. İçerisi için ayrı bir j gerekir.",
    "en": "The inner loop leaves i at 3 and the outer one thinks it is done. It counts 3 instead of 9. The inner loop needs its own j."
   }
  },
  {
   "id": "di-swap",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 1, b = 2;\n    a = b;\n    b = a;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "options": [
    {
     "tr": "b = a satırı önce gelmeliydi",
     "en": "The b = a line had to be first"
    },
    {
     "tr": "İki sayı eşit olmak zorunda",
     "en": "The two numbers must be equal"
    },
    {
     "tr": "a'nın eski değeri kayboluyor",
     "en": "The old value of a is lost"
    },
    {
     "tr": "a ile b aynı satırda tanımlı",
     "en": "a and b share one line"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "İlk satırdan sonra ikisi de 2'dir. Sırayı değiştirmek de çözmez, bu kez b kaybolur. Eski değeri saklayan üçüncü bir değişken gerekir.",
    "en": "After the first line both are 2. Changing the order does not help either, since then b is lost. You need a third variable."
   }
  },
  {
   "id": "di-count-start",
   "topic": "arrays",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {7, 2, 9};\n    int sum = 0;\n    for (int i = 1; i < 3; i++) {\n        sum += a[i];\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "options": [
    {
     "tr": "a[i] yerine i toplanmalı",
     "en": "It should add i, not a[i]"
    },
    {
     "tr": "sum 1'den başlamalıydı",
     "en": "sum had to start from 1"
    },
    {
     "tr": "İlk eleman toplanmıyor",
     "en": "The first element is skipped"
    },
    {
     "tr": "Son eleman toplanmıyor",
     "en": "The last element is skipped"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Dizinin ilk elemanı a[0]'dır. i = 1'den başlayınca 7 dışarıda kalır.",
    "en": "The first element is a[0]. Starting at i = 1 leaves 7 out."
   }
  },
  {
   "id": "di-digit-char",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char c = '5';\n    int n = c;\n    printf(\"%d\", n * 2);\n    return 0;\n}",
   "options": [
    {
     "tr": "n değişkeni char tipinde olmalıydı",
     "en": "The variable n should have been a char"
    },
    {
     "tr": "'5' yerine \"5\" yazılması gerekiyordu",
     "en": "It should have been \"5\" instead of '5'"
    },
    {
     "tr": "Karakter kodu sayı sanılıyor",
     "en": "The character code is taken as the number"
    },
    {
     "tr": "Çarpma yerine toplama yapılmalıydı",
     "en": "It should have added and not multiplied"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "'5' karakterinin kodu 53'tür ve ekrana 106 çıkar. Sayıya çevirmek için c - '0' yazılır.",
    "en": "The code of the character '5' is 53, so it prints 106. Write c - '0' to turn it into a number."
   }
  },
  {
   "id": "di-early-exit",
   "topic": "logic",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {2, 4, 5, 8};\n    int all_even = 1;\n    for (int i = 0; i < 4; i++) {\n        if (a[i] % 2 == 0) all_even = 1;\n        else all_even = 0;\n    }\n    printf(\"%d\", all_even);\n    return 0;\n}",
   "options": [
    {
     "tr": "Son eleman öncekileri siliyor",
     "en": "The last element erases the earlier ones"
    },
    {
     "tr": "Dizide hiç tek sayı bulunmuyor",
     "en": "There is no odd number in the array"
    },
    {
     "tr": "all_even en başta 0 olmalıydı",
     "en": "all_even should have started at 0"
    },
    {
     "tr": "% yerine / kullanılması gerekiyor",
     "en": "It should use / instead of %"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "5 görülünce 0 olur, ama ardından gelen 8 onu tekrar 1 yapar. Bir kez bozulan sonuç geri alınmamalı, bu yüzden ilk satır fazladır.",
    "en": "It turns 0 at 5 and then 8 sets it back to 1. Once broken, the answer must stay broken, so the first line has to go."
   }
  },
  {
   "id": "di-unsigned-loop",
   "topic": "loops",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int printed = 0;\n    for (unsigned int i = 2; i >= 0; i--) {\n        printf(\"%u\", i);\n        if (++printed == 5) break;\n    }\n    return 0;\n}",
   "old": "debug:advanced:2",
   "options": [
    {
     "tr": "i-- yalnızca while içinde kullanılabilir",
     "en": "i-- can only be used inside a while loop"
    },
    {
     "tr": "i en başta 0 olarak verilmek zorundaydı",
     "en": "i had to be given as 0 at the start"
    },
    {
     "tr": "unsigned eksiye düşemez, döngü bitmez",
     "en": "unsigned never goes below 0, so no end"
    },
    {
     "tr": "%u eksi sayıları yazmak için kullanılır",
     "en": "%u is used for printing negative numbers"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "0'dan sonra -1 yerine dört milyarlık bir sayıya döner ve i >= 0 hep doğru kalır. int kullanmak yeter.",
    "en": "After 0 it wraps to about four billion instead of -1, so i >= 0 stays true. Using int is enough."
   }
  }
 ],
 "advanced": [
  {
   "id": "da-double-free",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *p = malloc(sizeof(int));\n    if (!p) return 1;\n    *p = 7;\n    printf(\"%d\", *p);\n    free(p);\n    free(p);\n    return 0;\n}",
   "old": "debug:advanced:0",
   "options": [
    {
     "tr": "malloc sonucu hiç kontrol edilmiyor",
     "en": "The malloc result is never checked"
    },
    {
     "tr": "free'den önce p NULL yapılmalıydı",
     "en": "p had to be NULL before free"
    },
    {
     "tr": "Aynı bellek iki kez geri veriliyor",
     "en": "The same memory is freed twice"
    },
    {
     "tr": "sizeof(int) yerine 1 yazılmalıydı",
     "en": "It had to be 1 and not sizeof(int)"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Bir kez geri verilen kutu artık senin değil. Güvenlikte bu hatanın numarası CWE-415'tir ve saldırganlar bunu kullanabilir.",
    "en": "Once returned, the box is no longer yours. In security this bug is CWE-415 and attackers can exploit it."
   }
  },
  {
   "id": "da-use-after-free",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *score = malloc(sizeof(int));\n    if (!score) return 1;\n    *score = 90;\n    free(score);\n    printf(\"%d\", *score);\n    return 0;\n}",
   "old": "debug:advanced:1",
   "options": [
    {
     "tr": "free en başta çağrılmalıydı",
     "en": "free had to be called first"
    },
    {
     "tr": "Geri verilen bellek okunuyor",
     "en": "Freed memory is being read"
    },
    {
     "tr": "score için & işareti eksik",
     "en": "The & sign is missing on score"
    },
    {
     "tr": "malloc main içinde kullanılamaz",
     "en": "malloc cannot be used in main"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Önce kullan, sonra geri ver. free'den sonra okumak CWE-416 olarak bilinir ve tarayıcılarda görülen en tehlikeli açıklardandır.",
    "en": "Use it first, then give it back. Reading after free is known as CWE-416 and is among the most dangerous bugs found in browsers."
   }
  },
  {
   "id": "da-overflow",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[5];\n    strcpy(name, \"Vercingetorix\");\n    printf(\"%s\", name);\n    return 0;\n}",
   "old": "debug:advanced:6",
   "options": [
    {
     "tr": "Kutu NULL yapılmalıydı",
     "en": "The box had to be NULL"
    },
    {
     "tr": "strcpy dizi kopyalamaz",
     "en": "strcpy cannot copy arrays"
    },
    {
     "tr": "name küçük harf olmalı",
     "en": "name needs lower case"
    },
    {
     "tr": "Yazı kutuya sığmıyor",
     "en": "The text does not fit"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "strcpy yer var mı diye bakmaz, yandaki belleğin üstüne yazar. Bu hataya tampon taşması (CWE-120) denir. Kutu en az 14 bayt olmalı.",
    "en": "strcpy never checks for room and writes over the memory next door. This is a buffer overflow (CWE-120). The box needs at least 14 bytes."
   }
  },
  {
   "id": "da-wild-pointer",
   "topic": "pointers",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int *p = NULL;\n    *p = 5;\n    printf(\"%d\", *p);\n    return 0;\n}",
   "old": "debug:intermediate:6",
   "options": [
    {
     "tr": "p hiçbir yeri göstermiyor",
     "en": "p points at nothing"
    },
    {
     "tr": "*p yerine &p yazılmalı",
     "en": "It should be &p, not *p"
    },
    {
     "tr": "p'nin tipi int olmalı",
     "en": "p should be a plain int"
    },
    {
     "tr": "5 sayısı fazla büyük",
     "en": "The number 5 is too big"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Adres defteri boşken mektup gönderilmez. Önce p'ye gerçek bir değişkenin adresi verilmeli.",
    "en": "You cannot post a letter with an empty address. Give p the address of a real variable first."
   }
  },
  {
   "id": "da-dot-arrow",
   "topic": "structs",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nstruct User { int id; };\n\nint main() {\n    struct User u = {42};\n    struct User *p = &u;\n    printf(\"%d\", p.id);\n    return 0;\n}",
   "old": "debug:advanced:9",
   "options": [
    {
     "tr": "p.id yerine p->id yazılmalı",
     "en": "It should be p->id, not p.id"
    },
    {
     "tr": "& yerine * kullanılmalıydı",
     "en": "It had to use *, not &"
    },
    {
     "tr": "struct içinde int bulunamaz",
     "en": "A struct cannot hold an int"
    },
    {
     "tr": "u için malloc gerekiyordu",
     "en": "u needed a malloc call"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Paketin kendisi elindeyse nokta, adresi elindeyse ok kullanılır.",
    "en": "Use a dot when you hold the package itself and an arrow when you hold its address."
   }
  },
  {
   "id": "da-ptr-swap-noop",
   "topic": "pointers",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int *t = x;\n    x = y;\n    y = t;\n}\n\nint main() {\n    int a = 1, b = 2;\n    swap(&a, &b);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "options": [
    {
     "tr": "t değişkeni malloc ile ayrılmalıydı",
     "en": "The t variable needed a malloc call"
    },
    {
     "tr": "Fonksiyonun int döndürmesi gerekiyor",
     "en": "The function has to return an int"
    },
    {
     "tr": "swap'e adres yerine a ve b verilmeli",
     "en": "swap should get a and b, no addresses"
    },
    {
     "tr": "Değerler değil adresler takas ediliyor",
     "en": "It swaps the addresses, not the values"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "x ve y, adreslerin kopyalarıdır. Onları değiştirmek dışarıda hiçbir şeyi değiştirmez. Kutuların içine *x ve *y ile ulaşılır.",
    "en": "x and y are copies of the addresses. Changing them changes nothing outside. The boxes are reached with *x and *y."
   }
  },
  {
   "id": "da-moved-free",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main() {\n    char *s = malloc(4);\n    if (!s) return 1;\n    strcpy(s, \"abc\");\n    while (*s) {\n        printf(\"%c\", *s);\n        s++;\n    }\n    free(s);\n    return 0;\n}",
   "old": "debug:advanced:8",
   "options": [
    {
     "tr": "free'ye baştaki adres gitmiyor",
     "en": "free does not get the first address"
    },
    {
     "tr": "while yerine for kullanılmalı",
     "en": "It should use for and not while"
    },
    {
     "tr": "strcpy'den önce free gerekir",
     "en": "free is needed before strcpy"
    },
    {
     "tr": "4 bayt \"abc\" için yetmiyor",
     "en": "4 bytes are too few for \"abc\""
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "s döngüde ilerlediği için ilk adres kayboldu. Yürümek için ayrı bir işaretçi kullan, asıl adresi sakla.",
    "en": "s moved along in the loop and the first address is lost. Walk with a separate pointer and keep the original."
   }
  },
  {
   "id": "da-list-free",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main() {\n    struct Node *head = NULL;\n    for (int i = 0; i < 2; i++) {\n        struct Node *n = malloc(sizeof *n);\n        if (!n) return 1;\n        n->v = i;\n        n->next = head;\n        head = n;\n    }\n    while (head) {\n        free(head);\n        head = head->next;\n    }\n    printf(\"OK\");\n    return 0;\n}",
   "options": [
    {
     "tr": "free yalnızca bir kez çağrılabilir",
     "en": "free can only be called a single time"
    },
    {
     "tr": "Liste ters sırada kurulduğu için bozuk",
     "en": "The list is broken since it is reversed"
    },
    {
     "tr": "Son düğümün next değeri NULL değil",
     "en": "The next of the last node is not NULL"
    },
    {
     "tr": "next, düğüm silindikten sonra okunuyor",
     "en": "next is read after the node is freed"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Geri verilen kutunun içine bakılıyor. Sonraki adres önce bir değişkene alınmalı, sonra free çağrılmalı.",
    "en": "It looks inside a box it has already returned. Save the next address first and then call free."
   }
  },
  {
   "id": "da-list-lost",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main() {\n    struct Node a = {1, NULL}, fresh = {0, NULL};\n    struct Node *head = &a;\n    head = &fresh;\n    fresh.next = head;\n    int n = 0;\n    for (struct Node *p = head; p && n < 5; p = p->next) {\n        printf(\"%d\", p->v);\n        n++;\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "for döngüsü bir adım eksik",
     "en": "The for loop is one step short"
    },
    {
     "tr": "Yeni düğüm kendisini gösteriyor",
     "en": "The new node points at itself"
    },
    {
     "tr": "fresh için v değeri verilmemiş",
     "en": "fresh was given no v value"
    },
    {
     "tr": "head en başta NULL olmalıydı",
     "en": "head had to be NULL at first"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "head önce değiştirildiği için fresh.next = head, fresh'i kendine bağlar ve eski liste kaybolur. İki satırın yeri değişmeli.",
    "en": "head was changed first, so fresh.next = head ties fresh to itself and the old list is lost. The two lines must switch places."
   }
  },
  {
   "id": "da-rec-base",
   "topic": "recursion",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint sum(int n) {\n    if (n == 0) return 0;\n    return n + sum(n - 2);\n}\n\nint main() {\n    printf(\"%d\", sum(5));\n    return 0;\n}",
   "options": [
    {
     "tr": "5'ten ikişer inince 0'a denk gelmiyor",
     "en": "Stepping by 2 from 5 never lands on 0"
    },
    {
     "tr": "n parametresi işaretçi olmalıydı",
     "en": "The n parameter had to be a pointer"
    },
    {
     "tr": "sum adı C'de kullanılamaz",
     "en": "The name sum cannot be used in C"
    },
    {
     "tr": "return 0 yerine return 1 yazılmalıydı",
     "en": "It had to be return 1, not return 0"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "5, 3, 1, -1 diye 0'ın üstünden atlar ve hiç durmaz. n <= 0 yazmak her başlangıç için güvenlidir.",
    "en": "It goes 5, 3, 1, -1, jumps over 0 and never stops. n <= 0 is safe for any starting point."
   }
  },
  {
   "id": "da-binary-stuck",
   "topic": "algorithms",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 3, 5, 7};\n    int lo = 0, hi = 3, turns = 0;\n    while (lo <= hi && turns < 50) {\n        turns++;\n        int mid = (lo + hi) / 2;\n        if (a[mid] == 7) break;\n        if (a[mid] < 7) lo = mid;\n        else hi = mid;\n    }\n    printf(\"%d\", turns);\n    return 0;\n}",
   "options": [
    {
     "tr": "mid hesabında 2 yerine 3 olmalı",
     "en": "mid should divide by 3, not by 2"
    },
    {
     "tr": "Dizi büyükten küçüğe sıralanmalı",
     "en": "The array has to be in descending order"
    },
    {
     "tr": "lo = mid aynı yerde takılı kalıyor",
     "en": "lo = mid gets stuck in one place"
    },
    {
     "tr": "break yerine continue gerekiyor",
     "en": "It needs continue instead of break"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "lo 2, hi 3 iken mid hep 2 çıkar ve arama ilerlemez. Ortaya zaten bakıldı, lo = mid + 1 ile onu da ele.",
    "en": "With lo at 2 and hi at 3, mid is always 2 and the search never moves. The middle was already checked, so drop it with lo = mid + 1."
   }
  },
  {
   "id": "da-macro-twice",
   "topic": "operators",
   "kind": "bug",
   "code": "#include <stdio.h>\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\n\nint main() {\n    int i = 5;\n    int m = MAX(i++, 2);\n    printf(\"%d %d\", m, i);\n    return 0;\n}",
   "old": "debug:advanced:4",
   "options": [
    {
     "tr": "MAX küçük harf olmalı",
     "en": "MAX should be lower case"
    },
    {
     "tr": "i++ iki kez çalışıyor",
     "en": "i++ runs two times"
    },
    {
     "tr": "2 ile 5 yer değiştirmeli",
     "en": "2 and 5 should swap"
    },
    {
     "tr": "Parantezler gereksiz",
     "en": "The parentheses are useless"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Makro i++ yazısını iki yere yapıştırır ve i 7 olur. Makroya yan etkisi olan ifade verme ya da gerçek bir fonksiyon yaz.",
    "en": "The macro pastes i++ in two places and i becomes 7. Do not pass expressions with side effects to a macro, or write a real function."
   }
  },
  {
   "id": "da-literal-write",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char *s = \"arena\";\n    s[0] = 'A';\n    printf(\"%s\", s);\n    return 0;\n}",
   "old": "debug:advanced:3",
   "options": [
    {
     "tr": "s[0] yerine s[1] değiştirilmeliydi",
     "en": "It had to change s[1] and not s[0]"
    },
    {
     "tr": "char * yerine int * kullanılmalıydı",
     "en": "It had to use int * and not char *"
    },
    {
     "tr": "Sabit yazı değiştirilmeye çalışılıyor",
     "en": "It tries to change a constant text"
    },
    {
     "tr": "'A' yerine \"A\" yazılması gerekiyordu",
     "en": "It had to be \"A\" instead of 'A'"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Tırnak içindeki yazı salt okunur bir yerde durur. char s[] = \"arena\"; yazınca sana ait, değiştirebileceğin bir kopya oluşur.",
    "en": "Quoted text lives in a read-only place. With char s[] = \"arena\"; you get your own copy that you can change."
   }
  },
  {
   "id": "da-malloc-bytes",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *a = malloc(4);\n    if (!a) return 1;\n    for (int i = 0; i < 4; i++) a[i] = i;\n    printf(\"%d\", a[3]);\n    free(a);\n    return 0;\n}",
   "options": [
    {
     "tr": "a[3] yerine a[4] yazılmalıydı",
     "en": "It had to print a[4], not a[3]"
    },
    {
     "tr": "i 1'den başlamak zorundaydı",
     "en": "i was required to start from 1"
    },
    {
     "tr": "4 int yerine 4 bayt ayrılmış",
     "en": "It reserved 4 bytes, not 4 ints"
    },
    {
     "tr": "free döngünün içinde olmalıydı",
     "en": "free had to be inside the loop"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "malloc bayt sayar. 4 tamsayı için 4 * sizeof(int) istemek gerekir, yoksa kalanlar başkasının yerine yazılır.",
    "en": "malloc counts bytes. Ask for 4 * sizeof(int) to hold 4 ints, otherwise the rest lands on someone else's space."
   }
  },
  {
   "id": "da-int-overflow",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int seconds = 60 * 60 * 24 * 365;\n    int ms = seconds * 1000;\n    printf(\"%d\", ms > 0);\n    return 0;\n}",
   "options": [
    {
     "tr": "Sonuç int'e sığmayıp taşıyor",
     "en": "The result overflows an int"
    },
    {
     "tr": "Önce toplama yapılması gerekir",
     "en": "It should add before it multiplies"
    },
    {
     "tr": "1000 yerine 100 ile çarpılmalı",
     "en": "It should multiply by 100"
    },
    {
     "tr": "Bir yıl 366 gün olmalıydı",
     "en": "A year had to be 366 days"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "31.536.000 saniye, milisaniyeye çevrilince 31 milyarı aşar. int yaklaşık 2,1 milyara kadar tutar. long long kullan.",
    "en": "31,536,000 seconds become more than 31 billion milliseconds. An int holds about 2.1 billion. Use long long."
   }
  }
 ],
 "expert": [
  {
   "id": "de-toctou-index",
   "topic": "logic",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int items[3] = {10, 20, 30};\n    int i = 3;\n    if (items[i] > 0 && i < 3) {\n        printf(\"USE\");\n    }\n    printf(\"-\");\n    return 0;\n}",
   "options": [
    {
     "tr": "Sınır kontrolü okumadan sonra yapılıyor",
     "en": "The bounds check comes after the read"
    },
    {
     "tr": "i < 3 yerine i <= 3 yazılması gerekiyordu",
     "en": "It should have been i <= 3 and not i < 3"
    },
    {
     "tr": "&& yerine || kullanılması gerekiyordu",
     "en": "It should have used || instead of &&"
    },
    {
     "tr": "items dizisinin boyutu yanlış verilmiş",
     "en": "The items array was given a wrong size"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "&& soldan sağa çalışır, yani önce dizinin dışı okunur, sonra sınıra bakılır. i < 3 başa alınmalı.",
    "en": "&& works left to right, so it reads outside the array first and checks the limit later. Put i < 3 first."
   }
  },
  {
   "id": "de-negative-len",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char buf[8] = \"\";\n    int len = -1;\n    if (len < 8) {\n        memcpy(buf, \"abcdefgh\", len);\n        printf(\"COPIED\");\n    }\n    printf(\"SAFE\");\n    return 0;\n}",
   "options": [
    {
     "tr": "Eksi uzunluk kontrolden geçiyor",
     "en": "A negative length passes the check"
    },
    {
     "tr": "memcpy yalnızca int kopyalar",
     "en": "memcpy can only copy integers"
    },
    {
     "tr": "buf dizisi boş başlatılmamalıydı",
     "en": "buf should not have started empty"
    },
    {
     "tr": "len < 8 yerine len < 9 olmalı",
     "en": "It should be len < 9, not len < 8"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "-1, 8'den küçüktür. memcpy onu işaretsiz ve devasa bir sayı olarak görür. len >= 0 kontrolü de gerekir. Gerçek açıkların birçoğu tam olarak böyledir.",
    "en": "-1 is less than 8. memcpy sees it as a huge unsigned number. It also needs len >= 0. Many real security holes look exactly like this."
   }
  },
  {
   "id": "de-format-string",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char msg[] = \"100%d safe\";\n    printf(msg);\n    return 0;\n}",
   "options": [
    {
     "tr": "Yazının içinde sayı kullanılmasına izin yok",
     "en": "Numbers are not allowed inside the text"
    },
    {
     "tr": "msg dizisi yeterince büyük tanımlanmamış",
     "en": "The msg array was not made big enough"
    },
    {
     "tr": "Dışarıdan gelen yazı biçim olarak kullanılıyor",
     "en": "Outside text is used as the format"
    },
    {
     "tr": "printf yerine scanf çağrılması gerekiyordu",
     "en": "It should have called scanf and not printf"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Yazıdaki %d gerçek bir belirteç sanılır ve bellekten rastgele bir şey okunur. printf(\"%s\", msg) yazılmalı. Güvenlikteki adı format string açığı, CWE-134.",
    "en": "The %d in the text is taken as a real specifier and something random is read from memory. Write printf(\"%s\", msg). In security this is a format string bug, CWE-134."
   }
  },
  {
   "id": "de-overflow-sum",
   "topic": "algorithms",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int lo = 2000000000, hi = 2100000000;\n    int mid = (lo + hi) / 2;\n    printf(\"%d\", mid);\n    return 0;\n}",
   "options": [
    {
     "tr": "2 yerine 2.0 ile bölünmeliydi",
     "en": "It had to divide by 2.0, not 2"
    },
    {
     "tr": "lo ile hi ters sırada verilmiş",
     "en": "lo and hi are in the wrong order"
    },
    {
     "tr": "lo + hi int sınırını aşıyor",
     "en": "lo + hi goes past the int limit"
    },
    {
     "tr": "mid en başta 0 yapılmalıydı",
     "en": "mid had to be set to 0 first"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Toplam 4,1 milyar eder ve int'e sığmaz. lo + (hi - lo) / 2 aynı sonucu taşmadan verir. Bu hata Java'nın ikili aramasında yıllarca fark edilmeden durdu.",
    "en": "The sum is 4.1 billion and does not fit an int. lo + (hi - lo) / 2 gives the same result safely. This bug sat unnoticed in Java's binary search for years."
   }
  },
  {
   "id": "de-remove-while",
   "topic": "algorithms",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 2, 3};\n    int n = 4;\n    for (int i = 0; i < n; i++) {\n        if (a[i] == 2) {\n            for (int j = i; j < n - 1; j++) a[j] = a[j + 1];\n            n--;\n        }\n    }\n    for (int i = 0; i < n; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "options": [
    {
     "tr": "Silince yerine gelen eleman atlanıyor",
     "en": "The element that moves in is skipped"
    },
    {
     "tr": "Dizi önce sıralanmalıydı",
     "en": "The array had to be sorted first"
    },
    {
     "tr": "İç döngü bir eleman fazla kaydırıyor",
     "en": "The inner loop shifts one too many"
    },
    {
     "tr": "n-- döngünün dışında olmalıydı",
     "en": "n-- had to be outside of the loop"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "2 silinince sonraki 2 onun yerine kayar, ama i ilerlediği için ona hiç bakılmaz. Silme yapılınca i-- ile aynı yere bir daha bakılmalı.",
    "en": "When a 2 is removed the next 2 slides into its place, but i has moved on and never looks. After a removal, i-- checks the same spot again."
   }
  },
  {
   "id": "de-float-equal",
   "topic": "variables",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    double x = 0.0;\n    int turns = 0;\n    while (x != 1.0 && turns < 100) {\n        x += 0.1;\n        turns++;\n    }\n    printf(\"%d\", turns);\n    return 0;\n}",
   "options": [
    {
     "tr": "double yerine int kullanılmalıydı",
     "en": "It had to use int, not double"
    },
    {
     "tr": "0.1 tam saklanamaz, eşitlik tutmaz",
     "en": "0.1 is inexact so equality fails"
    },
    {
     "tr": "x en başta 1.0 olması gerekiyordu",
     "en": "x needed to be 1.0 at the start"
    },
    {
     "tr": "turns döngüden önce artmalıydı",
     "en": "turns had to grow before the loop"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "On tane 0.1 toplanınca 0.9999999999999999 çıkar. Ondalıklı sayılarda eşitlik yerine x < 0.95 gibi bir aralık ya da tamsayı sayaç kullanılır.",
    "en": "Ten times 0.1 adds up to 0.9999999999999999. With decimals use a range such as x < 0.95, or count with an integer."
   }
  },
  {
   "id": "de-static-buffer",
   "topic": "scope",
   "kind": "bug",
   "code": "#include <stdio.h>\n\n#include <stdio.h>\n\nchar *label(int n) {\n    static char text[8];\n    snprintf(text, sizeof text, \"id%d\", n);\n    return text;\n}\n\nint main() {\n    char *a = label(1);\n    char *b = label(2);\n    printf(\"%s %s\", a, b);\n    return 0;\n}",
   "options": [
    {
     "tr": "%s yerine %d yazılmalıydı",
     "en": "It had to use %d, not %s"
    },
    {
     "tr": "label fonksiyonu void olmalı",
     "en": "The label function should be void"
    },
    {
     "tr": "İki çağrı aynı kutuyu paylaşıyor",
     "en": "Both calls share the same box"
    },
    {
     "tr": "text dizisi 8 bayta sığmıyor",
     "en": "The text does not fit 8 bytes"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "static kutu tektir. İkinci çağrı birincinin yazısını ezer ve ekrana id2 id2 çıkar. Her çağıran kendi kutusunu vermeli.",
    "en": "There is only one static box. The second call overwrites the first and it prints id2 id2. Each caller should bring its own box."
   }
  },
  {
   "id": "de-state-reset",
   "topic": "logic",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"aab\";\n    int seen[26] = {0};\n    int dup = 0;\n    for (int i = 0; s[i]; i++) {\n        int k = s[i] - 'a';\n        seen[k] = 1;\n        if (seen[k]) dup++;\n    }\n    printf(\"%d\", dup);\n    return 0;\n}",
   "options": [
    {
     "tr": "seen dizisi 26 yerine 27 olmalıydı",
     "en": "The seen array needed 27, not 26"
    },
    {
     "tr": "'a' yerine 'A' çıkarılmalıydı",
     "en": "It had to subtract 'A' and not 'a'"
    },
    {
     "tr": "Önce işaretleyip sonra kontrol ediyor",
     "en": "It marks first and checks afterwards"
    },
    {
     "tr": "dup döngünün içinde sıfırlanmalıydı",
     "en": "dup had to be reset inside the loop"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Harf işaretlendikten hemen sonra \"görüldü mü\" diye sorulunca cevap hep evet olur. Önce sormalı, sonra işaretlemeli.",
    "en": "Asking \"was it seen?\" right after marking always gives yes. Ask first, then mark."
   }
  },
  {
   "id": "de-flag-equal",
   "topic": "bitwise",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nenum { READ = 4, WRITE = 2, RUN = 1 };\n\nint main() {\n    int perms = READ | WRITE;\n    if (perms & WRITE == WRITE) {\n        printf(\"CAN WRITE\");\n    } else {\n        printf(\"DENIED\");\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "| yerine & ile birleştirilmesi gerekirdi",
     "en": "They had to be joined with &, not |"
    },
    {
     "tr": "enum değerleri if içinde kullanılamaz",
     "en": "enum values cannot be used inside an if"
    },
    {
     "tr": "WRITE değeri 2 yerine 3 olmalıydı",
     "en": "WRITE had to be 3 instead of 2"
    },
    {
     "tr": "== işareti & işaretinden önce çalışıyor",
     "en": "== runs before & does"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Önce WRITE == WRITE hesaplanır ve 1 çıkar, sonra perms & 1 sıfır verir. Yetkisi olan kullanıcı reddedilir. (perms & WRITE) paranteze alınmalı.",
    "en": "WRITE == WRITE is computed first and gives 1, then perms & 1 is zero. A user with permission is rejected. Put (perms & WRITE) in parentheses."
   }
  },
  {
   "id": "de-memo-zero",
   "topic": "recursion",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint work = 0;\nint memo[5];\n\nint grid(int n) {\n    if (memo[n]) return memo[n];\n    work++;\n    memo[n] = n - 3;\n    return memo[n];\n}\n\nint main() {\n    grid(3);\n    grid(3);\n    printf(\"%d\", work);\n    return 0;\n}",
   "options": [
    {
     "tr": "memo dizisi yeterince büyük değil",
     "en": "The memo array is not large enough"
    },
    {
     "tr": "work her çağrıda sıfırlanmalıydı",
     "en": "work had to be reset on every call"
    },
    {
     "tr": "grid kendini çağırmak zorundaydı",
     "en": "grid was required to call itself"
    },
    {
     "tr": "Gerçek cevap 0 olunca kayıtsız sanıyor",
     "en": "A real answer of 0 looks like no record"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "0 hem \"boş\" hem \"cevap 0\" anlamına geliyor. \"Hesaplandı mı\" bilgisini ayrı bir dizide tutmak gerekir.",
    "en": "0 means both \"empty\" and \"the answer is 0\". Keep a separate array for \"was it computed\"."
   }
  },
  {
   "id": "de-login-logic",
   "topic": "logic",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int is_admin = 0;\n    int password_ok = 1;\n    int locked = 1;\n    if (is_admin || password_ok && !locked || password_ok) {\n        printf(\"IN\");\n    } else {\n        printf(\"OUT\");\n    }\n    return 0;\n}",
   "options": [
    {
     "tr": "is_admin en başta 1 olmalıydı",
     "en": "is_admin had to start as 1"
    },
    {
     "tr": "Son koşul kilidi etkisiz bırakıyor",
     "en": "The last part cancels the lock"
    },
    {
     "tr": "!locked yerine locked yazılmalı",
     "en": "It should say locked, not !locked"
    },
    {
     "tr": "Üç koşul bir if'e sığmaz",
     "en": "Three checks do not fit one if"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Kilitli hesap, sondaki || password_ok yüzünden yine de içeri giriyor. Yetki kontrollerinde fazladan bir || bütün kapıyı açabilir.",
    "en": "A locked account still gets in because of the trailing || password_ok. In access checks a single extra || can open the whole door."
   }
  },
  {
   "id": "de-ring-full",
   "topic": "algorithms",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint main() {\n    int ring[4], head = 0, tail = 0;\n    for (int i = 1; i <= 4; i++) {\n        ring[tail] = i;\n        tail = (tail + 1) % 4;\n    }\n    int waiting = 0;\n    while (head != tail) {\n        head = (head + 1) % 4;\n        waiting++;\n    }\n    printf(\"%d\", waiting);\n    return 0;\n}",
   "options": [
    {
     "tr": "while döngüsü bir tur fazla dönüyor",
     "en": "The while loop runs one round too many"
    },
    {
     "tr": "head 0 yerine 1'den başlamalıydı",
     "en": "head had to start from 1 and not 0"
    },
    {
     "tr": "% 4 yerine % 5 yazılması gerekiyordu",
     "en": "It had to be % 5 instead of % 4"
    },
    {
     "tr": "Dolu kuyruk boş kuyruk gibi görünüyor",
     "en": "A full queue looks like an empty one"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "4 eleman eklenince tail başa döner ve head ile eşitlenir, bekleyen 0 çıkar. Eleman sayısını ayrıca tutmak belirsizliği çözer.",
    "en": "After 4 items tail wraps around and equals head, so it reports 0 waiting. Keeping a separate count removes the doubt."
   }
  },
  {
   "id": "de-compare-sub",
   "topic": "algorithms",
   "kind": "bug",
   "code": "#include <stdio.h>\n\nint bigger(int a, int b) {\n    return a - b > 0;\n}\n\nint main() {\n    printf(\"%d\", bigger(2000000000, -2000000000));\n    return 0;\n}",
   "options": [
    {
     "tr": "Eksi sayılar parametre olarak verilemez",
     "en": "Negative numbers cannot be passed in here"
    },
    {
     "tr": "> 0 yerine < 0 yazılması gerekiyordu",
     "en": "It should have been < 0 instead of > 0"
    },
    {
     "tr": "a - b taşıyor, karşılaştırma bozuluyor",
     "en": "a - b overflows and breaks the comparison"
    },
    {
     "tr": "Fonksiyon double döndürmek zorundaydı",
     "en": "The function was required to return double"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Fark 4 milyar eder ve int'e sığmaz. Çıkarma yerine doğrudan a > b yaz.",
    "en": "The difference is 4 billion and does not fit an int. Skip the subtraction and write a > b."
   }
  },
  {
   "id": "de-realloc",
   "topic": "memory",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *a = malloc(2 * sizeof(int));\n    if (!a) return 1;\n    a[0] = 7;\n    int *first = &a[0];\n    int *bigger = realloc(a, 100000 * sizeof(int));\n    if (!bigger) { free(a); return 1; }\n    printf(\"%d\", *first);\n    free(bigger);\n    return 0;\n}",
   "options": [
    {
     "tr": "realloc eski değerlerin hepsini siler",
     "en": "realloc wipes out all of the old values"
    },
    {
     "tr": "first eski adresi göstermeye devam ediyor",
     "en": "first still points at the old address"
    },
    {
     "tr": "100000 eleman realloc ile istenemez",
     "en": "realloc cannot ask for 100000 elements"
    },
    {
     "tr": "a[0] realloc'tan sonra yazılmalıydı",
     "en": "a[0] had to be set after realloc only"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "realloc veriyi başka bir yere taşıyabilir. Eski yere verilmiş bütün işaretçiler o anda geçersiz olur, adresi bigger üzerinden yeniden almak gerekir.",
    "en": "realloc may move the data somewhere else. Every pointer into the old place becomes invalid, so take the address again from bigger."
   }
  },
  {
   "id": "de-off-by-one-terminator",
   "topic": "strings",
   "kind": "bug",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main() {\n    char src[] = \"arena\";\n    char *copy = malloc(strlen(src));\n    if (!copy) return 1;\n    strcpy(copy, src);\n    printf(\"%s\", copy);\n    free(copy);\n    return 0;\n}",
   "options": [
    {
     "tr": "strlen yerine sizeof(char) gerekir",
     "en": "It needs sizeof(char), not strlen"
    },
    {
     "tr": "'\\0' için bir bayt eksik ayrılmış",
     "en": "One byte is missing for the '\\0'"
    },
    {
     "tr": "copy geri verilmeden yazılıyor",
     "en": "copy is printed before it is freed"
    },
    {
     "tr": "strcpy'nin sırası ters verilmiş",
     "en": "The strcpy arguments are reversed"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "strlen bitiş işaretini saymaz, strcpy ise onu da kopyalar. strlen(src) + 1 istenmeli. Tek baytlık taşmalar çoğu testte fark edilmez, bu yüzden tehlikelidir.",
    "en": "strlen does not count the end marker but strcpy copies it. Ask for strlen(src) + 1. One byte overflows slip through most tests, which makes them dangerous."
   }
  }
 ]
};

if (typeof window !== "undefined") {
  window.DEBUG_QUESTIONS = DEBUG_QUESTIONS;
}
