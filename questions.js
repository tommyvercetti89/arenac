// builder/build_all.js üretir, elle düzenleme.
const TOPICS = {
 "logic": {
  "tr": "Mantık ve Problem Çözme",
  "en": "Logic and Problem Solving"
 },
 "algorithms": {
  "tr": "Algoritmalar",
  "en": "Algorithms"
 },
 "variables": {
  "tr": "Değişkenler ve Tipler",
  "en": "Variables and Types"
 },
 "operators": {
  "tr": "Operatörler",
  "en": "Operators"
 },
 "conditions": {
  "tr": "Koşullar",
  "en": "Conditions"
 },
 "loops": {
  "tr": "Döngüler",
  "en": "Loops"
 },
 "arrays": {
  "tr": "Diziler",
  "en": "Arrays"
 },
 "strings": {
  "tr": "String'ler",
  "en": "Strings"
 },
 "functions": {
  "tr": "Fonksiyonlar",
  "en": "Functions"
 },
 "recursion": {
  "tr": "Özyineleme",
  "en": "Recursion"
 },
 "scope": {
  "tr": "Kapsam ve Ömür",
  "en": "Scope and Lifetime"
 },
 "pointers": {
  "tr": "İşaretçiler (Pointers)",
  "en": "Pointers"
 },
 "structs": {
  "tr": "Yapılar (Struct)",
  "en": "Structs"
 },
 "memory": {
  "tr": "Dinamik Bellek",
  "en": "Dynamic Memory"
 },
 "bitwise": {
  "tr": "Bit Düzeyi İşlemler",
  "en": "Bitwise Operations"
 }
};

const QUESTIONS = {
 "beginner": [
  {
   "id": "b-swap-fail",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 3;\n    int b = 7;\n    a = b;\n    b = a;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "options": [
    "7 3",
    "3 7",
    "7 7",
    "3 3"
   ],
   "answer": 2,
   "explanation": {
    "tr": "a = b satırından sonra 3 değeri kaybolur, ikisi de 7 olur. Takas için eski değeri saklayacak üçüncü bir değişken gerekir.",
    "en": "After a = b the value 3 is gone, so both hold 7. A swap needs a third variable to keep the old value."
   }
  },
  {
   "id": "b-swap-temp",
   "topic": "variables",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 3;\n    int b = 7;\n    int temp = a;\n    a = b;\n    b = ___;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "question": {
    "tr": "a ile b'nin yer değiştirmesi (7 3 yazması) için boşluğa ne gelmeli?",
    "en": "What goes in the blank so a and b swap places (prints 7 3)?"
   },
   "options": [
    "temp",
    "b",
    "a + b",
    "a"
   ],
   "answer": 0,
   "explanation": {
    "tr": "a'nın eski değeri temp içinde duruyor. Onu b'ye koyunca takas tamamlanır. İki bardaktaki içeceği değiştirmek için üçüncü bardak kullanmak gibi.",
    "en": "The old value of a is waiting in temp. Put it into b and the swap is done, just like using a third glass to swap two drinks."
   }
  },
  {
   "id": "b-overwrite",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int score = 10;\n    score = score + 5;\n    score = score * 2;\n    printf(\"%d\", score);\n    return 0;\n}",
   "options": [
    "15",
    "30",
    "20",
    "25"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Satırlar sırayla çalışır: 10 + 5 = 15, sonra 15 * 2 = 30.",
    "en": "Lines run in order: 10 + 5 = 15, then 15 * 2 = 30."
   }
  },
  {
   "id": "b-copy",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 5;\n    int b = a;\n    a = 9;\n    printf(\"%d\", b);\n    return 0;\n}",
   "options": [
    "0",
    "14",
    "5",
    "9"
   ],
   "answer": 2,
   "explanation": {
    "tr": "b = a, o andaki değeri kopyalar. Sonradan a'nın değişmesi b'yi etkilemez.",
    "en": "b = a copies the value at that moment. Changing a later does not touch b."
   }
  },
  {
   "id": "b-int-div",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int cookies = 7;\n    int kids = 2;\n    printf(\"%d\", cookies / kids);\n    return 0;\n}",
   "old": "beginner:0",
   "options": [
    "3.5",
    "4",
    "1",
    "3"
   ],
   "answer": 3,
   "explanation": {
    "tr": "İki tamsayının bölümü yine tamsayıdır, küsurat atılır. 7 kurabiye 2 çocuğa üçer üçer dağılır.",
    "en": "Dividing two ints gives an int and drops the fraction. 7 cookies split between 2 kids gives 3 each."
   }
  },
  {
   "id": "b-float-trap",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    float half = 5 / 2;\n    printf(\"%.1f\", half);\n    return 0;\n}",
   "old": "beginner:35",
   "options": [
    "2.0",
    "0.0",
    "3.0",
    "2.5"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Önce 5 / 2 tamsayı olarak hesaplanır ve 2 çıkar, sonra 2.0 olarak saklanır. 2.5 için 5.0 / 2 yazılmalı.",
    "en": "5 / 2 is computed with ints first and gives 2, then it is stored as 2.0. Write 5.0 / 2 to get 2.5."
   }
  },
  {
   "id": "b-char-digit",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char c = '7';\n    int value = c - '0';\n    printf(\"%d\", value + 1);\n    return 0;\n}",
   "old": "beginner:36",
   "options": [
    "8",
    "71",
    "7",
    "56"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Rakam karakterleri tabloda yan yana dizilir, bu yüzden '7' - '0' = 7 sayısını verir. Üstüne 1 eklenince 8 olur.",
    "en": "Digit characters sit side by side in the table, so '7' - '0' gives the number 7. Add 1 and you get 8."
   }
  },
  {
   "id": "b-char-next",
   "topic": "variables",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char c = 'A';\n    c = c + 2;\n    printf(\"%c\", c);\n    return 0;\n}",
   "old": "beginner:3",
   "options": [
    "B",
    "67",
    "A2",
    "C"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Karakterler arka planda sayıdır ve harfler sıralıdır. A'dan iki sonraki harf C'dir. %c sayıyı harf olarak yazar.",
    "en": "Characters are numbers underneath and letters are in order. Two after A is C, and %c prints it as a letter."
   }
  },
  {
   "id": "b-mod-clock",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int hour = 22;\n    hour = (hour + 5) % 24;\n    printf(\"%d\", hour);\n    return 0;\n}",
   "options": [
    "3",
    "27",
    "2",
    "5"
   ],
   "answer": 0,
   "explanation": {
    "tr": "22 + 5 = 27, 24'e bölümünden kalan 3. Saat 24'ü geçince başa sarar, % operatörü tam bu iş için idealdir.",
    "en": "22 + 5 = 27 and the remainder by 24 is 3. A clock wraps around after 24 and % does exactly that."
   }
  },
  {
   "id": "b-mod-basic",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int eggs = 17;\n    printf(\"%d %d\", eggs / 5, eggs % 5);\n    return 0;\n}",
   "old": "beginner:19",
   "options": [
    "3 2",
    "3 0",
    "4 2",
    "2 3"
   ],
   "answer": 0,
   "explanation": {
    "tr": "17 yumurta beşli kutulara konursa 3 kutu dolar, 2 yumurta artar. / kutu sayısını, % artanı verir.",
    "en": "Put 17 eggs in boxes of 5: 3 boxes fill up and 2 eggs remain. / gives the boxes, % gives the leftover."
   }
  },
  {
   "id": "b-even",
   "topic": "operators",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 14;\n    int is_even = (___);\n    printf(\"%d\", is_even);\n    return 0;\n}",
   "question": {
    "tr": "Kod çift sayılar için 1 yazmalı. Boşluğa ne gelmeli?",
    "en": "The code must print 1 for even numbers. What goes in the blank?"
   },
   "options": [
    "n % 2",
    "n % 2 == 1",
    "n / 2 == 0",
    "n % 2 == 0"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Çift sayı 2'ye kalansız bölünür, yani n % 2 sıfırdır.",
    "en": "An even number divides by 2 with no remainder, so n % 2 is zero."
   }
  },
  {
   "id": "b-last-digit",
   "topic": "operators",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 1234;\n    printf(\"%d\", n ___ 10);\n    return 0;\n}",
   "question": {
    "tr": "Sayının son basamağını (4) yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to print the last digit (4)?"
   },
   "options": [
    "-",
    "/",
    "%",
    "*"
   ],
   "answer": 2,
   "explanation": {
    "tr": "10'a bölümden kalan her zaman son basamaktır. 1234 % 10 = 4.",
    "en": "The remainder by 10 is always the last digit. 1234 % 10 = 4."
   }
  },
  {
   "id": "b-drop-digit",
   "topic": "operators",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 1234;\n    printf(\"%d\", n ___ 10);\n    return 0;\n}",
   "question": {
    "tr": "Sayının son basamağını silip 123 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to drop the last digit and print 123?"
   },
   "options": [
    "-",
    "%",
    "+",
    "/"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Tamsayı bölmesi küsuratı atar. 1234 / 10 = 123, yani son basamak silinmiş olur.",
    "en": "Integer division drops the fraction. 1234 / 10 = 123, so the last digit disappears."
   }
  },
  {
   "id": "b-post-inc",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    int y = x++;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
   "old": "beginner:1",
   "options": [
    "5 5",
    "6 5",
    "6 6",
    "5 6"
   ],
   "answer": 1,
   "explanation": {
    "tr": "x++ önce eski değeri (5) verir, sonra x'i artırır. y 5 alır, x 6 olur.",
    "en": "x++ hands over the old value (5) first, then bumps x. y gets 5 and x becomes 6."
   }
  },
  {
   "id": "b-pre-inc",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    int y = ++x;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
   "old": "beginner:2",
   "options": [
    "6 5",
    "5 6",
    "5 5",
    "6 6"
   ],
   "answer": 3,
   "explanation": {
    "tr": "++x önce artırır, sonra yeni değeri verir. İkisi de 6 olur.",
    "en": "++x bumps first and then hands over the new value. Both are 6."
   }
  },
  {
   "id": "b-compound",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    x *= 2 + 3;\n    printf(\"%d\", x);\n    return 0;\n}",
   "old": "beginner:18",
   "options": [
    "15",
    "10",
    "13",
    "25"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Önce sağ taraf bütünüyle hesaplanır: 2 + 3 = 5. Sonra x = 5 * 5 = 25.",
    "en": "The whole right side is computed first: 2 + 3 = 5. Then x = 5 * 5 = 25."
   }
  },
  {
   "id": "b-compare-value",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 10;\n    int same = (x == 10);\n    int bigger = (x > 50);\n    printf(\"%d %d\", same, bigger);\n    return 0;\n}",
   "old": "beginner:32",
   "options": [
    "1 1",
    "10 50",
    "1 0",
    "0 1"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Karşılaştırmanın sonucu bir sayıdır: doğruysa 1, yanlışsa 0.",
    "en": "A comparison produces a number: 1 when true, 0 when false."
   }
  },
  {
   "id": "b-round-up",
   "topic": "operators",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int people = 10;\n    int seats = 4;\n    int taxis = (people + ___) / seats;\n    printf(\"%d\", taxis);\n    return 0;\n}",
   "question": {
    "tr": "10 kişi 4 kişilik taksilere binecek. Gereken taksi sayısını (3) bulmak için boşluğa ne gelmeli?",
    "en": "10 people ride in taxis that seat 4. What goes in the blank to get the number of taxis (3)?"
   },
   "options": [
    "1",
    "seats - 1",
    "0",
    "seats * 2"
   ],
   "answer": 1,
   "explanation": {
    "tr": "10 / 4 = 2 olur ve 2 kişi açıkta kalır. Bölmeden önce seats - 1 eklemek sonucu yukarı yuvarlar: 13 / 4 = 3.",
    "en": "10 / 4 = 2 leaves two people behind. Adding seats - 1 before dividing rounds up: 13 / 4 = 3."
   }
  },
  {
   "id": "b-if-else",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int temp = 18;\n    if (temp > 25) {\n        printf(\"A\");\n    } else if (temp > 15) {\n        printf(\"B\");\n    } else {\n        printf(\"C\");\n    }\n    return 0;\n}",
   "options": [
    "A",
    "C",
    "B",
    "BC"
   ],
   "answer": 2,
   "explanation": {
    "tr": "İlk koşul yanlış, ikincisi doğru. Doğru koşul bulununca kalanlara bakılmaz.",
    "en": "The first condition is false and the second is true. Once one matches, the rest are skipped."
   }
  },
  {
   "id": "b-else-if-order",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int score = 95;\n    if (score > 50) {\n        printf(\"C\");\n    } else if (score > 70) {\n        printf(\"B\");\n    } else if (score > 90) {\n        printf(\"A\");\n    }\n    return 0;\n}",
   "options": [
    "C",
    "A",
    "B",
    "CBA"
   ],
   "answer": 0,
   "explanation": {
    "tr": "95, 50'den de büyüktür ve ilk koşul zinciri bitirir. Notları kontrol ederken en yüksekten başlamak gerekir.",
    "en": "95 is also greater than 50, so the first branch ends the chain. Grade checks must start from the highest."
   }
  },
  {
   "id": "b-two-ifs",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 12;\n    if (x > 5) printf(\"A\");\n    if (x > 10) printf(\"B\");\n    if (x > 15) printf(\"C\");\n    return 0;\n}",
   "options": [
    "ABC",
    "A",
    "B",
    "AB"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Burada else yok, her if bağımsızdır. 12 hem 5'ten hem 10'dan büyük, 15'ten değil.",
    "en": "There is no else, so each if stands alone. 12 is above 5 and 10 but not 15."
   }
  },
  {
   "id": "b-input-between",
   "topic": "conditions",
   "kind": "reason",
   "code": "if (age >= 13 && age < 18) {\n    printf(\"OK\");\n}",
   "question": {
    "tr": "Hangi age değeri ekrana OK yazdırır?",
    "en": "Which value of age prints OK?"
   },
   "options": [
    "12",
    "20",
    "13",
    "18"
   ],
   "answer": 2,
   "explanation": {
    "tr": "&& iki koşulun da doğru olmasını ister. 13 dahildir (>=), 18 dahil değildir (<).",
    "en": "&& needs both sides to be true. 13 is included (>=) and 18 is not (<)."
   }
  },
  {
   "id": "b-input-or",
   "topic": "conditions",
   "kind": "reason",
   "code": "if (day == 6 || day == 7 || day < 2) {\n    printf(\"REST\");\n}",
   "question": {
    "tr": "Hangi day değeri ekrana REST yazdırMAZ?",
    "en": "Which value of day does NOT print REST?"
   },
   "options": [
    "7",
    "6",
    "1",
    "5"
   ],
   "answer": 3,
   "explanation": {
    "tr": "|| için tek bir koşulun doğru olması yeter. 1, 6 ve 7 birini sağlar, 5 hiçbirini sağlamaz.",
    "en": "With || one true condition is enough. 1, 6 and 7 each satisfy one of them and 5 satisfies none."
   }
  },
  {
   "id": "b-coffee",
   "topic": "conditions",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int money = 30;\n    int price = 30;\n    if (money ___ price) {\n        printf(\"1\");\n    } else {\n        printf(\"0\");\n    }\n    return 0;\n}",
   "question": {
    "tr": "Kahve 30 lira. Para yetiyorsa 1 yazmalı, tam 30 lira da yeterli. Boşluğa ne gelmeli?",
    "en": "Coffee costs 30. It must print 1 when the money is enough, and exactly 30 is enough. What goes in the blank?"
   },
   "options": [
    ">=",
    "<",
    ">",
    "!="
   ],
   "answer": 0,
   "explanation": {
    "tr": "Tam para da kabul edildiği için eşitlik dahil olmalı. > kullansaydın 30 lirası olan müşteri kahvesiz kalırdı.",
    "en": "Exact money counts, so equality must be included. With > a customer holding exactly 30 would leave without coffee."
   }
  },
  {
   "id": "b-not-and",
   "topic": "conditions",
   "kind": "reason",
   "code": "if (!(rain && cold)) {\n    go_out();\n}",
   "question": {
    "tr": "Bu koşulla aynı anlama gelen hangisi?",
    "en": "Which one means the same as this condition?"
   },
   "options": [
    "!rain && !cold",
    "!rain && cold",
    "!rain || !cold",
    "rain || cold"
   ],
   "answer": 2,
   "explanation": {
    "tr": "\"Hem yağmur hem soğuk\" değilse, en az biri yoktur. ! parantezin içine girerken && ile || yer değiştirir.",
    "en": "If it is not \"both rain and cold\", at least one is missing. When ! moves inside, && turns into ||."
   }
  },
  {
   "id": "b-truthy",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = -5;\n    if (x) {\n        printf(\"A\");\n    } else {\n        printf(\"B\");\n    }\n    return 0;\n}",
   "old": "beginner:4",
   "options": [
    "AB",
    "B",
    "-5",
    "A"
   ],
   "answer": 3,
   "explanation": {
    "tr": "C'de 0 yanlış, geri kalan her sayı doğru sayılır. -5 sıfır olmadığı için A yazılır.",
    "en": "In C only 0 is false and every other number is true. -5 is not zero, so A is printed."
   }
  },
  {
   "id": "b-not-flag",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int door_open = 0;\n    if (!door_open) {\n        printf(\"KNOCK\");\n    } else {\n        printf(\"ENTER\");\n    }\n    return 0;\n}",
   "old": "beginner:33",
   "options": [
    "KNOCK",
    "ENTER",
    "0",
    "1"
   ],
   "answer": 0,
   "explanation": {
    "tr": "! doğruyu yanlışa, yanlışı doğruya çevirir. Kapı açık değil, o yüzden KNOCK yazılır.",
    "en": "! flips true and false. The door is not open, so it prints KNOCK."
   }
  },
  {
   "id": "b-ternary",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 10, b = 20;\n    int x = (a > b) ? a : b;\n    printf(\"%d\", x);\n    return 0;\n}",
   "old": "beginner:24",
   "options": [
    "0",
    "10",
    "20",
    "30"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Koşul ? doğruysa : yanlışsa. 10 > 20 yanlış, bu yüzden b seçilir. Bu satır iki sayının büyüğünü bulur.",
    "en": "condition ? if_true : if_false. 10 > 20 is false, so b is chosen. This line finds the larger of two numbers."
   }
  },
  {
   "id": "b-switch-break",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int floor = 2;\n    switch (floor) {\n        case 1: printf(\"A\"); break;\n        case 2: printf(\"B\"); break;\n        default: printf(\"C\");\n    }\n    return 0;\n}",
   "options": [
    "C",
    "A",
    "BC",
    "B"
   ],
   "answer": 3,
   "explanation": {
    "tr": "switch doğrudan case 2'ye gider, B yazar, break ile çıkar.",
    "en": "switch jumps straight to case 2, prints B and leaves with break."
   }
  },
  {
   "id": "b-max3",
   "topic": "conditions",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 4, b = 9, c = 6;\n    int max = a;\n    if (b > max) max = b;\n    if (___) max = c;\n    printf(\"%d\", max);\n    return 0;\n}",
   "question": {
    "tr": "Üç sayının en büyüğünü (9) bulmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to find the largest of three numbers (9)?"
   },
   "options": [
    "c > max",
    "c < max",
    "c > a",
    "c != b"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Şimdiye kadarki en büyük max içinde durur, yeni aday onunla karşılaştırılmalı. c > a yazsan 6, 4'ten büyük diye 9'un üzerine yazılırdı.",
    "en": "The largest so far lives in max, so each new candidate is compared with it. With c > a, 6 would overwrite 9 just because it beats 4."
   }
  },
  {
   "id": "b-and-both",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int has_ticket = 1;\n    int age = 15;\n    if (has_ticket && age >= 18) {\n        printf(\"IN\");\n    } else {\n        printf(\"OUT\");\n    }\n    return 0;\n}",
   "options": [
    "0",
    "1",
    "IN",
    "OUT"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Bilet var ama yaş tutmuyor. && için iki şartın da sağlanması gerekir.",
    "en": "There is a ticket but the age fails. && needs both conditions."
   }
  },
  {
   "id": "b-dead-branch",
   "topic": "conditions",
   "kind": "reason",
   "code": "if (n > 0) {\n    printf(\"A\");\n} else if (n > 10) {\n    printf(\"B\");\n} else if (n == 0) {\n    printf(\"C\");\n} else {\n    printf(\"D\");\n}",
   "question": {
    "tr": "Bu kodda hangi harf hiçbir zaman yazılamaz?",
    "en": "Which letter can never be printed by this code?"
   },
   "options": [
    "D",
    "A",
    "C",
    "B"
   ],
   "answer": 3,
   "explanation": {
    "tr": "10'dan büyük her sayı 0'dan da büyüktür, yani hep A dalına girer. B dalına sıra gelmez.",
    "en": "Every number above 10 is also above 0, so it always takes branch A. Branch B is never reached."
   }
  },
  {
   "id": "b-for-count",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        printf(\"%d\", i);\n    }\n    return 0;\n}",
   "options": [
    "01234",
    "1234",
    "12345",
    "123"
   ],
   "answer": 1,
   "explanation": {
    "tr": "i 1'den başlar, 4 dahil (<=) devam eder.",
    "en": "i starts at 1 and goes up to and including 4 (<=)."
   }
  },
  {
   "id": "b-for-sum",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) {\n        total += i;\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
   "options": [
    "10",
    "4",
    "15",
    "6"
   ],
   "answer": 0,
   "explanation": {
    "tr": "total sırayla 1, 3, 6, 10 olur. Biriktirme döngüsü programlamanın en çok kullanılan kalıplarından biridir.",
    "en": "total becomes 1, 3, 6, 10. This accumulator loop is one of the most used patterns in programming."
   }
  },
  {
   "id": "b-loop-times",
   "topic": "loops",
   "kind": "reason",
   "code": "for (int i = 0; i < 10; i += 3) {\n    ring_bell();\n}",
   "question": {
    "tr": "Döngünün gövdesi kaç kez çalışır?",
    "en": "How many times does the loop body run?"
   },
   "options": [
    "9",
    "4",
    "3",
    "10"
   ],
   "answer": 1,
   "explanation": {
    "tr": "i sırayla 0, 3, 6, 9 olur. 12, 10'dan küçük olmadığı için döngü biter. Toplam 4 tur.",
    "en": "i takes 0, 3, 6, 9. Then 12 is not below 10 and the loop ends. That is 4 rounds."
   }
  },
  {
   "id": "b-while-half",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 16;\n    int steps = 0;\n    while (n > 1) {\n        n = n / 2;\n        steps++;\n    }\n    printf(\"%d\", steps);\n    return 0;\n}",
   "options": [
    "4",
    "3",
    "8",
    "5"
   ],
   "answer": 0,
   "explanation": {
    "tr": "16, 8, 4, 2, 1. Dört kez yarıya bölünür ve 1 olunca döngü durur.",
    "en": "16, 8, 4, 2, 1. It is halved four times and the loop stops at 1."
   }
  },
  {
   "id": "b-countdown",
   "topic": "loops",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 3; i > 0; ___) {\n        printf(\"%d\", i);\n    }\n    return 0;\n}",
   "question": {
    "tr": "Geri sayım (321) yapması için boşluğa ne gelmeli?",
    "en": "What goes in the blank to count down (321)?"
   },
   "options": [
    "i--",
    "i -= 3",
    "i -= 2",
    "i /= 2"
   ],
   "answer": 0,
   "explanation": {
    "tr": "i her turda bir azalmalı. i -= 2 olsaydı 31 yazardı, bir sayıyı atlardı.",
    "en": "i must drop by one each round. With i -= 2 it would print 31 and skip a number."
   }
  },
  {
   "id": "b-odd-sum",
   "topic": "loops",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 9; ___) {\n        total += i;\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
   "question": {
    "tr": "1'den 9'a kadar tek sayıları toplayıp 25 yazması için boşluğa ne gelmeli?",
    "en": "What goes in the blank to add the odd numbers from 1 to 9 and print 25?"
   },
   "options": [
    "i++",
    "i += 2",
    "i += 3",
    "i *= 2"
   ],
   "answer": 1,
   "explanation": {
    "tr": "1'den başlayıp ikişer atlarsan yalnızca tek sayılara uğrarsın: 1 + 3 + 5 + 7 + 9 = 25.",
    "en": "Start at 1 and hop by two and you only land on odd numbers: 1 + 3 + 5 + 7 + 9 = 25."
   }
  },
  {
   "id": "b-do-while",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int tries = 0;\n    do {\n        tries++;\n    } while (tries < 0);\n    printf(\"%d\", tries);\n    return 0;\n}",
   "old": "beginner:25",
   "options": [
    "1",
    "0",
    "2",
    "-1"
   ],
   "answer": 0,
   "explanation": {
    "tr": "do while önce yapar, sonra sorar. Koşul baştan yanlış olsa bile gövde bir kez çalışır.",
    "en": "do while acts first and asks later. The body runs once even if the condition is false from the start."
   }
  },
  {
   "id": "b-continue",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 0; i < 4; i++) {\n        if (i == 2) continue;\n        sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "old": "beginner:28",
   "options": [
    "6",
    "3",
    "4",
    "1"
   ],
   "answer": 2,
   "explanation": {
    "tr": "continue o turun kalanını atlar. 2 toplanmaz: 0 + 1 + 3 = 4.",
    "en": "continue skips the rest of that round. 2 is not added: 0 + 1 + 3 = 4."
   }
  },
  {
   "id": "b-break",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int count = 0;\n    for (int i = 0; i < 5; i++) {\n        if (i == 3) break;\n        count++;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
   "old": "beginner:29",
   "options": [
    "2",
    "3",
    "4",
    "5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "break döngüyü tamamen bitirir. i 0, 1 ve 2 iken sayılır, 3'te çıkılır.",
    "en": "break ends the loop for good. It counts for i = 0, 1, 2 and leaves at 3."
   }
  },
  {
   "id": "b-nested-count",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int count = 0;\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 2; j++) {\n            count++;\n        }\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
   "old": "beginner:30",
   "options": [
    "6",
    "3",
    "5",
    "9"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Dış döngünün her turunda iç döngü 2 kez döner. 3 * 2 = 6.",
    "en": "For each outer round the inner loop runs twice. 3 * 2 = 6."
   }
  },
  {
   "id": "b-infinite",
   "topic": "loops",
   "kind": "reason",
   "code": "int n = 5;\nwhile (n > 0) {\n    printf(\"%d \", n);\n    n++;\n}",
   "question": {
    "tr": "Bu döngü neden hiç bitmez?",
    "en": "Why does this loop never end?"
   },
   "options": [
    {
     "tr": "while içinde n kullanılamaz",
     "en": "n cannot be used in while"
    },
    {
     "tr": "n sıfırdan uzaklaşıyor",
     "en": "n moves away from zero"
    },
    {
     "tr": "printf n'yi sıfırlıyor",
     "en": "printf resets n"
    },
    {
     "tr": "n başta 5 olduğu için",
     "en": "because n starts at 5"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Döngünün bitmesi için n'nin 0'a yaklaşması gerekir, burada artıyor. Döngü yazarken hep şunu sor: her turda bitişe yaklaşıyor muyum?",
    "en": "n has to get closer to 0 for the loop to end, but here it grows. Always ask: does each round bring me closer to the exit?"
   }
  },
  {
   "id": "b-piggy",
   "topic": "loops",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int money = 0;\n    int days = 0;\n    while (___) {\n        money += 20;\n        days++;\n    }\n    printf(\"%d\", days);\n    return 0;\n}",
   "question": {
    "tr": "Kumbaraya her gün 20 lira atılıyor. 100 liraya kaç günde ulaşılacağını (5) bulmak için boşluğa ne gelmeli?",
    "en": "You save 20 every day. What goes in the blank to find how many days it takes to reach 100 (5)?"
   },
   "options": [
    "money > 100",
    "money <= 100",
    "money < 100",
    "days < 100"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Hedefe ulaşılmadığı sürece devam edilir. <= yazılırsa 100 olduğunda da bir gün fazladan çalışır ve 6 çıkar.",
    "en": "Keep going while the goal is not reached. With <= it would work one extra day at exactly 100 and give 6."
   }
  },
  {
   "id": "b-last-i",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int i;\n    for (i = 0; i < 5; i++) {\n    }\n    printf(\"%d\", i);\n    return 0;\n}",
   "old": "beginner:11",
   "options": [
    "0",
    "6",
    "4",
    "5"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Döngü ancak i < 5 yanlış olunca biter. Bu da i 5 olduğunda gerçekleşir.",
    "en": "The loop only ends when i < 5 becomes false, and that happens when i is 5."
   }
  },
  {
   "id": "b-stars",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int row = 1; row <= 3; row++) {\n        for (int s = 0; s < row; s++) {\n            printf(\"*\");\n        }\n        printf(\"-\");\n    }\n    return 0;\n}",
   "options": [
    "***-***-***-",
    "*-**-***-",
    "*-*-*-",
    "***-**-*-"
   ],
   "answer": 1,
   "explanation": {
    "tr": "İç döngü row kadar yıldız basar: 1, 2, sonra 3. İç döngünün sınırı dış döngüye bağlı olunca üçgen oluşur.",
    "en": "The inner loop prints as many stars as row: 1, 2, then 3. Tying the inner limit to the outer loop makes a triangle."
   }
  },
  {
   "id": "b-logic-min",
   "topic": "logic",
   "kind": "reason",
   "code": "int best = prices[0];\nfor (int i = 1; i < n; i++) {\n    if (prices[i] < best) {\n        best = prices[i];\n    }\n}",
   "question": {
    "tr": "Döngü bittiğinde best neyi tutar?",
    "en": "What does best hold when the loop ends?"
   },
   "options": [
    {
     "tr": "En yüksek fiyatı",
     "en": "The highest price"
    },
    {
     "tr": "En düşük fiyatı",
     "en": "The lowest price"
    },
    {
     "tr": "Fiyatların toplamını",
     "en": "The sum of prices"
    },
    {
     "tr": "Son fiyatı",
     "en": "The last price"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Daha küçük bir fiyat görüldükçe best güncellenir. Pazarda tezgâh tezgâh gezip en ucuzu aklında tutmak gibi.",
    "en": "best is updated whenever a smaller price shows up, like walking a market and remembering the cheapest stall."
   }
  },
  {
   "id": "b-logic-counter",
   "topic": "logic",
   "kind": "reason",
   "code": "int total = 0;\nfor (int i = 0; i < n; i++) {\n    if (grades[i] >= 50) {\n        total++;\n    }\n}",
   "question": {
    "tr": "total neyi hesaplar?",
    "en": "What does total compute?"
   },
   "options": [
    {
     "tr": "En yüksek notu",
     "en": "The highest grade"
    },
    {
     "tr": "Geçen öğrenci sayısını",
     "en": "How many students passed"
    },
    {
     "tr": "Geçenlerin not ortalamasını",
     "en": "The average of passing grades"
    },
    {
     "tr": "Notların toplamını",
     "en": "The sum of the grades"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "total++ notu değil 1'i ekler, yani 50 ve üstü notları sayar. Toplam için total += grades[i] gerekirdi.",
    "en": "total++ adds 1 rather than the grade, so it counts grades of 50 or more. A sum would need total += grades[i]."
   }
  },
  {
   "id": "b-logic-toggle",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int light = 0;\n    for (int press = 1; press <= 5; press++) {\n        light = !light;\n    }\n    printf(\"%d\", light);\n    return 0;\n}",
   "options": [
    "1",
    "0",
    "5",
    "-5"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Her basış ışığı tersine çevirir. Tek sayıda basınca açık (1) kalır.",
    "en": "Each press flips the light. An odd number of presses leaves it on (1)."
   }
  },
  {
   "id": "b-logic-discount",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int basket = 200;\n    if (basket >= 200) {\n        basket = ___;\n    }\n    printf(\"%d\", basket);\n    return 0;\n}",
   "question": {
    "tr": "200 lira ve üstü alışverişte 50 lira indirim var. 200 liralık sepet için 150 yazması için boşluğa ne gelmeli?",
    "en": "Orders of 200 or more get 50 off. What goes in the blank so a 200 basket prints 150?"
   },
   "options": [
    "50 - basket",
    "50",
    "basket - 50",
    "basket / 50"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Yeni sepet, eski sepetten 50 eksiktir. Çıkarmada sıra önemlidir: 50 - basket -150 verirdi.",
    "en": "The new basket is the old one minus 50. Order matters in subtraction: 50 - basket would give -150."
   }
  },
  {
   "id": "b-logic-order",
   "topic": "logic",
   "kind": "reason",
   "code": "// 1: people++;\n// 2: if (people < 5)\n// 3: close_door();",
   "question": {
    "tr": "Asansör en çok 5 kişi alıyor. Doğru sıra hangisi?",
    "en": "The lift takes at most 5 people. Which order of steps is right?"
   },
   "options": [
    {
     "tr": "Önce 3, sonra 1, sonra 2",
     "en": "3 first, then 1, then 2"
    },
    {
     "tr": "Önce 1, sonra 3, sonra 2",
     "en": "1 first, then 3, then 2"
    },
    {
     "tr": "Önce 1, sonra 2, sonra 3",
     "en": "1 first, then 2, then 3"
    },
    {
     "tr": "Önce 2, uygunsa 1, sonra 3",
     "en": "2 first, 1 if allowed, then 3"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Önce yer var mı diye bakılır, sonra kişi alınır. Kontrol işlemden sonra yapılırsa altıncı kişi çoktan binmiş olur.",
    "en": "Check for room first and let the person in after. If the check comes later, the sixth person is already inside."
   }
  },
  {
   "id": "b-logic-robot",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 0;\n    char moves[] = \"RRLRL\";\n    for (int i = 0; i < 5; i++) {\n        if (moves[i] == 'R') x++;\n        else x--;\n    }\n    printf(\"%d\", x);\n    return 0;\n}",
   "options": [
    "5",
    "1",
    "-1",
    "3"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Üç kez sağa, iki kez sola gidilir: 3 - 2 = 1.",
    "en": "Three steps right and two left: 3 - 2 = 1."
   }
  },
  {
   "id": "b-logic-leap",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int years[] = {2024, 2023};\n    for (int i = 0; i < 2; i++) {\n        printf(\"%d\", years[i] % ___ == 0);\n    }\n    return 0;\n}",
   "question": {
    "tr": "2024 için 1, 2023 için 0 yazması gerekiyor. Boşluğa ne gelmeli?",
    "en": "It should print 1 for 2024 and 0 for 2023. What goes in the blank?"
   },
   "options": [
    "17",
    "4",
    "2023",
    "5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "2024, 4'e tam bölünür (4 * 506), 2023 bölünmez. Artık yıl kuralının ilk adımı budur.",
    "en": "2024 divides evenly by 4 (4 * 506) and 2023 does not. This is the first step of the leap year rule."
   }
  },
  {
   "id": "b-logic-guess",
   "topic": "logic",
   "kind": "reason",
   "code": "int low = 1;\nint high = 100;\n// ?",
   "question": {
    "tr": "1 ile 100 arasında bir sayı tuttum. En az tahminle bulmak için ilk soru ne olmalı?",
    "en": "I picked a number from 1 to 100. Which first question finds it in the fewest guesses?"
   },
   "options": [
    {
     "tr": "Sayı 50'den büyük mü?",
     "en": "Is it greater than 50?"
    },
    {
     "tr": "Sayı 1 mi?",
     "en": "Is it 1?"
    },
    {
     "tr": "Sayı 100 mü?",
     "en": "Is it 100?"
    },
    {
     "tr": "Sayı 90'dan büyük mü?",
     "en": "Is it greater than 90?"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "50'yi sormak cevap ne olursa olsun ihtimallerin yarısını eler. Bu fikrin adı ikili arama ve en fazla 7 soruda sayıyı bulur.",
    "en": "Asking about 50 removes half the options whatever the answer is. The idea is called binary search and needs at most 7 questions."
   }
  },
  {
   "id": "b-logic-lives",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int lives = 3;\n    int hits = 5;\n    while (hits > 0 && lives > 0) {\n        lives--;\n        hits--;\n    }\n    printf(\"%d %d\", lives, hits);\n    return 0;\n}",
   "options": [
    "-2 0",
    "0 0",
    "3 5",
    "0 2"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Can bitince döngü durur. 3 darbe alınır, geriye 2 darbe kalır.",
    "en": "The loop stops when lives run out. Three hits land and two remain."
   }
  },
  {
   "id": "b-logic-fizz",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 1;\n    while (!(n % 3 == 0 ___ n % 5 == 0)) {\n        n++;\n    }\n    printf(\"%d\", n);\n    return 0;\n}",
   "question": {
    "tr": "Hem 3'e hem 5'e bölünen ilk sayıyı (15) bulmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to find the first number divisible by both 3 and 5 (15)?"
   },
   "options": [
    "||",
    "!=",
    ">",
    "&&"
   ],
   "answer": 3,
   "explanation": {
    "tr": "İkisi birden isteniyorsa && gerekir. || olsaydı döngü 3'te dururdu.",
    "en": "Both at once means &&. With || the loop would stop at 3."
   }
  },
  {
   "id": "b-logic-first",
   "topic": "logic",
   "kind": "reason",
   "code": "int found = 0;\nfor (int i = 0; i < n; i++) {\n    if (bag[i] == key) found = 1;\n}\nif (found) printf(\"OK\");",
   "question": {
    "tr": "found değişkeni ne işe yarar?",
    "en": "What is the found variable for?"
   },
   "options": [
    {
     "tr": "Aranan şey görüldü mü, onu hatırlar",
     "en": "It remembers if the key was seen"
    },
    {
     "tr": "Bulunan yerin sırasını tutar",
     "en": "It stores the position found"
    },
    {
     "tr": "Döngüyü erkenden durdurur",
     "en": "It stops the loop early"
    },
    {
     "tr": "Kaç tane bulunduğunu sayar",
     "en": "It counts how many were found"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "found bir bayraktır: bir kez kalkarsa kalkık kalır. Sayısını ya da yerini tutmaz, döngüyü de durdurmaz.",
    "en": "found is a flag: once raised it stays raised. It holds no count or position and it does not stop the loop."
   }
  },
  {
   "id": "b-logic-change",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int money = 87;\n    int fifty = money / 50;\n    money = money % 50;\n    int ten = money / 10;\n    printf(\"%d %d\", fifty, ten);\n    return 0;\n}",
   "options": [
    "1 3",
    "1 4",
    "0 8",
    "1 8"
   ],
   "answer": 0,
   "explanation": {
    "tr": "87 liradan bir ellilik çıkar, 37 kalır. 37'den üç onluk çıkar. Para üstü makineleri böyle çalışır.",
    "en": "One fifty comes out of 87 and leaves 37, which gives three tens. Change machines work like this."
   }
  },
  {
   "id": "b-logic-xor",
   "topic": "logic",
   "kind": "reason",
   "code": "if (left_switch != right_switch) {\n    lamp_on();\n}",
   "question": {
    "tr": "Koşul ne zaman doğru olur?",
    "en": "When is this condition true?"
   },
   "options": [
    {
     "tr": "İki anahtar da açıkken",
     "en": "When both switches are on"
    },
    {
     "tr": "Her durumda",
     "en": "In every case"
    },
    {
     "tr": "Anahtarlardan yalnızca biri açıkken",
     "en": "When exactly one switch is on"
    },
    {
     "tr": "İki anahtar da kapalıyken",
     "en": "When both switches are off"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "İki değer farklıysa biri 1, öteki 0'dır. Merdiven başındaki ve sonundaki lamba anahtarları tam böyle çalışır.",
    "en": "If the two values differ, one is 1 and the other is 0. Stair lights with a switch at each end work exactly like this."
   }
  },
  {
   "id": "b-logic-queue",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 1, b = 2, c = 3;\n    int first = a;\n    a = b;\n    b = c;\n    c = first;\n    printf(\"%d%d%d\", a, b, c);\n    return 0;\n}",
   "options": [
    "231",
    "222",
    "123",
    "312"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Sıradaki ilk kişi en sona geçer, diğerleri birer adım öne kayar. first değişkeni olmasa 1 kaybolurdu.",
    "en": "The first in line moves to the back and everyone else steps forward. Without first, the 1 would be lost."
   }
  }
 ],
 "intermediate": [
  {
   "id": "i-arr-index",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30, 40};\n    int i = 1;\n    printf(\"%d\", a[i + 1]);\n    return 0;\n}",
   "old": "beginner:16",
   "options": [
    "30",
    "20",
    "40",
    "21"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Dizi sayımı 0'dan başlar. a[2] üçüncü elemandır, yani 30. a[i] + 1 yazsaydık 21 olurdu.",
    "en": "Arrays count from 0. a[2] is the third element, 30. Writing a[i] + 1 would give 21."
   }
  },
  {
   "id": "i-arr-zero",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {10, 20};\n    printf(\"%d %d\", a[1], a[2]);\n    return 0;\n}",
   "old": "beginner:17",
   "options": [
    "20 0",
    "10 20",
    "20 10",
    "20 20"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Başlangıç listesi kısa kalırsa kalan elemanlar 0 olur.",
    "en": "When the initializer list is short, the remaining elements become 0."
   }
  },
  {
   "id": "i-arr-as-index",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {2, 0, 3, 1};\n    printf(\"%d\", a[a[0]]);\n    return 0;\n}",
   "options": [
    "1",
    "2",
    "3",
    "0"
   ],
   "answer": 2,
   "explanation": {
    "tr": "İçten dışa oku: a[0] = 2, sonra a[2] = 3.",
    "en": "Read from the inside out: a[0] = 2, then a[2] = 3."
   }
  },
  {
   "id": "i-arr-shift",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4};\n    for (int i = 0; i < 3; i++) {\n        a[i] = a[i + 1];\n    }\n    for (int i = 0; i < 4; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "options": [
    "2340",
    "2341",
    "2344",
    "1123"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Her eleman sağındakini alır. Son elemana dokunulmadığı için 4 iki kez görünür.",
    "en": "Each element takes the one on its right. The last one is never touched, so 4 appears twice."
   }
  },
  {
   "id": "i-arr-spread",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4};\n    for (int i = 1; i < 4; i++) {\n        a[i] = a[i - 1];\n    }\n    for (int i = 0; i < 4; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "options": [
    "1234",
    "1111",
    "4123",
    "1123"
   ],
   "answer": 1,
   "explanation": {
    "tr": "a[1], a[0]'ı alır ve 1 olur. a[2] de artık 1 olan a[1]'i alır. Değer domino gibi yayılır. Sağa kaydırmak için sondan başlamak gerekir.",
    "en": "a[1] copies a[0] and becomes 1, then a[2] copies that 1, and so on like dominoes. To shift right you must start from the end."
   }
  },
  {
   "id": "i-arr-shift-right",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4};\n    for (___) {\n        a[i] = a[i - 1];\n    }\n    a[0] = 0;\n    for (int i = 0; i < 4; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "question": {
    "tr": "Diziyi sağa kaydırıp 0123 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to shift the array right and print 0123?"
   },
   "options": [
    "int i = 1; i < 3; i++",
    "int i = 3; i > 1; i--",
    "int i = 1; i < 4; i++",
    "int i = 3; i > 0; i--"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Sondan başlayınca her değer üzerine yazılmadan önce taşınmış olur.",
    "en": "Starting from the end moves each value before it gets overwritten."
   }
  },
  {
   "id": "i-arr-last",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {5, 6, 7, 8};\n    int n = 4;\n    printf(\"%d\", a[___]);\n    return 0;\n}",
   "question": {
    "tr": "Dizinin son elemanını (8) yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to print the last element (8)?"
   },
   "options": [
    "n / 2",
    "n - 1",
    "n - 2",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Numaralar 0'dan başladığı için 4 elemanlı dizinin son numarası 3'tür. a[n] dizinin dışına çıkardı.",
    "en": "Numbering starts at 0, so the last index of 4 elements is 3. a[n] would fall outside the array."
   }
  },
  {
   "id": "i-arr-reverse",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4};\n    int n = 4;\n    for (int i = 0; i < ___; i++) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "question": {
    "tr": "Diziyi ters çevirip 4321 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to reverse the array and print 4321?"
   },
   "options": [
    "n - 1",
    "n / 2",
    "1",
    "n"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Yarıya kadar gitmek yeter. n'ye kadar gidersen her çifti iki kez takas eder, diziyi eski hâline döndürürsün.",
    "en": "Going halfway is enough. Go all the way to n and you swap each pair twice, ending up where you started."
   }
  },
  {
   "id": "i-arr-dup",
   "topic": "arrays",
   "kind": "reason",
   "code": "int flag = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = i + 1; j < n; j++) {\n        if (a[i] == a[j]) flag = 1;\n    }\n}",
   "question": {
    "tr": "Kod neyi kontrol eder?",
    "en": "What does this code check?"
   },
   "options": [
    {
     "tr": "Dizi sıralı mı",
     "en": "Whether the array is sorted"
    },
    {
     "tr": "Dizi tersiyle aynı mı",
     "en": "Whether it reads the same backwards"
    },
    {
     "tr": "Bütün elemanlar eşit mi",
     "en": "Whether all elements are equal"
    },
    {
     "tr": "Tekrar eden eleman var mı",
     "en": "Whether any element repeats"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "j = i + 1'den başladığı için her çift bir kez karşılaştırılır. Tek bir eşit çift bile flag'i kaldırır.",
    "en": "j starts at i + 1, so each pair is compared once. A single equal pair raises the flag."
   }
  },
  {
   "id": "i-arr-sorted",
   "topic": "arrays",
   "kind": "reason",
   "code": "int ok = 1;\nfor (int i = 0; i < n - 1; i++) {\n    if (a[i] > a[i + 1]) ok = 0;\n}",
   "question": {
    "tr": "ok ne zaman 1 olarak kalır?",
    "en": "When does ok stay 1?"
   },
   "options": [
    {
     "tr": "Dizi büyükten küçüğe sıralıysa",
     "en": "If the array goes from large to small"
    },
    {
     "tr": "Dizide tekrar yoksa",
     "en": "If there are no repeats"
    },
    {
     "tr": "İlk eleman en büyükse",
     "en": "If the first element is the largest"
    },
    {
     "tr": "Dizi küçükten büyüğe sıralıysa",
     "en": "If the array goes from small to large"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Yan yana iki elemandan soldaki büyükse sıra bozulmuştur. Hiç böyle bir çift yoksa dizi sıralıdır.",
    "en": "If the left one of two neighbours is larger, the order is broken. No such pair means the array is sorted."
   }
  },
  {
   "id": "i-arr-count",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int votes[] = {1, 2, 1, 3, 1, 2};\n    int count[4] = {0};\n    for (int i = 0; i < 6; i++) {\n        count[votes[i]]++;\n    }\n    printf(\"%d %d %d\", count[1], count[2], count[3]);\n    return 0;\n}",
   "options": [
    "6 6 6",
    "3 2 1",
    "3 3 0",
    "1 2 3"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Oyun kendisi sayacın numarası olur. Üç kişi 1'e, iki kişi 2'ye, bir kişi 3'e oy vermiş.",
    "en": "Each vote is used as the index of a counter. Three people chose 1, two chose 2 and one chose 3."
   }
  },
  {
   "id": "i-arr-max-index",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {4, 9, 2, 7};\n    int m = 0;\n    for (int i = 1; i < 4; i++) {\n        if (a[i] > a[m]) m = i;\n    }\n    printf(\"%d\", m);\n    return 0;\n}",
   "options": [
    "9",
    "3",
    "0",
    "1"
   ],
   "answer": 3,
   "explanation": {
    "tr": "m değeri değil, yeri tutar. En büyük eleman 9 ve onun yeri 1.",
    "en": "m stores the position, not the value. The largest element is 9 and it sits at index 1."
   }
  },
  {
   "id": "i-arr-avg",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += a[i];\n    double avg = ___;\n    printf(\"%.1f\", avg);\n    return 0;\n}",
   "question": {
    "tr": "Ortalamanın 2.5 çıkması için boşluğa ne gelmeli?",
    "en": "What goes in the blank so the average is 2.5?"
   },
   "options": [
    "sum * 4",
    "sum / 4.0",
    "sum % 4",
    "sum / 4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "10 / 4 iki tamsayıdır ve 2 verir. 4.0 yazınca bölme ondalıklı yapılır.",
    "en": "10 / 4 uses two ints and gives 2. With 4.0 the division keeps its fraction."
   }
  },
  {
   "id": "i-arr-2d",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int seats[2][3] = {{1, 0, 1}, {0, 0, 1}};\n    int empty = 0;\n    for (int r = 0; r < 2; r++)\n        for (int c = 0; c < 3; c++)\n            if (seats[r][c] == 0) empty++;\n    printf(\"%d\", empty);\n    return 0;\n}",
   "options": [
    "2",
    "3",
    "6",
    "1"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Sinema salonu gibi düşün: 0 boş, 1 dolu koltuk. İki satırda toplam üç tane 0 var.",
    "en": "Think of a cinema: 0 is a free seat and 1 is taken. The two rows hold three zeros."
   }
  },
  {
   "id": "i-arr-diagonal",
   "topic": "arrays",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += m[i][i];\n    printf(\"%d\", sum);\n    return 0;\n}",
   "options": [
    "15",
    "45",
    "6",
    "12"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Satır ve sütun numarası aynı olan kutular köşegendir: 1 + 5 + 9 = 15.",
    "en": "Cells whose row equals their column form the diagonal: 1 + 5 + 9 = 15."
   }
  },
  {
   "id": "i-arr-column",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int m[3][3] = {{1, 2, 3}, {4, 5, 7}, {7, 8, 9}};\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += ___;\n    printf(\"%d\", sum);\n    return 0;\n}",
   "question": {
    "tr": "Ortadaki sütunun toplamını (15) bulmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to sum the middle column (15)?"
   },
   "options": [
    "m[1][i]",
    "m[i][2]",
    "m[i][1]",
    "m[0][i]"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Sütun sabit kalır (1), satır değişir (i): 2 + 5 + 8 = 15. m[1][i] orta satırı toplar ve 16 verirdi.",
    "en": "The column stays fixed (1) while the row moves (i): 2 + 5 + 8 = 15. m[1][i] would sum the middle row and give 16."
   }
  },
  {
   "id": "i-str-char",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char name[] = \"ArenaC\";\n    printf(\"%c\", name[1]);\n    return 0;\n}",
   "old": "beginner:38",
   "options": [
    "C",
    "e",
    "r",
    "A"
   ],
   "answer": 2,
   "explanation": {
    "tr": "String de bir dizidir ve sayım 0'dan başlar. 1 numaralı harf r'dir.",
    "en": "A string is an array too and counting starts at 0. Letter number 1 is r."
   }
  },
  {
   "id": "i-str-len",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char word[] = \"kedi\";\n    printf(\"%d %d\", (int)strlen(word), (int)sizeof(word));\n    return 0;\n}",
   "old": "intermediate:7",
   "options": [
    "4 4",
    "5 5",
    "4 5",
    "5 4"
   ],
   "answer": 2,
   "explanation": {
    "tr": "strlen görünen harfleri sayar. sizeof sondaki gizli bitiş işaretini ('\\0') de sayar.",
    "en": "strlen counts the visible letters. sizeof also counts the hidden end marker ('\\0')."
   }
  },
  {
   "id": "i-str-cut",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"programlama\";\n    s[7] = '\\0';\n    printf(\"%s\", s);\n    return 0;\n}",
   "old": "beginner:15",
   "options": [
    "programlama",
    "programl",
    "program",
    "lama"
   ],
   "answer": 2,
   "explanation": {
    "tr": "'\\0' string'in bittiği yerdir. 7 numaralı yere konunca ilk 7 harf görünür, gerisi bellekte dursa da yazılmaz.",
    "en": "'\\0' marks where a string ends. Placed at index 7 it leaves the first 7 letters visible, even though the rest is still in memory."
   }
  },
  {
   "id": "i-str-count",
   "topic": "strings",
   "kind": "reason",
   "code": "int n = 0;\nfor (int i = 0; s[i] != '\\0'; i++) {\n    if (s[i] == 'a') n++;\n}",
   "question": {
    "tr": "Bu kod n'de neyi bulur?",
    "en": "What does this code find in n?"
   },
   "options": [
    {
     "tr": "İlk a harfinin yerini",
     "en": "Where the first a is"
    },
    {
     "tr": "Kaç tane a harfi olduğunu",
     "en": "How many letters a there are"
    },
    {
     "tr": "String'in uzunluğunu",
     "en": "The length of the string"
    },
    {
     "tr": "a olmayan harf sayısını",
     "en": "How many letters are not a"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "String'in sonuna kadar gidilir ve a görüldükçe n artar.",
    "en": "It walks to the end of the string and bumps n for each a."
   }
  },
  {
   "id": "i-str-palin",
   "topic": "strings",
   "kind": "reason",
   "code": "int ok = 1;\nint n = strlen(s);\nfor (int i = 0; i < n / 2; i++) {\n    if (s[i] != s[n - 1 - i]) ok = 0;\n}",
   "question": {
    "tr": "ok hangi kelime için 1 kalır?",
    "en": "For which word does ok stay 1?"
   },
   "options": [
    "masal",
    "kitap",
    "kayak",
    "araba"
   ],
   "answer": 2,
   "explanation": {
    "tr": "İlk harf sonuncuyla, ikinci harf sondan ikinciyle karşılaştırılır. kayak tersten de kayak okunur.",
    "en": "The first letter is compared with the last, the second with the one before last. kayak reads the same backwards."
   }
  },
  {
   "id": "i-str-loop",
   "topic": "strings",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"zar\";\n    for (int i = 0; ___; i++) {\n        printf(\"%c\", s[i]);\n    }\n    return 0;\n}",
   "question": {
    "tr": "Kelimenin bütün harflerini yazıp durması için boşluğa ne gelmeli?",
    "en": "What goes in the blank so it prints every letter and stops?"
   },
   "options": [
    "s[i] != 'r'",
    "i < 2",
    "s[i] == '\\0'",
    "s[i] != '\\0'"
   ],
   "answer": 3,
   "explanation": {
    "tr": "String'in bittiğini '\\0' söyler. Uzunluğu bilmesen de bu koşul her kelimede çalışır.",
    "en": "'\\0' tells you the string is over. This condition works for any word even if you do not know its length."
   }
  },
  {
   "id": "i-str-upper",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"cok\";\n    for (int i = 0; s[i]; i++) {\n        s[i] = s[i] - 'a' + 'A';\n    }\n    printf(\"%s\", s);\n    return 0;\n}",
   "options": [
    "abc",
    "cok",
    "Cok",
    "COK"
   ],
   "answer": 3,
   "explanation": {
    "tr": "s[i] - 'a' harfin alfabedeki sırasını verir. 'A' eklenince aynı sıradaki büyük harfe ulaşılır.",
    "en": "s[i] - 'a' gives the letter's place in the alphabet. Adding 'A' lands on the capital letter at the same place."
   }
  },
  {
   "id": "i-str-caesar",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"abc\";\n    for (int i = 0; s[i]; i++) {\n        s[i] = s[i] + 1;\n    }\n    printf(\"%s\", s);\n    return 0;\n}",
   "options": [
    "abc",
    "bcd",
    "zab",
    "abd"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Her harf bir sonrakine kayar. Bu, bilinen en eski şifrelerden Sezar şifresinin en basit hâlidir.",
    "en": "Every letter moves to the next one. This is the simplest form of the Caesar cipher, one of the oldest known ciphers."
   }
  },
  {
   "id": "i-str-decrypt",
   "topic": "strings",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"dbu\";\n    for (int i = 0; s[i]; i++) {\n        s[i] = s[i] ___ 1;\n    }\n    printf(\"%s\", s);\n    return 0;\n}",
   "question": {
    "tr": "\"dbu\" şifresini çözüp cat yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to decrypt \"dbu\" and print cat?"
   },
   "options": [
    "*",
    "+",
    "/",
    "-"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Şifrelerken 1 ileri gidildiyse çözerken 1 geri gidilir. Şifre çözmek, şifrelemenin tersini yapmaktır.",
    "en": "If encryption moved 1 forward, decryption moves 1 back. Decrypting means undoing the encryption."
   }
  },
  {
   "id": "i-str-compare",
   "topic": "strings",
   "kind": "reason",
   "code": "char a[] = \"elma\";\nchar b[] = \"elma\";\nif (/* ? */) printf(\"OK\");",
   "question": {
    "tr": "a ve b aynı kelimeyi tutuyor mu diye bakmanın doğru yolu hangisi?",
    "en": "What is the right way to check that a and b hold the same word?"
   },
   "old": "intermediate:39",
   "options": [
    "strcmp(a, b) == 0",
    "a == b",
    "strcmp(a, b) == 1",
    "a = b"
   ],
   "answer": 0,
   "explanation": {
    "tr": "a == b kelimeleri değil, bellekteki adresleri karşılaştırır. strcmp harf harf bakar ve aynıysa 0 döndürür, yani fark yok der.",
    "en": "a == b compares addresses in memory and ignores the letters. strcmp checks letter by letter and returns 0 when there is no difference."
   }
  },
  {
   "id": "i-str-digits",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"42\";\n    int n = 0;\n    for (int i = 0; s[i]; i++) {\n        n = n * 10 + (s[i] - '0');\n    }\n    printf(\"%d\", n + 1);\n    return 0;\n}",
   "options": [
    "7",
    "421",
    "53",
    "43"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Önce n = 4, sonra 4 * 10 + 2 = 42. Yazı artık gerçek bir sayıdır, 1 eklenince 43 olur.",
    "en": "First n = 4, then 4 * 10 + 2 = 42. The text is now a real number, so adding 1 gives 43."
   }
  },
  {
   "id": "i-str-space",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"bir iki uc\";\n    int words = 1;\n    for (int i = 0; s[i]; i++) {\n        if (s[i] == ' ') words++;\n    }\n    printf(\"%d\", words);\n    return 0;\n}",
   "options": [
    "2",
    "1",
    "10",
    "3"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Kelime sayısı, boşluk sayısından bir fazladır. words bu yüzden 1'den başlar.",
    "en": "There is one more word than there are spaces, which is why words starts at 1."
   }
  },
  {
   "id": "i-fn-copy",
   "topic": "functions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid add_one(int n) {\n    n++;\n}\n\nint main() {\n    int x = 5;\n    add_one(x);\n    printf(\"%d\", x);\n    return 0;\n}",
   "old": "beginner:27",
   "options": [
    "0",
    "1",
    "6",
    "5"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Fonksiyon x'in kopyasını alır ve kopyayı artırır. Asıl x yerinde durur.",
    "en": "The function gets a copy of x and bumps the copy. The real x stays put."
   }
  },
  {
   "id": "i-fn-return",
   "topic": "functions",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint add_one(int n) {\n    return n + 1;\n}\n\nint main() {\n    int x = 5;\n    ___;\n    printf(\"%d\", x);\n    return 0;\n}",
   "question": {
    "tr": "x'in 6 olması için boşluğa ne gelmeli?",
    "en": "What goes in the blank so x becomes 6?"
   },
   "options": [
    "x = add_one(6)",
    "add_one(6)",
    "add_one(x)",
    "x = add_one(x)"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Fonksiyon sonucu geri verir ama onu bir yere koymak senin işin. Sadece add_one(x) yazarsan sonuç çöpe gider.",
    "en": "The function hands back a result and storing it is your job. Calling add_one(x) alone throws the result away."
   }
  },
  {
   "id": "i-fn-nested",
   "topic": "functions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint twice(int n) {\n    return n * 2;\n}\n\nint main() {\n    printf(\"%d\", twice(twice(3)));\n    return 0;\n}",
   "options": [
    "12",
    "18",
    "6",
    "9"
   ],
   "answer": 0,
   "explanation": {
    "tr": "İçteki çağrı önce çalışır: twice(3) = 6. Sonra twice(6) = 12.",
    "en": "The inner call runs first: twice(3) = 6. Then twice(6) = 12."
   }
  },
  {
   "id": "i-fn-early",
   "topic": "functions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint check(int n) {\n    if (n > 10) return 1;\n    if (n > 5) return 2;\n    return 3;\n}\n\nint main() {\n    printf(\"%d\", check(12));\n    return 0;\n}",
   "options": [
    "123",
    "3",
    "2",
    "1"
   ],
   "answer": 3,
   "explanation": {
    "tr": "return fonksiyonu o anda bitirir. İlk koşul doğru olduğu için ötekilere sıra gelmez.",
    "en": "return ends the function on the spot. The first condition is true, so the others are never reached."
   }
  },
  {
   "id": "i-fn-prime",
   "topic": "functions",
   "kind": "reason",
   "code": "int test(int n) {\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}",
   "question": {
    "tr": "Fonksiyon n için ne söyler? (n 2 veya daha büyük)",
    "en": "What does the function say about n? (n is 2 or more)"
   },
   "options": [
    {
     "tr": "n'nin kaç böleni var",
     "en": "How many divisors n has"
    },
    {
     "tr": "n çift mi",
     "en": "Whether n is even"
    },
    {
     "tr": "n asal mı",
     "en": "Whether n is prime"
    },
    {
     "tr": "n tek mi",
     "en": "Whether n is odd"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "2'den n - 1'e kadar bir bölen bulunursa 0 döner. Hiç bulunmazsa sayı asaldır.",
    "en": "If any divisor turns up between 2 and n - 1 it returns 0. If none does, the number is prime."
   }
  },
  {
   "id": "i-fn-mystery-abs",
   "topic": "functions",
   "kind": "reason",
   "code": "int f(int n) {\n    if (n < 0) return -n;\n    return n;\n}",
   "question": {
    "tr": "f(n) neyi verir?",
    "en": "What does f(n) return?"
   },
   "options": [
    {
     "tr": "n'nin mutlak değerini",
     "en": "The absolute value of n"
    },
    {
     "tr": "n'nin negatifini",
     "en": "The negative of n"
    },
    {
     "tr": "n'nin karesini",
     "en": "The square of n"
    },
    {
     "tr": "Her zaman 0 veya 1",
     "en": "Always 0 or 1"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Negatifse işareti çevrilir, değilse olduğu gibi kalır. Yani sayının sıfıra uzaklığı.",
    "en": "A negative number gets its sign flipped and others stay as they are. That is the distance from zero."
   }
  },
  {
   "id": "i-fn-clamp",
   "topic": "functions",
   "kind": "reason",
   "code": "int volume(int v) {\n    if (v < 0) return 0;\n    if (v > 100) return 100;\n    return v;\n}",
   "question": {
    "tr": "volume(130) ne döndürür?",
    "en": "What does volume(130) return?"
   },
   "options": [
    "0",
    "130",
    "100",
    "30"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Değer 0 ile 100 arasına sıkıştırılır. Ses düğmesini ne kadar çevirirsen çevir 100'ü geçmez.",
    "en": "The value is squeezed between 0 and 100. Turn the knob as far as you like, it never passes 100."
   }
  },
  {
   "id": "i-fn-power",
   "topic": "functions",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint power(int base, int exp) {\n    int result = ___;\n    for (int i = 0; i < exp; i++) {\n        result *= base;\n    }\n    return result;\n}\n\nint main() {\n    printf(\"%d\", power(2, 5));\n    return 0;\n}",
   "question": {
    "tr": "2'nin 5. kuvvetini (32) hesaplamak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to compute 2 to the power 5 (32)?"
   },
   "options": [
    "exp",
    "base",
    "0",
    "1"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Çarpmada başlangıç değeri 1'dir. 0 ile başlarsan sonuç hep 0 kalır, base ile başlarsan bir fazla çarpmış olursun.",
    "en": "A running product starts at 1. Start at 0 and it stays 0, start at base and you multiply once too often."
   }
  },
  {
   "id": "i-fn-static",
   "topic": "scope",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid hit() {\n    static int count = 0;\n    count++;\n    printf(\"%d\", count);\n}\n\nint main() {\n    hit();\n    hit();\n    hit();\n    return 0;\n}",
   "old": "intermediate:18",
   "options": [
    "012",
    "333",
    "111",
    "123"
   ],
   "answer": 3,
   "explanation": {
    "tr": "static değişken fonksiyon bitince silinmez, bir sonraki çağrıda kaldığı yerden devam eder.",
    "en": "A static variable survives the end of the function and picks up where it left off on the next call."
   }
  },
  {
   "id": "i-fn-local",
   "topic": "scope",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid hit() {\n    int count = 0;\n    count++;\n    printf(\"%d\", count);\n}\n\nint main() {\n    hit();\n    hit();\n    hit();\n    return 0;\n}",
   "options": [
    "111",
    "123",
    "012",
    "000"
   ],
   "answer": 0,
   "explanation": {
    "tr": "count her çağrıda yeniden doğar ve 0'dan başlar. Hatırlaması için static olması gerekirdi.",
    "en": "count is born again on every call and starts at 0. To remember, it would have to be static."
   }
  },
  {
   "id": "i-scope-shadow",
   "topic": "scope",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    {\n        int x = 10;\n        x++;\n    }\n    printf(\"%d\", x);\n    return 0;\n}",
   "old": "beginner:26",
   "options": [
    "6",
    "10",
    "11",
    "5"
   ],
   "answer": 3,
   "explanation": {
    "tr": "İçerideki x, aynı adlı başka bir değişkendir ve süslü parantez kapanınca yok olur.",
    "en": "The inner x is a different variable with the same name and it disappears when the brace closes."
   }
  },
  {
   "id": "i-scope-global",
   "topic": "scope",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint total = 0;\n\nvoid earn(int n) {\n    total += n;\n}\n\nint main() {\n    earn(10);\n    earn(5);\n    printf(\"%d\", total);\n    return 0;\n}",
   "options": [
    "0",
    "10",
    "15",
    "5"
   ],
   "answer": 2,
   "explanation": {
    "tr": "total fonksiyonların dışında tanımlı olduğu için herkes aynı değişkeni görür.",
    "en": "total is defined outside the functions, so everyone shares the same variable."
   }
  },
  {
   "id": "i-scope-who",
   "topic": "scope",
   "kind": "reason",
   "code": "#include <stdio.h>\n\nint a = 1;\n\nvoid g() { printf(\"%d\", a); }\n\nvoid f() {\n    int a = 2;\n    g();\n}\n\nint main() {\n    f();\n    return 0;\n}",
   "question": {
    "tr": "g() neden 1 yazar?",
    "en": "Why does g() print 1?"
   },
   "old": "expert:26",
   "options": [
    {
     "tr": "a sabit bir değerdir",
     "en": "a is a constant"
    },
    {
     "tr": "g, f'den önce çalışır",
     "en": "g runs before f"
    },
    {
     "tr": "g yalnızca dıştaki a'yı görür",
     "en": "g only sees the outer a"
    },
    {
     "tr": "f'deki a hiç oluşmaz",
     "en": "the a in f is never created"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Bir fonksiyon, onu çağıranın yerel değişkenlerini göremez. g yazıldığı yerden bakar ve dıştaki a'yı bulur.",
    "en": "A function cannot see its caller's local variables. g looks from where it was written and finds the outer a."
   }
  },
  {
   "id": "i-loop-pairs",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 0;\n    for (int i = 0; i < 4; i++) {\n        for (int j = i + 1; j < 4; j++) {\n            n++;\n        }\n    }\n    printf(\"%d\", n);\n    return 0;\n}",
   "options": [
    "16",
    "6",
    "12",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "4 kişi birbiriyle birer kez tokalaşırsa kaç tokalaşma olur sorusu: 3 + 2 + 1 = 6.",
    "en": "Four people each shake hands once with everyone else: 3 + 2 + 1 = 6 handshakes."
   }
  },
  {
   "id": "i-loop-digit-sum",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 482;\n    int sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "options": [
    "284",
    "12",
    "14",
    "482"
   ],
   "answer": 2,
   "explanation": {
    "tr": "% 10 son basamağı alır, / 10 onu siler. 2 + 8 + 4 = 14.",
    "en": "% 10 grabs the last digit and / 10 removes it. 2 + 8 + 4 = 14."
   }
  },
  {
   "id": "i-loop-reverse",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 123;\n    int r = 0;\n    while (n > 0) {\n        r = r * 10 + n % 10;\n        n /= 10;\n    }\n    printf(\"%d\", r);\n    return 0;\n}",
   "options": [
    "3210",
    "321",
    "123",
    "6"
   ],
   "answer": 1,
   "explanation": {
    "tr": "r sırayla 3, 32, 321 olur. Her turda sola bir basamak yer açılır, son basamak oraya konur.",
    "en": "r becomes 3, 32, 321. Each round makes room for one digit and drops the last digit in."
   }
  },
  {
   "id": "i-loop-two-ends",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int left = 0, right = 9;\n    int steps = 0;\n    while (left < right) {\n        left++;\n        right -= 2;\n        steps++;\n    }\n    printf(\"%d\", steps);\n    return 0;\n}",
   "options": [
    "4",
    "5",
    "9",
    "3"
   ],
   "answer": 3,
   "explanation": {
    "tr": "(1,7), (2,5), (3,3). Üçüncü adımda buluşurlar ve döngü biter.",
    "en": "(1,7), (2,5), (3,3). They meet at the third step and the loop ends."
   }
  },
  {
   "id": "i-loop-while-post",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int i = 3;\n    while (i--) {\n        printf(\"%d\", i);\n    }\n    return 0;\n}",
   "old": "beginner:8",
   "options": [
    "210",
    "321",
    "21",
    "3210"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Koşulda eski değer kontrol edilir, içeride azalmış değer yazılır. i 1 iken koşul doğrudur ve 0 yazılır.",
    "en": "The condition checks the old value and the body prints the reduced one. When i is 1 the check passes and 0 is printed."
   }
  },
  {
   "id": "i-loop-inner-break",
   "topic": "loops",
   "kind": "reason",
   "code": "for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) break;\n        printf(\"*\");\n    }\n}",
   "question": {
    "tr": "break hangi döngüyü bitirir?",
    "en": "Which loop does break end?"
   },
   "options": [
    {
     "tr": "Yalnızca dıştaki döngüyü",
     "en": "Only the outer loop"
    },
    {
     "tr": "Bütün programı",
     "en": "The whole program"
    },
    {
     "tr": "İki döngüyü birden",
     "en": "Both loops"
    },
    {
     "tr": "Yalnızca içteki döngüyü",
     "en": "Only the inner loop"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "break en yakın döngüden çıkarır. Dış döngü 3 kez dönmeye devam eder ve toplam 3 yıldız yazılır.",
    "en": "break leaves the nearest loop. The outer loop still runs 3 times, so 3 stars are printed."
   }
  },
  {
   "id": "i-loop-times-table",
   "topic": "loops",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        printf(\"%d \", ___);\n    }\n    return 0;\n}",
   "question": {
    "tr": "7 çarpım tablosunun ilk üçünü (7 14 21) yazması için boşluğa ne gelmeli?",
    "en": "What goes in the blank to print the first three multiples of 7 (7 14 21)?"
   },
   "options": [
    "i % 7",
    "i * 7",
    "7",
    "i + 7"
   ],
   "answer": 1,
   "explanation": {
    "tr": "i sırayla 1, 2, 3 olur ve her biri 7 ile çarpılır.",
    "en": "i goes 1, 2, 3 and each one is multiplied by 7."
   }
  },
  {
   "id": "i-cond-fall",
   "topic": "conditions",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int level = 2;\n    int gold = 0;\n    switch (level) {\n        case 3: gold += 100;\n        case 2: gold += 50;\n        case 1: gold += 10;\n    }\n    printf(\"%d\", gold);\n    return 0;\n}",
   "old": "beginner:9",
   "options": [
    "10",
    "60",
    "50",
    "160"
   ],
   "answer": 1,
   "explanation": {
    "tr": "break olmadığı için case 2'den girip aşağı akar: 50 + 10. Burada bilerek yapılmış, üst seviye alt seviyelerin ödülünü de alıyor.",
    "en": "There is no break, so it enters at case 2 and falls down: 50 + 10. Here it is on purpose: higher levels also get the lower rewards."
   }
  },
  {
   "id": "i-op-short",
   "topic": "operators",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 0;\n    int b = 5;\n    if (a && ++b) {\n        printf(\"X\");\n    }\n    printf(\"%d\", b);\n    return 0;\n}",
   "old": "beginner:6",
   "options": [
    "X6",
    "6",
    "5",
    "X5"
   ],
   "answer": 2,
   "explanation": {
    "tr": "a yanlış olunca sonuç belli olur ve && sağ tarafa hiç bakmaz. ++b çalışmaz.",
    "en": "Once a is false the answer is settled and && never looks at the right side. ++b does not run."
   }
  },
  {
   "id": "i-op-guard",
   "topic": "operators",
   "kind": "reason",
   "code": "if (n != 0 && total / n > 10) {\n    printf(\"OK\");\n}",
   "question": {
    "tr": "n != 0 kontrolü neden başa yazılmış?",
    "en": "Why is the n != 0 check written first?"
   },
   "options": [
    {
     "tr": "n 0 iken bölme yapılmasın diye",
     "en": "So the division is skipped when n is 0"
    },
    {
     "tr": "Kod daha kısa olsun diye",
     "en": "To make the code shorter"
    },
    {
     "tr": "total sıfırlanmasın diye",
     "en": "So total is not reset"
    },
    {
     "tr": "Sıranın bir önemi yok",
     "en": "The order does not matter"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "&& soldan sağa çalışır ve sol yanlışsa durur. Bu sıra sıfıra bölmeyi engeller, ters yazılsa program çökerdi.",
    "en": "&& works left to right and stops when the left is false. This order prevents division by zero, and reversing it would crash."
   }
  },
  {
   "id": "i-op-range",
   "topic": "operators",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 10;\n    if (___) {\n        printf(\"IN\");\n    } else {\n        printf(\"OUT\");\n    }\n    return 0;\n}",
   "question": {
    "tr": "x, 1 ile 5 arasındaysa IN yazmalı. x 10 olduğuna göre ekrana OUT gelmesi için boşluğa ne yazılmalı?",
    "en": "It should print IN when x is between 1 and 5. With x at 10 it must print OUT. What goes in the blank?"
   },
   "old": "advanced:13",
   "options": [
    "1 < x < 5",
    "1 < x && x < 5",
    "1 < x || x < 5",
    "1 < x"
   ],
   "answer": 1,
   "explanation": {
    "tr": "İki koşul da tutmalı, bu yüzden && gerekir. 1 < x < 5 matematikteki gibi okunmaz: önce 1 < 10 hesaplanır ve 1 çıkar, sonra 1 < 5 doğru olur. Yeni derleyicilerin bir kısmı bu yazımı hata sayar.",
    "en": "Both conditions must hold, so it needs &&. 1 < x < 5 does not read like maths: 1 < 10 gives 1 first and then 1 < 5 is true. Some newer compilers reject it as an error."
   }
  },
  {
   "id": "i-struct-sum",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Item {\n    int price;\n    int count;\n};\n\nint main() {\n    struct Item tea = {15, 4};\n    printf(\"%d\", tea.price * tea.count);\n    return 0;\n}",
   "old": "beginner:39",
   "options": [
    "15",
    "60",
    "19",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "struct, birbiriyle ilgili bilgileri tek pakette toplar. 15 liralık çaydan 4 tane: 60.",
    "en": "A struct keeps related facts in one package. Four teas at 15 each make 60."
   }
  },
  {
   "id": "i-struct-copy",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Point { int x; int y; };\n\nint main() {\n    struct Point p = {10, 20};\n    struct Point q = p;\n    q.x = 99;\n    printf(\"%d %d\", p.x, q.x);\n    return 0;\n}",
   "old": "advanced:23",
   "options": [
    "10 99",
    "99 99",
    "99 10",
    "10 10"
   ],
   "answer": 0,
   "explanation": {
    "tr": "q = p bütün paketi kopyalar. Kopyadaki değişiklik asıl pakete dokunmaz.",
    "en": "q = p copies the whole package. Changing the copy leaves the original alone."
   }
  },
  {
   "id": "i-logic-second",
   "topic": "logic",
   "kind": "reason",
   "code": "int first = a[0], second = -1;\nfor (int i = 1; i < 3; i++) {\n    if (a[i] > first) {\n        second = first;\n        first = a[i];\n    }\n}",
   "question": {
    "tr": "Hangi dizi için second doğru sonucu (ikinci en büyük) verMEZ?",
    "en": "For which array does second NOT give the second largest value?"
   },
   "options": [
    "{1, 5, 9}",
    "{5, 1, 9}",
    "{2, 3, 4}",
    "{9, 5, 7}"
   ],
   "answer": 3,
   "explanation": {
    "tr": "En büyük baştaysa koşul hiç doğru olmaz ve second -1 kalır. Eksik olan, first'ten küçük ama second'dan büyük sayıları yakalayan bir else if.",
    "en": "If the largest comes first the condition is never true and second stays -1. What is missing is an else if for values between second and first."
   }
  },
  {
   "id": "i-logic-password",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int secret = 742;\n    int tries[] = {111, 742, 555, 742};\n    int used = 0;\n    for (int i = 0; i < 4; i++) {\n        used++;\n        if (tries[i] == secret) break;\n    }\n    printf(\"%d\", used);\n    return 0;\n}",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "İkinci denemede şifre tutar ve break ile çıkılır.",
    "en": "The second try matches and break leaves the loop."
   }
  },
  {
   "id": "i-logic-lock",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int wrong = 0;\n    for (int i = 0; i < 3; i++) {\n        wrong++;\n        if (___) {\n            printf(\"LOCKED\");\n        }\n    }\n    return 0;\n}",
   "question": {
    "tr": "Üç yanlış denemeden sonra hesap kilitlenmeli (LOCKED). Boşluğa ne gelmeli?",
    "en": "The account must lock after three wrong tries (LOCKED). What goes in the blank?"
   },
   "options": [
    "wrong > 3",
    "wrong >= 2",
    "wrong == 3",
    "i == 3"
   ],
   "answer": 2,
   "explanation": {
    "tr": "wrong sırayla 1, 2, 3 olur ve kilit üçüncüde devreye girer. >= 2 iki kez yazardı, i ise 3'e hiç ulaşmaz.",
    "en": "wrong goes 1, 2, 3 and the lock kicks in on the third. >= 2 would print twice, and i never reaches 3."
   }
  },
  {
   "id": "i-logic-gcd-table",
   "topic": "logic",
   "kind": "reason",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 12, b = 18;\n    int d = a;\n    while (a % d != 0 || b % d != 0) {\n        d--;\n    }\n    printf(\"%d\", d);\n    return 0;\n}",
   "question": {
    "tr": "Kod ekrana ne yazar?",
    "en": "What does the code print?"
   },
   "options": [
    "2",
    "12",
    "6",
    "36"
   ],
   "answer": 2,
   "explanation": {
    "tr": "d 12'den aşağı iner ve ikisini de bölen ilk sayıda durur. Bu, en büyük ortak bölendir.",
    "en": "d walks down from 12 and stops at the first number that divides both. That is the greatest common divisor."
   }
  },
  {
   "id": "i-logic-streak",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int days[] = {1, 1, 0, 1, 1, 1, 0};\n    int now = 0, best = 0;\n    for (int i = 0; i < 7; i++) {\n        if (days[i]) now++;\n        else now = 0;\n        if (now > best) best = now;\n    }\n    printf(\"%d\", best);\n    return 0;\n}",
   "options": [
    "0",
    "5",
    "2",
    "3"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Gün kaçırılınca sayaç sıfırlanır, en iyi seri best içinde kalır. En uzun kesintisiz seri 3 gün.",
    "en": "Missing a day resets the counter while best keeps the record. The longest unbroken run is 3 days."
   }
  },
  {
   "id": "i-logic-early-return",
   "topic": "logic",
   "kind": "reason",
   "code": "int find(int *a, int n, int key) {\n    for (int i = 0; i < n; i++) {\n        if (a[i] == key) return i;\n        else return -1;\n    }\n    return -1;\n}",
   "question": {
    "tr": "Fonksiyon aranan sayı yoksa -1 vermeli. Hata nerede?",
    "en": "The function should give -1 when the key is missing. What is wrong?"
   },
   "options": [
    {
     "tr": "Döngü bir eleman fazla dönüyor",
     "en": "The loop runs one element too far"
    },
    {
     "tr": "-1 yerine 0 döndürmesi gerekiyor",
     "en": "It should return 0 instead of -1"
    },
    {
     "tr": "Bulunca değil, bulamayınca devam ediyor",
     "en": "It continues only when it finds nothing"
    },
    {
     "tr": "Yalnızca ilk elemana bakıp çıkıyor",
     "en": "It leaves after checking the first element"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "else return -1 daha ilk turda fonksiyonu bitirir. \"Yok\" diyebilmek için bütün elemanlara bakmış olmak gerekir.",
    "en": "else return -1 ends the function in the very first round. You can only say \"not here\" after looking at every element."
   }
  }
 ],
 "advanced": [
  {
   "id": "a-ptr-write",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 10;\n    int *p = &a;\n    *p = 25;\n    printf(\"%d\", a);\n    return 0;\n}",
   "old": "beginner:12",
   "options": [
    "35",
    "10",
    "0",
    "25"
   ],
   "answer": 3,
   "explanation": {
    "tr": "p, a'nın adresini tutar. *p = 25 demek \"o adresteki kutuya 25 koy\" demektir, o kutu da a'dır.",
    "en": "p holds the address of a. *p = 25 means \"put 25 in the box at that address\", and that box is a."
   }
  },
  {
   "id": "a-ptr-alias",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    int *p = &x;\n    int *q = p;\n    *q = 15;\n    printf(\"%d\", *p);\n    return 0;\n}",
   "old": "advanced:18",
   "options": [
    "15",
    "20",
    "0",
    "5"
   ],
   "answer": 0,
   "explanation": {
    "tr": "p ve q aynı adresi gösterir. Birinden yapılan değişikliği öteki de görür, çünkü ortada tek bir x var.",
    "en": "p and q point at the same address. A change through one is seen through the other because there is only one x."
   }
  },
  {
   "id": "a-ptr-retarget",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 1, b = 2;\n    int *p = &a;\n    p = &b;\n    *p = 9;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "options": [
    "1 2",
    "9 2",
    "9 9",
    "1 9"
   ],
   "answer": 3,
   "explanation": {
    "tr": "p = &b işaretçinin yönünü değiştirir. Sonraki yazma b'ye gider, a olduğu gibi kalır.",
    "en": "p = &b changes where the pointer aims. The next write goes to b and a stays as it was."
   }
  },
  {
   "id": "a-ptr-value-copy",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 1, b = 2;\n    int *p = &a, *q = &b;\n    *p = *q;\n    b = 7;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "options": [
    "2 2",
    "2 7",
    "1 7",
    "7 7"
   ],
   "answer": 1,
   "explanation": {
    "tr": "*p = *q adresi değil değeri kopyalar, a 2 olur. İşaretçiler hâlâ farklı kutuları gösterdiği için b'nin 7 olması a'yı etkilemez.",
    "en": "*p = *q copies the value, so a becomes 2. The pointers still aim at different boxes, so b turning 7 does not affect a."
   }
  },
  {
   "id": "a-ptr-swap",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int temp = *x;\n    *x = *y;\n    *y = temp;\n}\n\nint main() {\n    int a = 10, b = 20;\n    swap(&a, &b);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
   "old": "intermediate:21",
   "options": [
    "20 10",
    "10 20",
    "10 10",
    "20 20"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Fonksiyona adresler verildiği için asıl değişkenlere ulaşır ve onları takas eder.",
    "en": "The function receives addresses, so it reaches the real variables and swaps them."
   }
  },
  {
   "id": "a-ptr-call",
   "topic": "pointers",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nvoid bonus(int *s) {\n    *s += 5;\n}\n\nint main() {\n    int score = 10;\n    ___;\n    printf(\"%d\", score);\n    return 0;\n}",
   "question": {
    "tr": "Puanın 15 olması için fonksiyon nasıl çağrılmalı?",
    "en": "How should the function be called so the score becomes 15?"
   },
   "options": [
    "bonus(score)",
    "bonus(&score)",
    "bonus(*score)",
    "*bonus(score)"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Fonksiyon bir adres bekliyor. & işareti \"değişkenin adresi\" demektir.",
    "en": "The function expects an address and & means \"the address of the variable\"."
   }
  },
  {
   "id": "a-ptr-why",
   "topic": "pointers",
   "kind": "reason",
   "code": "void swap(int x, int y) {\n    int t = x;\n    x = y;\n    y = t;\n}",
   "question": {
    "tr": "Bu fonksiyon neden işe yaramaz?",
    "en": "Why does this function not work?"
   },
   "options": [
    {
     "tr": "t değişkeni gereksizdir",
     "en": "The t variable is not needed"
    },
    {
     "tr": "Yalnızca kopyaları takas eder",
     "en": "It only swaps copies"
    },
    {
     "tr": "x ve y aynı kutudadır",
     "en": "x and y share one box"
    },
    {
     "tr": "Bir şey döndürmesi yasaktır",
     "en": "It is not allowed to return"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "x ve y, çağıranın değişkenlerinin kopyasıdır. Takas kopyalar üzerinde olur ve fonksiyon bitince kaybolur. Çözüm adres göndermek.",
    "en": "x and y are copies of the caller's variables. The swap happens on the copies and vanishes when the function ends. Passing addresses fixes it."
   }
  },
  {
   "id": "a-ptr-step",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30};\n    int *p = a;\n    p++;\n    printf(\"%d\", *p);\n    return 0;\n}",
   "options": [
    "20",
    "30",
    "11",
    "10"
   ],
   "answer": 0,
   "explanation": {
    "tr": "p++ bir bayt değil, bir eleman ileri gider. Artık ikinci elemanı gösterir.",
    "en": "p++ moves by one element, not by one byte. It now points at the second one."
   }
  },
  {
   "id": "a-ptr-paren",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30};\n    int *p = a;\n    (*p)++;\n    printf(\"%d %d\", a[0], *p);\n    return 0;\n}",
   "old": "intermediate:1",
   "options": [
    "10 20",
    "20 20",
    "11 11",
    "11 20"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Parantez önce kutuyu açtırır, sonra içindeki sayıyı artırır. İşaretçi yerinden oynamaz.",
    "en": "The parentheses open the box first and then bump the number inside. The pointer itself does not move."
   }
  },
  {
   "id": "a-ptr-index",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = &a[2];\n    printf(\"%d %d\", p[1], *(p - 1));\n    return 0;\n}",
   "old": "intermediate:5",
   "options": [
    "40 10",
    "20 40",
    "30 10",
    "40 20"
   ],
   "answer": 3,
   "explanation": {
    "tr": "p artık 30'u gösteriyor. p[1] bir sonraki (40), p - 1 bir önceki (20) elemandır.",
    "en": "p points at 30. p[1] is the next element (40) and p - 1 is the one before (20)."
   }
  },
  {
   "id": "a-ptr-distance",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[5] = {1, 2, 3, 4, 5};\n    int *p = &a[4];\n    int *q = &a[1];\n    printf(\"%d\", (int)(p - q));\n    return 0;\n}",
   "old": "intermediate:3",
   "options": [
    "4",
    "5",
    "3",
    "12"
   ],
   "answer": 2,
   "explanation": {
    "tr": "İki işaretçinin farkı aradaki eleman sayısıdır: 4 - 1 = 3.",
    "en": "The difference of two pointers is the number of elements between them: 4 - 1 = 3."
   }
  },
  {
   "id": "a-ptr-walk",
   "topic": "pointers",
   "kind": "reason",
   "code": "int mystery(char *s) {\n    char *p = s;\n    while (*p) p++;\n    return p - s;\n}",
   "question": {
    "tr": "Fonksiyon neyi hesaplar?",
    "en": "What does the function compute?"
   },
   "options": [
    {
     "tr": "Boşluk sayısını",
     "en": "The number of spaces"
    },
    {
     "tr": "Harflerin toplamını",
     "en": "The sum of the letters"
    },
    {
     "tr": "String'in uzunluğunu",
     "en": "The length of the string"
    },
    {
     "tr": "Son harfin kodunu",
     "en": "The code of the last letter"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "p, bitiş işaretine kadar yürür. Başlangıçtan ne kadar uzaklaştığı string'in uzunluğudur. strlen de özünde budur.",
    "en": "p walks until the end marker. How far it got from the start is the length. strlen is the same idea."
   }
  },
  {
   "id": "a-ptr-null",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int *p = NULL;\n    if (p && *p > 0) {\n        printf(\"YES\");\n    } else {\n        printf(\"NO\");\n    }\n    return 0;\n}",
   "old": "intermediate:34",
   "options": [
    "YES",
    "NO",
    "NULL",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "p boş olduğu için && sağ tarafa hiç bakmaz ve *p okunmaz. Bu kontrol çökmeyi önler.",
    "en": "p is empty, so && never looks at the right side and *p is not read. This check prevents a crash."
   }
  },
  {
   "id": "a-ptr-double",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid move(int **pp, int *target) {\n    *pp = target;\n}\n\nint main() {\n    int x = 1, y = 2;\n    int *p = &x;\n    move(&p, &y);\n    *p = 9;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
   "old": "advanced:11",
   "options": [
    "9 9",
    "1 9",
    "1 2",
    "9 2"
   ],
   "answer": 1,
   "explanation": {
    "tr": "p'nin kendisini değiştirmek için p'nin adresi gerekir. Fonksiyondan sonra p, y'yi gösterir ve 9 oraya yazılır.",
    "en": "To change p itself you need the address of p. After the call p aims at y, so 9 is written there."
   }
  },
  {
   "id": "a-ptr-local-copy",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid move(int *p, int *target) {\n    p = target;\n}\n\nint main() {\n    int x = 1, y = 2;\n    int *p = &x;\n    move(p, &y);\n    *p = 9;\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
   "old": "advanced:10",
   "options": [
    "9 2",
    "1 2",
    "1 9",
    "9 9"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Fonksiyon işaretçinin kopyasını alır ve kopyayı döndürür. Dışarıdaki p hâlâ x'i gösterir.",
    "en": "The function gets a copy of the pointer and re-aims the copy. The p outside still points at x."
   }
  },
  {
   "id": "a-ptr-sum",
   "topic": "pointers",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30};\n    int sum = 0;\n    for (int *p = a; p < a + 3; p++) {\n        sum += ___;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "question": {
    "tr": "Dizinin toplamını (60) bulmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to sum the array (60)?"
   },
   "options": [
    "(p - a)",
    "p[0] / 2",
    "a[0]",
    "*p"
   ],
   "answer": 3,
   "explanation": {
    "tr": "p adrestir, *p o adresteki sayıdır. Toplanması gereken sayının kendisi.",
    "en": "p is an address and *p is the number stored there. The number is what we want to add."
   }
  },
  {
   "id": "a-ptr-func",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint main() {\n    int (*op)(int, int) = add;\n    int r = op(2, 3);\n    op = mul;\n    printf(\"%d %d\", r, op(2, 3));\n    return 0;\n}",
   "old": "intermediate:20",
   "options": [
    "6 5",
    "5 6",
    "6 6",
    "5 5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "op bir fonksiyonu gösterir. Hangi fonksiyonu gösteriyorsa çağrı ona gider. Hesap makinesi tuşları gibi.",
    "en": "op points at a function and the call goes wherever it aims, like the operation keys on a calculator."
   }
  },
  {
   "id": "a-mem-basic",
   "topic": "memory",
   "kind": "output",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *box = malloc(sizeof(int));\n    if (box == NULL) return 1;\n    *box = 42;\n    int copy = *box;\n    free(box);\n    printf(\"%d\", copy);\n    return 0;\n}",
   "options": [
    "0",
    "24",
    "42",
    "4"
   ],
   "answer": 2,
   "explanation": {
    "tr": "malloc yer kiralar, free yeri geri verir. copy ayrı bir değişken olduğu için kira bitse de 42'yi tutar.",
    "en": "malloc rents space and free gives it back. copy is its own variable, so it keeps 42 after the lease ends."
   }
  },
  {
   "id": "a-mem-size",
   "topic": "memory",
   "kind": "reason",
   "code": "int *a = /* ? */;",
   "question": {
    "tr": "5 tamsayılık yer ayırmanın doğru yolu hangisi?",
    "en": "Which one reserves room for 5 ints?"
   },
   "options": [
    "malloc(5 + sizeof(int))",
    "malloc(sizeof(5))",
    "malloc(5)",
    "malloc(5 * sizeof(int))"
   ],
   "answer": 3,
   "explanation": {
    "tr": "malloc eleman sayısı değil bayt sayısı ister. Bir int genelde 4 bayt olduğu için 5 tanesi 20 bayt tutar.",
    "en": "malloc wants bytes, not a number of elements. An int is usually 4 bytes, so five of them take 20."
   }
  },
  {
   "id": "a-mem-leak",
   "topic": "memory",
   "kind": "reason",
   "code": "void greet() {\n    char *text = malloc(100);\n    strcpy(text, \"hello\");\n    puts(text);\n}",
   "question": {
    "tr": "Bu fonksiyon 1000 kez çağrılırsa ne olur?",
    "en": "What happens if this function is called 1000 times?"
   },
   "options": [
    {
     "tr": "Bellek fonksiyon bitince kendiliğinden döner",
     "en": "Memory returns by itself when it ends"
    },
    {
     "tr": "İkinci çağrıda program derlenmez",
     "en": "The second call does not compile"
    },
    {
     "tr": "text her seferinde aynı yeri kullanır",
     "en": "text uses the same spot every time"
    },
    {
     "tr": "Ayrılan bellek birikir, hiç geri verilmez",
     "en": "Memory piles up and is never returned"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Her çağrı 100 bayt ayırır ama free yok. Fonksiyon bitince adres unutulur, yer kiralı kalır. Buna bellek sızıntısı denir.",
    "en": "Each call reserves 100 bytes and never calls free. The address is forgotten when the function ends but the space stays rented. This is a memory leak."
   }
  },
  {
   "id": "a-mem-owner",
   "topic": "memory",
   "kind": "reason",
   "code": "int *p = malloc(sizeof(int));\n// 1: free(p);\n// 2: printf(\"%d\", *p);\n// 3: *p = 5;",
   "question": {
    "tr": "Hangi satır sırası güvenlidir?",
    "en": "Which order of lines is safe?"
   },
   "options": [
    "3, 2, 1",
    "3, 1, 2",
    "2, 3, 1",
    "1, 3, 2"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Önce doldur, sonra kullan, en son geri ver. Geri verilen ya da henüz doldurulmamış bir kutudan okumak hatadır.",
    "en": "Fill it, use it, then give it back. Reading a box that was returned or never filled is a bug."
   }
  },
  {
   "id": "a-mem-list",
   "topic": "memory",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Node {\n    int value;\n    struct Node *next;\n};\n\nint main() {\n    struct Node c = {3, NULL};\n    struct Node b = {2, &c};\n    struct Node a = {1, &b};\n    int sum = 0;\n    for (struct Node *p = &a; p != NULL; p = p->next) {\n        sum = sum * 10 + p->value;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}",
   "old": "intermediate:23",
   "options": [
    "123",
    "1",
    "321",
    "6"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Bağlı liste define avına benzer: her düğüm sonrakinin yerini söyler. Sırayla 1, 12, 123 olur.",
    "en": "A linked list is like a treasure hunt where each node tells you where the next one is. The value becomes 1, 12, 123."
   }
  },
  {
   "id": "a-mem-list-skip",
   "topic": "memory",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nstruct Node {\n    int value;\n    struct Node *next;\n};\n\nint main() {\n    struct Node c = {3, NULL};\n    struct Node b = {2, &c};\n    struct Node a = {1, &b};\n    a.next = ___;\n    for (struct Node *p = &a; p != NULL; p = p->next) {\n        printf(\"%d\", p->value);\n    }\n    return 0;\n}",
   "question": {
    "tr": "Ortadaki düğümü listeden çıkarıp 13 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to remove the middle node and print 13?"
   },
   "options": [
    "c.next",
    "NULL",
    "b.next",
    "&b"
   ],
   "answer": 2,
   "explanation": {
    "tr": "a artık b'yi atlayıp b'nin gösterdiği yere, yani c'ye bağlanır. Zincirden halka çıkarmak bu kadar basittir.",
    "en": "a skips b and links to where b was pointing, which is c. Taking a link out of a chain is that simple."
   }
  },
  {
   "id": "a-mem-list-push",
   "topic": "memory",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nstruct Node {\n    int value;\n    struct Node *next;\n};\n\nint main() {\n    struct Node b = {2, NULL};\n    struct Node a = {1, &b};\n    struct Node *head = &a;\n    struct Node fresh = {0, NULL};\n    fresh.next = ___;\n    head = &fresh;\n    for (struct Node *p = head; p != NULL; p = p->next) {\n        printf(\"%d\", p->value);\n    }\n    return 0;\n}",
   "question": {
    "tr": "Yeni düğümü listenin başına ekleyip 012 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to put the new node at the front and print 012?"
   },
   "options": [
    "NULL",
    "head->next",
    "&b",
    "head"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Yeni düğüm önce eski başı gösterir, sonra head yeni düğüme çevrilir. Sıra ters olsaydı eski liste kaybolurdu.",
    "en": "The new node first points at the old head and then head moves to it. The other order would lose the old list."
   }
  },
  {
   "id": "a-struct-ptr",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Player { int hp; int level; };\n\nvoid hurt(struct Player *p, int damage) {\n    p->hp -= damage;\n}\n\nint main() {\n    struct Player hero = {100, 1};\n    hurt(&hero, 30);\n    printf(\"%d\", hero.hp);\n    return 0;\n}",
   "options": [
    "100",
    "30",
    "70",
    "130"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Adres gönderildiği için asıl oyuncunun canı azalır. p->hp, (*p).hp demenin kısa yoludur.",
    "en": "The address was passed, so the real player loses health. p->hp is short for (*p).hp."
   }
  },
  {
   "id": "a-struct-copy-fn",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Player { int hp; int level; };\n\nvoid hurt(struct Player p, int damage) {\n    p.hp -= damage;\n}\n\nint main() {\n    struct Player hero = {100, 1};\n    hurt(hero, 30);\n    printf(\"%d\", hero.hp);\n    return 0;\n}",
   "options": [
    "70",
    "100",
    "30",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "struct da kopyalanarak gönderilir. Hasarı kopya alır, asıl kahramanın canı 100 kalır.",
    "en": "Structs are passed by copy as well. The copy takes the damage and the real hero stays at 100."
   }
  },
  {
   "id": "a-struct-array",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Student { char *name; int grade; };\n\nint main() {\n    struct Student list[] = {{\"Ali\", 60}, {\"Ece\", 90}, {\"Can\", 75}};\n    int best = 0;\n    for (int i = 1; i < 3; i++) {\n        if (list[i].grade > list[best].grade) best = i;\n    }\n    printf(\"%s\", list[best].name);\n    return 0;\n}",
   "options": [
    "90",
    "Can",
    "Ece",
    "Ali"
   ],
   "answer": 2,
   "explanation": {
    "tr": "best en yüksek notun yerini tutar. Yer bilinince aynı kişinin adına da ulaşılır.",
    "en": "best keeps the position of the highest grade. Once you have the position you can reach that person's name too."
   }
  },
  {
   "id": "a-struct-in-rect",
   "topic": "structs",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nstruct Point { int x, y; };\nstruct Box { int left, top, right, bottom; };\n\nint main() {\n    struct Point p = {3, 4};\n    struct Box b = {0, 0, 10, 5};\n    int inside = p.x >= b.left && p.x <= b.right &&\n                 p.y >= b.top && ___;\n    printf(\"%d\", inside);\n    return 0;\n}",
   "question": {
    "tr": "Nokta kutunun içindeyse 1 yazmalı. Boşluğa ne gelmeli?",
    "en": "It must print 1 when the point is inside the box. What goes in the blank?"
   },
   "options": [
    "p.y <= b.bottom",
    "p.y >= b.bottom",
    "p.y > b.right",
    "p.x == b.bottom"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Dört kenar için dört koşul gerekir, eksik olan alt kenar. Oyunlardaki tıklama ve çarpışma kontrolünün temeli budur.",
    "en": "Four sides need four conditions and the bottom one is missing. Click and collision checks in games start here."
   }
  },
  {
   "id": "a-enum-next",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nenum Light { RED, YELLOW, GREEN };\n\nint main() {\n    enum Light now = GREEN;\n    for (int i = 0; i < 4; i++) {\n        now = (now + 1) % 3;\n    }\n    printf(\"%d\", now);\n    return 0;\n}",
   "old": "intermediate:25",
   "options": [
    "1",
    "6",
    "0",
    "2"
   ],
   "answer": 2,
   "explanation": {
    "tr": "enum isimlere 0, 1, 2 sayılarını verir. GREEN = 2'den başlayıp 4 adım: 0, 1, 2, 0.",
    "en": "enum gives the names 0, 1, 2. Starting at GREEN = 2 and taking 4 steps: 0, 1, 2, 0."
   }
  },
  {
   "id": "a-rec-fact",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}\n\nint main() {\n    printf(\"%d\", f(4));\n    return 0;\n}",
   "old": "expert:35",
   "options": [
    "4",
    "24",
    "10",
    "12"
   ],
   "answer": 1,
   "explanation": {
    "tr": "4 * 3 * 2 * 1 = 24. Her çağrı işi biraz küçültüp kendine devreder, 1'e gelince geri dönülür.",
    "en": "4 * 3 * 2 * 1 = 24. Each call shrinks the job and hands it to itself, then unwinds at 1."
   }
  },
  {
   "id": "a-rec-after",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid walk(int n) {\n    if (n == 0) return;\n    walk(n - 1);\n    printf(\"%d\", n);\n}\n\nint main() {\n    walk(3);\n    return 0;\n}",
   "old": "intermediate:29",
   "options": [
    "0123",
    "123",
    "321",
    "3"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Yazma işi çağrıdan sonra geldiği için önce en dibe inilir, sayılar dönüş yolunda yazılır.",
    "en": "Printing comes after the call, so it dives to the bottom first and writes on the way back."
   }
  },
  {
   "id": "a-rec-before",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid walk(int n) {\n    if (n == 0) return;\n    printf(\"%d\", n);\n    walk(n - 1);\n}\n\nint main() {\n    walk(3);\n    return 0;\n}",
   "options": [
    "3210",
    "333",
    "321",
    "123"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Yazma işi çağrıdan önce geldiği için sayılar inerken yazılır.",
    "en": "Printing comes before the call, so it writes on the way down."
   }
  },
  {
   "id": "a-rec-sum",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint f(int n) {\n    if (n == 0) return 0;\n    return n + f(n - 1);\n}\n\nint main() {\n    printf(\"%d\", f(5));\n    return 0;\n}",
   "options": [
    "10",
    "120",
    "15",
    "5"
   ],
   "answer": 2,
   "explanation": {
    "tr": "5 + 4 + 3 + 2 + 1 + 0 = 15.",
    "en": "5 + 4 + 3 + 2 + 1 + 0 = 15."
   }
  },
  {
   "id": "a-rec-stop",
   "topic": "recursion",
   "kind": "reason",
   "code": "int f(int n) {\n    return n + f(n - 1);\n}",
   "question": {
    "tr": "f(3) çağrılırsa ne olur?",
    "en": "What happens when f(3) is called?"
   },
   "options": [
    {
     "tr": "0 olunca kendisi durur",
     "en": "It stops by itself at 0"
    },
    {
     "tr": "3 döndürür",
     "en": "It returns 3"
    },
    {
     "tr": "Hiç durmadan kendini çağırır",
     "en": "It keeps calling itself"
    },
    {
     "tr": "6 döndürür",
     "en": "It returns 6"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Durma koşulu yok. Bilgisayar 0'da durman gerektiğini tahmin edemez, bellek dolana kadar devam eder.",
    "en": "There is no stopping condition. The computer cannot guess that you wanted to stop at 0 and goes on until memory runs out."
   }
  },
  {
   "id": "a-rec-base",
   "topic": "recursion",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint power(int b, int e) {\n    if (e == 0) return ___;\n    return b * power(b, e - 1);\n}\n\nint main() {\n    printf(\"%d\", power(3, 4));\n    return 0;\n}",
   "question": {
    "tr": "Üs alma fonksiyonunun 3 üssü 4 için 81 vermesi için boşluğa ne gelmeli?",
    "en": "What goes in the blank so 3 to the power 4 gives 81?"
   },
   "options": [
    "1",
    "e",
    "b",
    "0"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Her sayının 0. kuvveti 1'dir. 0 döndürülseydi bütün çarpım 0 olurdu.",
    "en": "Any number to the power 0 is 1. Returning 0 would turn the whole product into 0."
   }
  },
  {
   "id": "a-rec-count",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint digits(int n) {\n    if (n < 10) return 1;\n    return 1 + digits(n / 10);\n}\n\nint main() {\n    printf(\"%d\", digits(90210));\n    return 0;\n}",
   "options": [
    "4",
    "9",
    "5",
    "12"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Her çağrı bir basamak siler ve 1 ekler. Tek basamak kalınca durur.",
    "en": "Each call removes a digit and adds 1. It stops when a single digit is left."
   }
  },
  {
   "id": "a-rec-mystery",
   "topic": "recursion",
   "kind": "reason",
   "code": "int f(int a, int b) {\n    if (b == 0) return 0;\n    return a + f(a, b - 1);\n}",
   "question": {
    "tr": "f(a, b) neyi hesaplar? (b sıfır veya daha büyük)",
    "en": "What does f(a, b) compute? (b is zero or more)"
   },
   "options": [
    {
     "tr": "a eksi b",
     "en": "a minus b"
    },
    {
     "tr": "a çarpı b",
     "en": "a times b"
    },
    {
     "tr": "a üssü b",
     "en": "a to the power b"
    },
    {
     "tr": "a artı b",
     "en": "a plus b"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "a sayısı b kez toplanır. Çarpma işleminin ta kendisi.",
    "en": "a is added b times, which is exactly what multiplication means."
   }
  },
  {
   "id": "a-alg-bubble",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {5, 1, 4, 2};\n    for (int i = 0; i < 3; i++) {\n        if (a[i] > a[i + 1]) {\n            int t = a[i];\n            a[i] = a[i + 1];\n            a[i + 1] = t;\n        }\n    }\n    for (int i = 0; i < 4; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "options": [
    "1245",
    "1425",
    "1452",
    "5142"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Tek turda 5 yan yana takaslarla en sona taşınır, gerisi tam sıralanmaz. Kabarcık sıralama bu turu tekrarlar.",
    "en": "In one pass 5 is carried to the end by neighbour swaps and the rest is not fully sorted. Bubble sort repeats this pass."
   }
  },
  {
   "id": "a-alg-bubble-desc",
   "topic": "algorithms",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {3, 1, 4, 2};\n    for (int k = 0; k < 3; k++) {\n        for (int i = 0; i < 3; i++) {\n            if (a[i] ___ a[i + 1]) {\n                int t = a[i];\n                a[i] = a[i + 1];\n                a[i + 1] = t;\n            }\n        }\n    }\n    for (int i = 0; i < 4; i++) printf(\"%d\", a[i]);\n    return 0;\n}",
   "question": {
    "tr": "Büyükten küçüğe (4321) sıralamak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to sort from large to small (4321)?"
   },
   "options": [
    "==",
    ">",
    "<",
    ">="
   ],
   "answer": 2,
   "explanation": {
    "tr": "Soldaki küçükse yer değiştirir, böylece küçükler sağa kayar. Sıralamanın yönünü tek bir işaret belirler.",
    "en": "If the left one is smaller they swap, so small values drift right. A single sign decides the direction."
   }
  },
  {
   "id": "a-alg-binary-steps",
   "topic": "algorithms",
   "kind": "reason",
   "code": "while (low <= high) {\n    int mid = (low + high) / 2;\n    if (a[mid] == key) return mid;\n    if (a[mid] < key) low = mid + 1;\n    else high = mid - 1;\n}",
   "question": {
    "tr": "Sıralı 1000 kayıtta ikili arama en fazla kaç adım atar?",
    "en": "At most how many steps does binary search take on 1000 sorted records?"
   },
   "options": [
    "10",
    "500",
    "1000",
    "100"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Her adımda kalan kayıtların yarısı elenir: 1000, 500, 250... 10 adımda biter. Telefon rehberini ortadan açmak gibi.",
    "en": "Each step throws away half of what is left: 1000, 500, 250 and so on. It ends within 10 steps, like opening a phone book in the middle."
   }
  },
  {
   "id": "a-alg-binary-need",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int find(int *a, int n, int key);\n// ortadan başlar, her adımda yarısını eler",
   "question": {
    "tr": "İkili arama hangi dizide güvenle çalışır?",
    "en": "On which array does binary search work reliably?"
   },
   "options": [
    "{5, 8, 1, 3}",
    "{8, 1, 5, 3}",
    "{3, 1, 8, 5}",
    "{1, 3, 5, 8}"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Hangi yarının eleneceğine karar verebilmek için dizinin sıralı olması gerekir.",
    "en": "The array must be sorted, otherwise you cannot tell which half to drop."
   }
  },
  {
   "id": "a-alg-gcd",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 48, b = 18;\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    printf(\"%d\", a);\n    return 0;\n}",
   "options": [
    "0",
    "18",
    "6",
    "2"
   ],
   "answer": 2,
   "explanation": {
    "tr": "(48,18), (18,12), (12,6), (6,0). Kalan 0 olunca a en büyük ortak bölendir. Öklid bu yöntemi 2300 yıl önce yazdı.",
    "en": "(48,18), (18,12), (12,6), (6,0). When the remainder is 0, a is the greatest common divisor. Euclid wrote this down about 2300 years ago."
   }
  },
  {
   "id": "a-alg-two-sum",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 3, 4, 6, 9};\n    int i = 0, j = 4;\n    while (a[i] + a[j] != 10) {\n        if (a[i] + a[j] > 10) j--;\n        else i++;\n    }\n    printf(\"%d %d\", a[i], a[j]);\n    return 0;\n}",
   "options": [
    "0 4",
    "3 7",
    "4 6",
    "1 9"
   ],
   "answer": 3,
   "explanation": {
    "tr": "En küçük ve en büyükle başlanır. 1 + 9 zaten 10 olduğu için döngü hiç dönmez. 4 + 6 da 10 eder ama sıra ona gelmez.",
    "en": "It starts with the smallest and the largest. 1 + 9 is already 10, so the loop never runs. 4 + 6 also works but is never reached."
   }
  },
  {
   "id": "a-alg-insert",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int x = a[i];\nint j = i - 1;\nwhile (j >= 0 && a[j] > x) {\n    a[j + 1] = a[j];\n    j--;\n}\na[j + 1] = x;",
   "question": {
    "tr": "Bu parça neyi yapar? (a dizisinin ilk i elemanı sıralı)",
    "en": "What does this piece do? (the first i elements of a are sorted)"
   },
   "options": [
    {
     "tr": "Diziyi ters çevirir",
     "en": "It reverses the array"
    },
    {
     "tr": "x'i dizinin en başına koyar",
     "en": "It puts x at the very front"
    },
    {
     "tr": "x'i sıralı kısımda yerine koyar",
     "en": "It puts x in its place in the sorted part"
    },
    {
     "tr": "x'ten büyükleri siler",
     "en": "It deletes everything above x"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Büyükler birer adım sağa kayar, açılan boşluğa x girer. Elindeki iskambil kâğıtlarını dizmek gibi.",
    "en": "Larger ones step right and x drops into the gap, just like sorting playing cards in your hand."
   }
  },
  {
   "id": "a-alg-prime-limit",
   "topic": "algorithms",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint prime(int n) {\n    for (int i = 2; ___; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}\n\nint main() {\n    printf(\"%d%d\", prime(49), prime(47));\n    return 0;\n}",
   "question": {
    "tr": "Asal kontrolünde gereksiz denemeleri kesmek için hangi koşul yazılır? (49 için 0, 47 için 1 vermeli)",
    "en": "Which condition cuts needless tries in a prime check? (must give 0 for 49 and 1 for 47)"
   },
   "options": [
    "i < 5",
    "i * i <= n",
    "i * i < n",
    "i <= n"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Bir sayının köküne kadar bölen yoksa sonrasında da yoktur. Eşitlik şart, yoksa 49 = 7 * 7 gözden kaçar.",
    "en": "If there is no divisor up to the square root, there is none after it. Equality matters, or 49 = 7 * 7 slips through."
   }
  },
  {
   "id": "a-alg-fib",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a = 0, b = 1;\n    for (int i = 0; i < 6; i++) {\n        int next = a + b;\n        a = b;\n        b = next;\n    }\n    printf(\"%d\", a);\n    return 0;\n}",
   "options": [
    "21",
    "8",
    "5",
    "13"
   ],
   "answer": 1,
   "explanation": {
    "tr": "a sırayla 1, 1, 2, 3, 5, 8 olur. Her sayı önceki ikisinin toplamıdır.",
    "en": "a becomes 1, 1, 2, 3, 5, 8. Each number is the sum of the previous two."
   }
  },
  {
   "id": "a-alg-which-fast",
   "topic": "algorithms",
   "kind": "reason",
   "code": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        work();\n    }\n}",
   "question": {
    "tr": "n iki katına çıkınca bu kodun işi yaklaşık kaç kat artar?",
    "en": "If n doubles, by how much does the work grow, roughly?"
   },
   "options": [
    {
     "tr": "4 kat",
     "en": "4 times"
    },
    {
     "tr": "n kat",
     "en": "n times"
    },
    {
     "tr": "2 kat",
     "en": "2 times"
    },
    {
     "tr": "Değişmez",
     "en": "It stays the same"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "İş n * n kadardır. n iki katına çıkınca 2 * 2 = 4 kat olur. Program büyük veride yavaşladığında ilk bakılacak yer iç içe döngülerdir.",
    "en": "The work is n * n, so doubling n gives 2 * 2 = 4 times as much. Nested loops are the first place to look when a program slows down."
   }
  },
  {
   "id": "a-bit-and-odd",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    for (int n = 4; n <= 7; n++) {\n        printf(\"%d\", n & 1);\n    }\n    return 0;\n}",
   "old": "beginner:20",
   "options": [
    "0101",
    "4567",
    "1010",
    "0011"
   ],
   "answer": 0,
   "explanation": {
    "tr": "n & 1 yalnızca son bite bakar. Tek sayıların son biti 1'dir.",
    "en": "n & 1 only looks at the last bit. Odd numbers end with a 1 bit."
   }
  },
  {
   "id": "a-bit-shift",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 5;\n    printf(\"%d %d\", x << 1, x >> 1);\n    return 0;\n}",
   "old": "beginner:21",
   "options": [
    "51 5",
    "6 4",
    "10 2",
    "10 3"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Sola kaydırmak 2 ile çarpar, sağa kaydırmak 2'ye böler ve küsuratı atar.",
    "en": "Shifting left multiplies by 2, shifting right divides by 2 and drops the fraction."
   }
  },
  {
   "id": "a-bit-flags",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nenum { READ = 4, WRITE = 2, RUN = 1 };\n\nint main() {\n    int perms = 0;\n    perms = perms | READ;\n    perms = perms | RUN;\n    printf(\"%d\", perms);\n    return 0;\n}",
   "options": [
    "4",
    "1",
    "7",
    "5"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Her izin ayrı bir bittir ve | onları aynı sayıda toplar: 4 + 1 = 5. Linux'taki chmod 755 izinleri de böyle çalışır.",
    "en": "Each permission is its own bit and | gathers them in one number: 4 + 1 = 5. chmod 755 on Linux works the same way."
   }
  },
  {
   "id": "a-bit-has-flag",
   "topic": "bitwise",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nenum { READ = 4, WRITE = 2, RUN = 1 };\n\nint main() {\n    int perms = 6;\n    printf(\"%d\", ___);\n    return 0;\n}",
   "question": {
    "tr": "Yazma izni var mı diye bakıp 1 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to test for write permission and print 1?"
   },
   "options": [
    "perms == WRITE",
    "(perms & WRITE) != 0",
    "(perms & RUN) != 0",
    "(perms | WRITE)"
   ],
   "answer": 1,
   "explanation": {
    "tr": "& yalnızca ortak bitleri bırakır. Sonuç 0 değilse o izin vardır. == ise yalnızca tek izin varken tutardı.",
    "en": "& keeps only the shared bits. If the result is not 0, the permission is there. == would only match when it is the single one."
   }
  },
  {
   "id": "a-bit-xor-twice",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int secret = 25;\n    int key = 7;\n    int hidden = secret ^ key;\n    printf(\"%d\", hidden ^ key);\n    return 0;\n}",
   "options": [
    "25",
    "32",
    "7",
    "30"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Aynı anahtarla iki kez XOR yapmak başa döndürür. Basit şifrelemelerin temeli budur.",
    "en": "XOR with the same key twice brings you back. Simple encryption is built on this."
   }
  },
  {
   "id": "a-bit-popcount",
   "topic": "bitwise",
   "kind": "reason",
   "code": "int f(unsigned n) {\n    int c = 0;\n    while (n) {\n        c += n & 1;\n        n >>= 1;\n    }\n    return c;\n}",
   "question": {
    "tr": "Fonksiyon neyi sayar?",
    "en": "What does the function count?"
   },
   "options": [
    {
     "tr": "Bölenleri",
     "en": "The divisors"
    },
    {
     "tr": "Basamakları",
     "en": "The decimal digits"
    },
    {
     "tr": "0 olan bitleri",
     "en": "The bits that are 0"
    },
    {
     "tr": "1 olan bitleri",
     "en": "The bits that are 1"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Son bit 1 ise c artar, sonra sayı bir bit sağa kayar. Sayı bitene kadar her bite tek tek bakılır.",
    "en": "If the last bit is 1, c grows, then the number shifts right. Every bit is inspected until none is left."
   }
  },
  {
   "id": "a-logic-invariant",
   "topic": "logic",
   "kind": "reason",
   "code": "int x = 0, y = 10;\nwhile (x < 10) {\n    x++;\n    y--;\n}",
   "question": {
    "tr": "Her turun sonunda hangisi hep doğrudur?",
    "en": "Which statement is always true at the end of each round?"
   },
   "options": [
    "x == y",
    "x * y == 10",
    "x < y",
    "x + y == 10"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Biri 1 artarken öteki 1 azalır, toplam değişmez. Hiç değişmeyen bir şey bulmak, bir döngünün doğru çalıştığını kanıtlamanın en güçlü yoludur.",
    "en": "One grows by 1 as the other drops by 1, so the sum never changes. Finding what stays fixed is the strongest way to prove a loop is right."
   }
  },
  {
   "id": "a-logic-stack",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int stack[5], top = 0;\n    stack[top++] = 1;\n    stack[top++] = 2;\n    top--;\n    stack[top++] = 3;\n    while (top > 0) printf(\"%d\", stack[--top]);\n    return 0;\n}",
   "options": [
    "123",
    "31",
    "321",
    "13"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Yığın, üst üste konan tabaklar gibidir. 2 konur ve alınır, 3 konur. Sonra üstten alta: 3, 1.",
    "en": "A stack is like a pile of plates. 2 goes on and comes off, then 3 goes on. From the top down: 3, 1."
   }
  },
  {
   "id": "a-logic-brackets",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"(())(\";\n    int open = 0;\n    for (int i = 0; s[i]; i++) {\n        if (s[i] == '(') open++;\n        else open--;\n    }\n    printf(\"%d\", open);\n    return 0;\n}",
   "options": [
    "0",
    "1",
    "3",
    "5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Açılan artırır, kapanan azaltır. Sonuç 0 değilse kapanmamış parantez vardır. Derleyiciler de buna benzer bir sayım yapar.",
    "en": "Opening adds one and closing removes one. A result other than 0 means something was left open. Compilers do a similar count."
   }
  },
  {
   "id": "a-logic-majority",
   "topic": "logic",
   "kind": "reason",
   "code": "int pick = 0, power = 0;\nfor (int i = 0; i < 5; i++) {\n    if (power == 0) pick = a[i];\n    if (a[i] == pick) power++;\n    else power--;\n}\nprintf(\"%d\", pick);",
   "question": {
    "tr": "Kod {2, 2, 1, 2, 3} dizisi için ne yazar?",
    "en": "What does the code print for {2, 2, 1, 2, 3}?"
   },
   "options": [
    "3",
    "2",
    "1",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Aynı oy güç katar, farklı oy güç düşürür. Oyların yarısından fazlasını alan aday sonunda ayakta kalır. Boyer-Moore oylaması olarak bilinir.",
    "en": "A matching vote adds power and a different one removes it. A candidate with more than half the votes survives. This is known as Boyer-Moore voting."
   }
  },
  {
   "id": "a-logic-state",
   "topic": "logic",
   "kind": "reason",
   "code": "int unlocked = 0;\nvoid on_event(char e) {\n    if (e == 'c') unlocked = 1;           // coin\n    if (e == 'p' && unlocked) {           // push\n        enter();\n        unlocked = 0;\n    }\n}",
   "question": {
    "tr": "Turnike hangi durumda kişiyi içeri alır?",
    "en": "When does the turnstile let a person in?"
   },
   "options": [
    {
     "tr": "Jeton atılıp sonra itilince",
     "en": "After a coin and then a push"
    },
    {
     "tr": "Her itişte",
     "en": "On every push"
    },
    {
     "tr": "İtilip sonra jeton atılınca",
     "en": "After a push and then a coin"
    },
    {
     "tr": "Her jetonda",
     "en": "On every coin"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Jeton kilidi açar, itme hem geçirir hem yeniden kilitler. Bu yapıya durum makinesi denir, oyunlarda ve ağ protokollerinde çok kullanılır.",
    "en": "A coin unlocks it, a push lets you through and locks it again. This is a state machine, common in games and network protocols."
   }
  },
  {
   "id": "a-logic-queue",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int queue[5], head = 0, tail = 0;\n    queue[tail++] = 1;\n    queue[tail++] = 2;\n    head++;\n    queue[tail++] = 3;\n    while (head < tail) printf(\"%d\", queue[head++]);\n    return 0;\n}",
   "options": [
    "13",
    "32",
    "123",
    "23"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Kuyrukta ilk gelen ilk çıkar, banka sırası gibi. 1 çıkar, 3 sona eklenir, kalanlar sırayla 2 ve 3.",
    "en": "In a queue the first in is the first out, like a line at the bank. 1 leaves, 3 joins the end, and 2 then 3 remain."
   }
  },
  {
   "id": "a-logic-wrap",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 19;\n    x = ___;\n    printf(\"%d\", x);\n    return 0;\n}",
   "question": {
    "tr": "Yılan ekranın sağından çıkınca soldan (0) girmeli. Genişlik 20 ise boşluğa ne gelmeli?",
    "en": "When the snake leaves on the right it must come back on the left (0). The width is 20. What goes in the blank?"
   },
   "options": [
    "(x + 1) / 20",
    "(x + 1) % 20",
    "x % 20",
    "x + 1 % 20"
   ],
   "answer": 1,
   "explanation": {
    "tr": "20 % 20 = 0. Parantez olmazsa önce 1 % 20 hesaplanır ve sonuç 20 olur, yani yılan ekrandan çıkar.",
    "en": "20 % 20 = 0. Without parentheses 1 % 20 is computed first and the result is 20, so the snake leaves the screen."
   }
  }
 ],
 "expert": [
  {
   "id": "e-lockers",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int open[11] = {0};\n    for (int s = 1; s <= 10; s++)\n        for (int d = s; d <= 10; d += s)\n            open[d] = !open[d];\n    for (int d = 1; d <= 10; d++)\n        if (open[d]) printf(\"%d \", d);\n    return 0;\n}",
   "options": [
    "2 4 6 8 10",
    "1 3 5 7 9",
    "2 3 5 7",
    "1 4 9"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Her dolap, bölen sayısı kadar çevrilir. Bölen sayısı yalnızca kare sayılarda tek olduğu için onlar açık kalır.",
    "en": "Each locker is flipped once per divisor. Only square numbers have an odd number of divisors, so they stay open."
   }
  },
  {
   "id": "e-josephus",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int alive = 0;\n    for (int n = 2; n <= 5; n++) {\n        alive = (alive + 2) % n;\n    }\n    printf(\"%d\", alive + 1);\n    return 0;\n}",
   "options": [
    "4",
    "3",
    "1",
    "5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "alive sırayla 0, 2, 0, 2 olur, 1 eklenince 3. Çemberdeki 5 kişiden her ikincinin çıktığı Josephus oyununda son kalan 3. kişidir.",
    "en": "alive goes 0, 2, 0, 2 and adding 1 gives 3. In the Josephus game with 5 people, removing every second one, person 3 is the last standing."
   }
  },
  {
   "id": "e-knights",
   "topic": "logic",
   "kind": "reason",
   "code": "for (char g = 'A'; g <= 'C'; g++) {\n    int truths = (g == 'B') + (g != 'B') + (g != 'C');\n    if (truths == 1) printf(\"%c\", g);\n}",
   "question": {
    "tr": "Üç sanıktan tam olarak biri doğru söylüyor. A: \"B suçlu.\" B: \"Ben suçsuzum.\" C: \"Ben suçsuzum.\" Suçlu kim?",
    "en": "Exactly one of three suspects tells the truth. A: \"B did it.\" B: \"I am innocent.\" C: \"I am innocent.\" Who did it?"
   },
   "options": [
    "AB",
    "A",
    "B",
    "C"
   ],
   "answer": 3,
   "explanation": {
    "tr": "A ile B zıt şeyler söylüyor, ikisinden biri mutlaka doğru. O hâlde C yalan söylüyor ve suçlu odur. Kod da bütün ihtimalleri deneyip aynı sonuca varır.",
    "en": "A and B contradict each other, so one of them is right. That makes C the liar and the culprit. The code tries every option and reaches the same answer."
   }
  },
  {
   "id": "e-water-jugs",
   "topic": "logic",
   "kind": "reason",
   "code": "// Yalnızca doldurma, boşaltma ve\n// birinden ötekine aktarma serbest.\nint small = 3, big = 5;",
   "question": {
    "tr": "3 ve 5 litrelik kaplarla hangi miktar ölçülemez?",
    "en": "With a 3 litre and a 5 litre jug, which amount cannot be measured?"
   },
   "options": [
    "9",
    "4",
    "7",
    "1"
   ],
   "answer": 0,
   "explanation": {
    "tr": "İki kap toplam 8 litre alır, 9 litre hiçbir şekilde sığmaz. 1'den 8'e kadar her miktar ise ölçülebilir, çünkü 3 ve 5'in ortak böleni yalnızca 1'dir.",
    "en": "The two jugs hold 8 litres together, so 9 can never fit. Every amount from 1 to 8 works because 3 and 5 share no divisor other than 1."
   }
  },
  {
   "id": "e-collatz",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int n = 6, steps = 0;\n    while (n != 1) {\n        n = (n % 2 == 0) ? n / 2 : 3 * n + 1;\n        steps++;\n    }\n    printf(\"%d\", steps);\n    return 0;\n}",
   "options": [
    "16",
    "8",
    "3",
    "6"
   ],
   "answer": 1,
   "explanation": {
    "tr": "6, 3, 10, 5, 16, 8, 4, 2, 1. Toplam 8 adım. Bu kuralın her sayıda 1'e vardığını bugüne kadar kimse kanıtlayamadı.",
    "en": "6, 3, 10, 5, 16, 8, 4, 2, 1. That is 8 steps. Nobody has proven yet that this rule reaches 1 for every number."
   }
  },
  {
   "id": "e-swap-no-temp",
   "topic": "logic",
   "kind": "reason",
   "code": "a = a + b;\nb = a - b;\na = a - b;",
   "question": {
    "tr": "a = 4, b = 9 iken bu üç satırdan sonra ne olur?",
    "en": "With a = 4 and b = 9, what do we get after these three lines?"
   },
   "options": [
    "a = 13, b = 4",
    "a = 9, b = 9",
    "a = 4, b = 9",
    "a = 9, b = 4"
   ],
   "answer": 3,
   "explanation": {
    "tr": "a = 13, sonra b = 13 - 9 = 4, sonra a = 13 - 4 = 9. Üçüncü değişken olmadan takas. Büyük sayılarda taşabileceği için gerçek kodda temp tercih edilir.",
    "en": "a = 13, then b = 13 - 9 = 4, then a = 13 - 4 = 9. A swap without a third variable. It can overflow with big numbers, so real code prefers temp."
   }
  },
  {
   "id": "e-robot-turn",
   "topic": "logic",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int dir = 0;\n    dir = ___;\n    printf(\"%d\", dir);\n    return 0;\n}",
   "question": {
    "tr": "Yön 0 kuzey, 1 doğu, 2 güney, 3 batı. Kuzeye bakan robotun sola dönüp batıya (3) bakması için boşluğa ne gelmeli?",
    "en": "Directions are 0 north, 1 east, 2 south, 3 west. What goes in the blank so a robot facing north turns left to west (3)?"
   },
   "options": [
    "dir - 1",
    "(dir + 1) % 4",
    "(dir - 1) % 4",
    "(dir + 3) % 4"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Sola bir dönüş, sağa üç dönüşle aynıdır. C'de -1 % 4 sonucu 3 değil -1 olduğu için dir - 1 işe yaramaz.",
    "en": "One turn left equals three turns right. In C, -1 % 4 is -1 and not 3, so dir - 1 does not work."
   }
  },
  {
   "id": "e-game-of-21",
   "topic": "logic",
   "kind": "reason",
   "code": "int stones = 21;\nint take = stones % 4;",
   "question": {
    "tr": "Sırayla 1, 2 veya 3 taş alınıyor, son taşı alan kazanıyor. 21 taşla başlayan ilk hamlede kaç taş almalı?",
    "en": "Players take 1, 2 or 3 stones in turn and whoever takes the last one wins. With 21 stones, how many should the first player take?"
   },
   "options": [
    "4",
    "3",
    "1",
    "2"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Rakibe hep 4'ün katı bırakırsan kazanırsın: o k alırsa sen 4 - k alırsın. 21'den 1 alınca 20 kalır.",
    "en": "Always leave a multiple of 4 and you win: if the opponent takes k, you take 4 - k. Taking 1 from 21 leaves 20."
   }
  },
  {
   "id": "e-ladder",
   "topic": "logic",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int ways[6] = {1, 1};\n    for (int i = 2; i < 6; i++) {\n        ways[i] = ways[i - 1] + ways[i - 2];\n    }\n    printf(\"%d\", ways[5]);\n    return 0;\n}",
   "options": [
    "5",
    "10",
    "6",
    "8"
   ],
   "answer": 3,
   "explanation": {
    "tr": "5 basamağı birer ya da ikişer çıkmanın yolları: 1, 1, 2, 3, 5, 8. Her basamağa ya bir ya iki alttakinden gelinir, ikisini toplarsın.",
    "en": "Ways to climb 5 steps taking one or two at a time: 1, 1, 2, 3, 5, 8. You reach each step from one or two below, so you add the two."
   }
  },
  {
   "id": "e-parity-proof",
   "topic": "logic",
   "kind": "reason",
   "code": "int n = 7;\nwhile (n != 0) {\n    n -= 2;\n}",
   "question": {
    "tr": "Bu döngü biter mi?",
    "en": "Does this loop end?"
   },
   "options": [
    {
     "tr": "Evet, 4 turda",
     "en": "Yes, in 4 rounds"
    },
    {
     "tr": "Hayır, 0'ın üstünden atlar",
     "en": "No, it jumps over 0"
    },
    {
     "tr": "Evet, 3 turda",
     "en": "Yes, in 3 rounds"
    },
    {
     "tr": "Evet, 7 turda",
     "en": "Yes, in 7 rounds"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Tek sayıdan 2 çıkınca hep tek kalır: 7, 5, 3, 1, -1. 0'a hiç denk gelmez. n > 0 yazmak bu yüzden daha güvenlidir.",
    "en": "Subtracting 2 from an odd number keeps it odd: 7, 5, 3, 1, -1. It never lands on 0, which is why n > 0 is safer."
   }
  },
  {
   "id": "e-password-rule",
   "topic": "logic",
   "kind": "reason",
   "code": "int up = 0, dig = 0, n = 0;\nfor (; s[n]; n++) {\n    if (isupper(s[n])) up++;\n    if (isdigit(s[n])) dig++;\n}\nint ok = n >= 4 && up >= 1 && dig >= 2;",
   "question": {
    "tr": "Hangi parola bu kontrolden geçer?",
    "en": "Which password passes this check?"
   },
   "options": [
    "aB12",
    "abc12",
    "A12",
    "ABCD"
   ],
   "answer": 0,
   "explanation": {
    "tr": "En az 4 karakter, 1 büyük harf ve 2 rakam gerekir. A12 kısa kalır, abc12'de büyük harf, ABCD'de rakam yok.",
    "en": "It needs at least 4 characters, 1 capital and 2 digits. A12 is too short, abc12 has no capital and ABCD has no digits."
   }
  },
  {
   "id": "e-demorgan",
   "topic": "logic",
   "kind": "reason",
   "code": "if (age >= 18 && (member || ticket)) {\n    let_in();\n}",
   "question": {
    "tr": "Hangisi bu koşulun tam tersidir?",
    "en": "Which one is the exact opposite of this condition?"
   },
   "options": [
    "age < 18 || (!member || !ticket)",
    "age <= 18 || (!member && !ticket)",
    "age < 18 && (!member || !ticket)",
    "age < 18 || (!member && !ticket)"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Tersini alırken && ile || yer değiştirir, her parça da tersine döner. >= işaretinin tersi < olur, <= değil.",
    "en": "Negating swaps && and || and flips every part. The opposite of >= is <, not <=."
   }
  },
  {
   "id": "e-kadane",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {2, -5, 3, 4, -1, 2};\n    int cur = 0, best = 0;\n    for (int i = 0; i < 6; i++) {\n        cur += a[i];\n        if (cur < 0) cur = 0;\n        if (cur > best) best = cur;\n    }\n    printf(\"%d\", best);\n    return 0;\n}",
   "options": [
    "7",
    "5",
    "9",
    "8"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Toplam eksiye düşünce geçmişi bırakıp yeniden başlanır. En kazançlı kesintisiz parça 3 + 4 - 1 + 2 = 8. Adı Kadane algoritması.",
    "en": "When the sum drops below zero, it forgets the past and starts fresh. The best unbroken stretch is 3 + 4 - 1 + 2 = 8. This is Kadane's algorithm."
   }
  },
  {
   "id": "e-profit",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int p[] = {7, 2, 6, 1, 4};\n    int low = p[0], best = 0;\n    for (int i = 1; i < 5; i++) {\n        if (p[i] - low > best) best = p[i] - low;\n        if (p[i] < low) low = p[i];\n    }\n    printf(\"%d\", best);\n    return 0;\n}",
   "options": [
    "3",
    "6",
    "4",
    "5"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Önce al, sonra sat kuralı var. 2'den alıp 6'ya satmak 4 kazandırır. 7 - 1 = 6 olmaz, çünkü 7 daha önce geliyor.",
    "en": "You must buy before you sell. Buying at 2 and selling at 6 earns 4. 7 - 1 = 6 is impossible because 7 comes first."
   }
  },
  {
   "id": "e-binary-mid",
   "topic": "algorithms",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 3, 5, 7, 9, 11};\n    int lo = 0, hi = 5, pos = -1;\n    for (int guard = 0; guard < 20 && lo <= hi; guard++) {\n        int mid = (lo + hi) / 2;\n        if (a[mid] == 9) { pos = mid; break; }\n        if (a[mid] < 9) ___;\n        else hi = mid - 1;\n    }\n    printf(\"%d\", pos);\n    return 0;\n}",
   "question": {
    "tr": "İkili aramanın 9'u 4. sırada bulması için boşluğa ne gelmeli?",
    "en": "What goes in the blank so binary search finds 9 at index 4?"
   },
   "options": [
    "hi = mid - 1",
    "lo = mid + 1",
    "lo = lo - 1",
    "hi = mid + 1"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Ortadaki 9'dan küçükse cevap sağdadır, sol sınır ortanın bir sağına taşınır.",
    "en": "If the middle is below 9, the answer is on the right, so the left limit moves just past the middle."
   }
  },
  {
   "id": "e-binary-first",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int find(int *a, int n, int key) {\n    int lo = 0, hi = n;\n    while (lo < hi) {\n        int mid = (lo + hi) / 2;\n        if (a[mid] < key) lo = mid + 1;\n        else hi = mid;\n    }\n    return lo;\n}",
   "question": {
    "tr": "Fonksiyon {1, 4, 4, 4, 9} içinde 4 için ne döndürür?",
    "en": "What does the function return for 4 in {1, 4, 4, 4, 9}?"
   },
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Eşitlikte durmaz, sola doğru aramayı sürdürür. Bu yüzden 4'ün ilk geçtiği yeri verir.",
    "en": "It does not stop at a match and keeps searching to the left, so it returns the first place where 4 appears."
   }
  },
  {
   "id": "e-unique",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int n = 1;\nfor (int i = 1; i < 5; i++) {\n    if (a[i] != a[n - 1]) {\n        a[n] = a[i];\n        n++;\n    }\n}",
   "question": {
    "tr": "Kod sıralı {1, 1, 2, 3, 3} dizisi için n'yi kaç yapar?",
    "en": "What does n become for the sorted array {1, 1, 2, 3, 3}?"
   },
   "options": [
    "2",
    "3",
    "5",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Son saklanandan farklı olan her değer öne yazılır. Geriye 1, 2, 3 kalır. Ek dizi kullanmadan tekrarlar temizlenir.",
    "en": "Every value that differs from the last kept one is written to the front. 1, 2, 3 remain, and no extra array was needed."
   }
  },
  {
   "id": "e-merge",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int i = 0, j = 0, k = 0;\nwhile (i < n && j < m) {\n    if (a[i] <= b[j]) c[k++] = a[i++];\n    else c[k++] = b[j++];\n}\nwhile (i < n) c[k++] = a[i++];\nwhile (j < m) c[k++] = b[j++];",
   "question": {
    "tr": "Bu parça ne yapar? (a ve b sıralı)",
    "en": "What does this piece do? (a and b are sorted)"
   },
   "options": [
    {
     "tr": "İki diziyi karşılaştırır",
     "en": "It compares the two arrays"
    },
    {
     "tr": "a'yı b'nin sonuna ekler",
     "en": "It appends a to the end of b"
    },
    {
     "tr": "Ortak elemanları bulur",
     "en": "It finds the common elements"
    },
    {
     "tr": "İki diziyi sıralı biçimde birleştirir",
     "en": "It joins both arrays in sorted order"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "İki sıralı kart destesinin üstündeki kartlardan küçük olanı al, bitene kadar tekrarla. Birleştirmeli sıralamanın kalbi budur.",
    "en": "Take the smaller of the two top cards from two sorted decks and repeat. This is the heart of merge sort."
   }
  },
  {
   "id": "e-sieve",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int gone[20] = {0};\n    int count = 0;\n    for (int i = 2; i < 20; i++) {\n        if (gone[i]) continue;\n        count++;\n        for (int j = i * i; j < 20; j += i) gone[j] = 1;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
   "options": [
    "10",
    "8",
    "9",
    "18"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Eratosthenes kalburu: her asalın katları elenir. 20'den küçük asallar 2, 3, 5, 7, 11, 13, 17, 19.",
    "en": "The sieve of Eratosthenes crosses out the multiples of each prime. The primes below 20 are 2, 3, 5, 7, 11, 13, 17, 19."
   }
  },
  {
   "id": "e-prefix",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {3, 1, 4, 1, 5};\n    int sum[6] = {0};\n    for (int i = 0; i < 5; i++) sum[i + 1] = sum[i] + a[i];\n    printf(\"%d\", sum[4] - sum[1]);\n    return 0;\n}",
   "options": [
    "6",
    "5",
    "9",
    "10"
   ],
   "answer": 0,
   "explanation": {
    "tr": "sum[4] ilk dört elemanın toplamı (9), sum[1] ilk elemandır (3). Farkı 1 + 4 + 1 = 6. Böylece istenen aralığın toplamı tek çıkarmayla bulunur.",
    "en": "sum[4] is the total of the first four (9) and sum[1] is the first one (3). The difference is 1 + 4 + 1 = 6, so any range takes one subtraction."
   }
  },
  {
   "id": "e-window",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int sum = a[0] + a[1] + a[2];\nint best = sum;\nfor (int i = 3; i < 5; i++) {\n    sum += a[i] - a[i - 3];\n    if (sum > best) best = sum;\n}\nprintf(\"%d\", best);",
   "question": {
    "tr": "Kod {4, 1, 2, 6, 3} için ne yazar?",
    "en": "What does the code print for {4, 1, 2, 6, 3}?"
   },
   "options": [
    "11",
    "9",
    "16",
    "7"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Yan yana 3 elemanın en büyük toplamı aranır. Pencere kayarken yeni gelen eklenir, çıkan çıkarılır: 7, 9, 11.",
    "en": "It looks for the largest sum of 3 neighbours. As the window slides, the new one is added and the old one removed: 7, 9, 11."
   }
  },
  {
   "id": "e-anagram",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int same(char *s, char *t) {\n    int c[256] = {0};\n    for (; *s; s++) c[(unsigned char)*s]++;\n    for (; *t; t++) c[(unsigned char)*t]--;\n    for (int i = 0; i < 256; i++)\n        if (c[i] != 0) return 0;\n    return 1;\n}",
   "question": {
    "tr": "Fonksiyon hangi çift için 1 döndürür?",
    "en": "For which pair does the function return 1?"
   },
   "options": [
    "\"kas\", \"kasa\"",
    "\"ab\", \"abb\"",
    "\"kasa\", \"saka\"",
    "\"kasa\", \"kase\""
   ],
   "answer": 2,
   "explanation": {
    "tr": "İlk kelimenin harfleri sayacı artırır, ikincininkiler azaltır. Hepsi sıfırlanırsa iki kelime aynı harflerden oluşuyordur.",
    "en": "Letters of the first word raise the counters and those of the second lower them. If all end at zero, the words use the same letters."
   }
  },
  {
   "id": "e-greedy-fail",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int coins[] = {4, 3, 1};\nint left = 6, used = 0;\nfor (int i = 0; i < 3; i++) {\n    while (left >= coins[i]) {\n        left -= coins[i];\n        used++;\n    }\n}",
   "question": {
    "tr": "Madeni paralar 1, 3 ve 4. \"Hep en büyüğü al\" yöntemi 6 için kaç para kullanır, en iyisi kaçtır?",
    "en": "Coins are 1, 3 and 4. How many coins does \"always take the largest\" use for 6, and what is the best?"
   },
   "options": [
    {
     "tr": "2 kullanır, en iyisi 2",
     "en": "Uses 2, the best is 2"
    },
    {
     "tr": "3 kullanır, en iyisi 2",
     "en": "Uses 3, the best is 2"
    },
    {
     "tr": "6 kullanır, en iyisi 2",
     "en": "Uses 6, the best is 2"
    },
    {
     "tr": "2 kullanır, en iyisi 1",
     "en": "Uses 2, the best is 1"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Açgözlü yöntem 4 + 1 + 1 alır. Oysa 3 + 3 yeter. Her adımda en iyi görüneni seçmek her zaman en iyi sonucu vermez.",
    "en": "The greedy way takes 4 + 1 + 1 while 3 + 3 is enough. Picking what looks best at each step does not always give the best result."
   }
  },
  {
   "id": "e-coin-dp",
   "topic": "algorithms",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int best[7] = {0};\n    for (int m = 1; m <= 6; m++) {\n        best[m] = best[m - 1] + 1;\n        if (m >= 3 && best[m - 3] + 1 < best[m]) best[m] = best[m - 3] + 1;\n        if (m >= 4 && best[m - 4] + 1 < best[m]) best[m] = best[m - 4] + 1;\n    }\n    printf(\"%d\", best[6]);\n    return 0;\n}",
   "options": [
    "1",
    "2",
    "6",
    "3"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Küçük tutarların en iyi çözümü saklanır ve büyükler onlardan kurulur. 6 için 3 + 3 yani 2 para. Bu yöntemin adı dinamik programlama.",
    "en": "The best answers for small amounts are stored and larger ones are built from them. For 6 it is 3 + 3, two coins. This is dynamic programming."
   }
  },
  {
   "id": "e-partition",
   "topic": "algorithms",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {5, -2, 7, -8};\n    int n = 0;\n    for (int i = 0; i < 4; i++) {\n        if (a[i] < 0) {\n            int t = a[i];\n            a[i] = a[n];\n            a[n] = t;\n            ___;\n        }\n    }\n    printf(\"%d %d %d\", n, a[0], a[1]);\n    return 0;\n}",
   "question": {
    "tr": "Negatifleri başa toplayıp n = 2 bulmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to gather negatives at the front and get n = 2?"
   },
   "options": [
    "i++",
    "n += 2",
    "n = i",
    "n++"
   ],
   "answer": 3,
   "explanation": {
    "tr": "n, negatiflerin nereye kadar dolduğunu gösterir. Her yeni negatif oraya konur ve sınır bir adım ilerler.",
    "en": "n marks how far the negatives reach. Each new one goes there and the border moves one step."
   }
  },
  {
   "id": "e-stable-choice",
   "topic": "algorithms",
   "kind": "reason",
   "code": "int records[1000000];\nint key = 42;",
   "question": {
    "tr": "1 milyon kayıtta bir kez arama yapılacak ve dizi sırasız. En mantıklısı hangisi?",
    "en": "You need to search 1 million unsorted records exactly once. What makes the most sense?"
   },
   "options": [
    {
     "tr": "Sıralamadan ikili arama yapmak",
     "en": "Binary search without sorting"
    },
    {
     "tr": "Diziyi ters çevirip aramak",
     "en": "Reverse the array, then search"
    },
    {
     "tr": "Önce sıralayıp sonra ikili arama",
     "en": "Sort first, then binary search"
    },
    {
     "tr": "Baştan sona tek tek bakmak",
     "en": "Look at each one from start to end"
    }
   ],
   "answer": 3,
   "explanation": {
    "tr": "Sıralamak, bir kez taramaktan daha pahalıdır. Aynı dizide defalarca arama yapılacaksa sıralama kendini amorti eder.",
    "en": "Sorting costs more than scanning once. If you were to search the same array many times, sorting would pay off."
   }
  },
  {
   "id": "e-hanoi",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint moves(int n) {\n    if (n == 0) return 0;\n    return 2 * moves(n - 1) + 1;\n}\n\nint main() {\n    printf(\"%d\", moves(5));\n    return 0;\n}",
   "options": [
    "10",
    "31",
    "16",
    "25"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Hanoi kuleleri: 1, 3, 7, 15, 31. n disk için 2 üssü n, eksi 1 hamle gerekir. 64 disk saniyede bir hamleyle yaklaşık 585 milyar yıl sürer.",
    "en": "Towers of Hanoi: 1, 3, 7, 15, 31. n disks need 2 to the n minus 1 moves. 64 disks at one move per second would take about 585 billion years."
   }
  },
  {
   "id": "e-binary-print",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid bits(int n) {\n    if (n > 1) bits(n / 2);\n    printf(\"%d\", n % 2);\n}\n\nint main() {\n    bits(13);\n    return 0;\n}",
   "options": [
    "1101",
    "13",
    "0011",
    "1011"
   ],
   "answer": 0,
   "explanation": {
    "tr": "En dıştaki basamak en derin çağrıda yazılır. 13 = 8 + 4 + 1, yani 1101.",
    "en": "The leading digit is printed by the deepest call. 13 = 8 + 4 + 1, which is 1101."
   }
  },
  {
   "id": "e-fib-calls",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint calls = 0;\n\nint fib(int n) {\n    calls++;\n    if (n < 2) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n\nint main() {\n    fib(5);\n    printf(\"%d\", calls);\n    return 0;\n}",
   "options": [
    "15",
    "10",
    "5",
    "8"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Her çağrı iki yeni çağrı doğurur ve aynı hesaplar tekrar tekrar yapılır. fib(5) için 15 çağrı, fib(30) için 2 milyondan fazla çağrı gerekir.",
    "en": "Each call spawns two more and the same work is repeated. fib(5) needs 15 calls and fib(30) needs more than 2 million."
   }
  },
  {
   "id": "e-fib-memo",
   "topic": "recursion",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint calls = 0;\nint memo[10];\n\nint fib(int n) {\n    calls++;\n    if (n < 2) return n;\n    if (___) return memo[n];\n    memo[n] = fib(n - 1) + fib(n - 2);\n    return memo[n];\n}\n\nint main() {\n    fib(5);\n    printf(\"%d\", calls);\n    return 0;\n}",
   "question": {
    "tr": "Tekrar hesaplamayı önleyip 9 çağrıda bitirmek için boşluğa ne gelmeli?",
    "en": "What goes in the blank to avoid repeated work and finish in 9 calls?"
   },
   "options": [
    "memo[n] == 0",
    "memo[n] != 0",
    "n == 0",
    "calls > 9"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Cevap daha önce bulunduysa saklanan değer kullanılır. Bir kez hesapla, not al, sonra oku.",
    "en": "If the answer was already found, the stored value is used. Compute once, write it down, then read it."
   }
  },
  {
   "id": "e-rec-reverse",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nvoid rev(char *s) {\n    if (*s == '\\0') return;\n    rev(s + 1);\n    printf(\"%c\", *s);\n}\n\nint main() {\n    rev(\"net\");\n    return 0;\n}",
   "options": [
    "net",
    "ten",
    "nnn",
    "t"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Önce kelimenin sonuna inilir, harfler dönüş yolunda yazılır.",
    "en": "It dives to the end of the word first and prints the letters on the way back."
   }
  },
  {
   "id": "e-rec-power-fast",
   "topic": "recursion",
   "kind": "reason",
   "code": "long f(long b, int n) {\n    if (n == 0) return 1;\n    long half = f(b, n / 2);\n    if (n % 2) return half * half * b;\n    return half * half;\n}",
   "question": {
    "tr": "f(2, 16) çağrılınca n 0 olmadan önce f kaç kez çalışır?",
    "en": "When f(2, 16) is called, how many times does f run before n becomes 0?"
   },
   "options": [
    "5",
    "8",
    "4",
    "16"
   ],
   "answer": 0,
   "explanation": {
    "tr": "n her seferinde yarıya iner: 16, 8, 4, 2, 1. Tek tek çarpmak 16 adım isterdi. Şifreleme kütüphaneleri dev üsleri bu fikirle hesaplar.",
    "en": "n halves every time: 16, 8, 4, 2, 1. Multiplying one by one would take 16 steps. Cryptography libraries raise numbers to huge powers with this idea."
   }
  },
  {
   "id": "e-rec-paths",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint paths(int r, int c) {\n    if (r == 1 || c == 1) return 1;\n    return paths(r - 1, c) + paths(r, c - 1);\n}\n\nint main() {\n    printf(\"%d\", paths(3, 3));\n    return 0;\n}",
   "options": [
    "6",
    "3",
    "9",
    "4"
   ],
   "answer": 0,
   "explanation": {
    "tr": "3x3 tahtada sol üstten sağ alta yalnızca sağa ve aşağı giderek 6 yol vardır. Her kareye üstten ya da soldan gelinir.",
    "en": "On a 3x3 board there are 6 ways from the top left to the bottom right moving only right and down. You enter each cell from above or from the left."
   }
  },
  {
   "id": "e-rec-subset",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint ways(int *a, int n, int target) {\n    if (target == 0) return 1;\n    if (n == 0 || target < 0) return 0;\n    return ways(a + 1, n - 1, target - a[0]) + ways(a + 1, n - 1, target);\n}\n\nint main() {\n    int a[] = {1, 2, 3};\n    printf(\"%d\", ways(a, 3, 3));\n    return 0;\n}",
   "options": [
    "1",
    "6",
    "2",
    "3"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Her sayı için iki seçenek denenir: al ya da alma. 3'e ulaşan seçimler {1, 2} ve {3}.",
    "en": "Each number is tried both ways: take it or leave it. The choices that reach 3 are {1, 2} and {3}."
   }
  },
  {
   "id": "e-rec-mutual",
   "topic": "recursion",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint odd(int n);\n\nint even(int n) {\n    if (n == 0) return 1;\n    return odd(n - 1);\n}\n\nint odd(int n) {\n    if (n == 0) return 0;\n    return even(n - 1);\n}\n\nint main() {\n    printf(\"%d%d\", even(4), even(7));\n    return 0;\n}",
   "options": [
    "00",
    "11",
    "10",
    "01"
   ],
   "answer": 2,
   "explanation": {
    "tr": "İki fonksiyon topu birbirine atar. 4'ten başlayınca 0'a even'da varılır (1), 7'den başlayınca odd'da varılır (0).",
    "en": "The two functions pass the ball back and forth. From 4 you reach 0 inside even (1) and from 7 you reach it inside odd (0)."
   }
  },
  {
   "id": "e-bit-pow2",
   "topic": "bitwise",
   "kind": "reason",
   "code": "if ((n & (n - 1)) == 0) {\n    printf(\"%d \", n);\n}",
   "question": {
    "tr": "Koşul hangi sayılar için doğrudur? (n > 0)",
    "en": "For which numbers is the condition true? (n > 0)"
   },
   "old": "intermediate:26",
   "options": [
    {
     "tr": "Bütün çift sayılar",
     "en": "All even numbers"
    },
    {
     "tr": "1, 2, 4, 8 gibi 2'nin kuvvetleri",
     "en": "Powers of 2 such as 1, 2, 4, 8"
    },
    {
     "tr": "Bütün tek sayılar",
     "en": "All odd numbers"
    },
    {
     "tr": "Yalnızca 1 ve 2",
     "en": "Only 1 and 2"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "2'nin kuvvetlerinde tek bir 1 biti vardır. 1 çıkarınca o bit söner, altındakiler yanar ve ortak bit kalmaz.",
    "en": "Powers of 2 have a single 1 bit. Subtracting 1 turns it off and lights the ones below, so no bit is shared."
   }
  },
  {
   "id": "e-bit-single",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {4, 7, 4, 9, 7};\n    int x = 0;\n    for (int i = 0; i < 5; i++) x ^= a[i];\n    printf(\"%d\", x);\n    return 0;\n}",
   "options": [
    "4",
    "9",
    "31",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Aynı sayının XOR'u kendini yok eder. Çiftler silinir ve yalnız kalan 9 ortaya çıkar.",
    "en": "XOR of a number with itself cancels out. The pairs vanish and the lonely 9 is left."
   }
  },
  {
   "id": "e-bit-clear",
   "topic": "bitwise",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nenum { READ = 4, WRITE = 2, RUN = 1 };\n\nint main() {\n    int perms = 7;\n    perms = perms & ___;\n    printf(\"%d\", perms);\n    return 0;\n}",
   "question": {
    "tr": "Yalnızca yazma iznini kaldırıp 5 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to remove only the write permission and print 5?"
   },
   "options": [
    "RUN",
    "WRITE",
    "!WRITE",
    "~WRITE"
   ],
   "answer": 3,
   "explanation": {
    "tr": "~WRITE, yazma biti dışında bütün bitleri 1 olan bir maskedir. & ile yalnızca o bit söner.",
    "en": "~WRITE is a mask with every bit set except the write bit. With & only that bit goes dark."
   }
  },
  {
   "id": "e-bit-subsets",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int w[] = {1, 3, 5};\n    int count = 0;\n    for (int mask = 0; mask < 8; mask++) {\n        int sum = 0;\n        for (int i = 0; i < 3; i++)\n            if (mask & (1 << i)) sum += w[i];\n        if (sum <= 4) count++;\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
   "options": [
    "7",
    "3",
    "8",
    "4"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Üç eşyanın 8 farklı seçimi 0'dan 7'ye sayılarla gezilir. 4'ü aşmayanlar: hiçbiri, {1}, {3}, {1, 3}.",
    "en": "The 8 possible picks of three items are visited as the numbers 0 to 7. Those not above 4 are: none, {1}, {3} and {1, 3}."
   }
  },
  {
   "id": "e-bit-pack",
   "topic": "bitwise",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int r = 1, g = 2, b = 3;\n    int color = (r << 8) | (g << 4) | b;\n    printf(\"%d\", (color >> 4) & 15);\n    return 0;\n}",
   "options": [
    "18",
    "3",
    "1",
    "2"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Üç küçük sayı tek sayıya paketlenir. Sağa 4 kaydırıp son 4 biti alınca ortadaki, yani g geri gelir.",
    "en": "Three small numbers are packed into one. Shift right by 4 and keep the last 4 bits, and the middle one, g, comes back."
   }
  },
  {
   "id": "e-list-reverse",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main() {\n    struct Node c = {3, NULL}, b = {2, &c}, a = {1, &b};\n    struct Node *prev = NULL, *cur = &a;\n    while (cur) {\n        struct Node *next = cur->next;\n        cur->next = prev;\n        prev = cur;\n        cur = next;\n    }\n    for (; prev; prev = prev->next) printf(\"%d\", prev->v);\n    return 0;\n}",
   "options": [
    "321",
    "3",
    "123",
    "1"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Her düğümün oku geriye çevrilir. next önceden saklanmazsa listenin kalanı kaybolur.",
    "en": "Each node's arrow is turned backwards. Without saving next first, the rest of the list would be lost."
   }
  },
  {
   "id": "e-list-cycle",
   "topic": "pointers",
   "kind": "reason",
   "code": "while (fast && fast->next) {\n    slow = slow->next;\n    fast = fast->next->next;\n    if (slow == fast) return 1;\n}\nreturn 0;",
   "question": {
    "tr": "slow ile fast ne zaman buluşur?",
    "en": "When do slow and fast meet?"
   },
   "options": [
    {
     "tr": "Listede döngü varsa",
     "en": "If the list has a cycle"
    },
    {
     "tr": "Listenin tam ortasında",
     "en": "Exactly in the middle of the list"
    },
    {
     "tr": "Listede tekrar eden değer varsa",
     "en": "If a value repeats in the list"
    },
    {
     "tr": "Liste sıralıysa",
     "en": "If the list is sorted"
    }
   ],
   "answer": 0,
   "explanation": {
    "tr": "Dairesel pistte hızlı koşan yavaşa tur bindirir. Düz yolda ise hızlı olan sona varır ve hiç buluşmazlar.",
    "en": "On a circular track the fast runner laps the slow one. On a straight road the fast one reaches the end and they never meet."
   }
  },
  {
   "id": "e-list-middle",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main() {\n    struct Node e = {5, NULL}, d = {4, &e}, c = {3, &d}, b = {2, &c}, a = {1, &b};\n    struct Node *slow = &a, *fast = &a;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    printf(\"%d\", slow->v);\n    return 0;\n}",
   "options": [
    "2",
    "3",
    "4",
    "5"
   ],
   "answer": 1,
   "explanation": {
    "tr": "fast iki, slow bir adım atar. fast sona varınca slow tam ortadadır. Listenin uzunluğunu bilmek gerekmez.",
    "en": "fast takes two steps and slow takes one. When fast reaches the end, slow is in the middle, with no need to know the length."
   }
  },
  {
   "id": "e-ptr-filter",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"a1b2c3\";\n    char *w = s;\n    for (char *r = s; *r; r++) {\n        if (*r >= 'a') *w++ = *r;\n    }\n    *w = '\\0';\n    printf(\"%s\", s);\n    return 0;\n}",
   "options": [
    "a1b2c3",
    "123",
    "abc",
    "abc2c3"
   ],
   "answer": 2,
   "explanation": {
    "tr": "r okur, w yazar. Yalnızca harfler öne kopyalanır ve sonuna bitiş işareti konur. Ek bellek gerekmez.",
    "en": "r reads and w writes. Only letters are copied to the front and an end marker closes the string. No extra memory is needed."
   }
  },
  {
   "id": "e-ptr-grid",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int grid[12];\n    for (int i = 0; i < 12; i++) grid[i] = i;\n    int cols = 4;\n    int *row = grid + 2 * cols;\n    printf(\"%d\", row[1]);\n    return 0;\n}",
   "options": [
    "8",
    "3",
    "6",
    "9"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Tek boyutlu bir dizi 4 sütunlu tablo gibi kullanılıyor. 2. satır 8'de başlar, 1. sütunu 9'dur. Ekran görüntüleri de bellekte böyle durur.",
    "en": "A flat array is used as a table with 4 columns. Row 2 starts at 8 and its column 1 is 9. Screen images sit in memory the same way."
   }
  },
  {
   "id": "e-ptr-callback",
   "topic": "pointers",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint is_even(int n) { return n % 2 == 0; }\nint is_big(int n) { return n > 4; }\n\nint count(int *a, int n, int (*test)(int)) {\n    int c = 0;\n    for (int i = 0; i < n; i++) c += test(a[i]);\n    return c;\n}\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5, 6};\n    printf(\"%d %d\", count(a, 6, is_even), count(a, 6, is_big));\n    return 0;\n}",
   "options": [
    "3 2",
    "2 3",
    "6 6",
    "3 4"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Sayma işi tek yerde yazılır, kural dışarıdan verilir. Çiftler 3 tane, 4'ten büyükler 2 tane.",
    "en": "The counting is written once and the rule comes from outside. There are 3 even numbers and 2 above 4."
   }
  },
  {
   "id": "e-mem-grow",
   "topic": "memory",
   "kind": "reason",
   "code": "if (count == capacity) {\n    capacity *= 2;\n    data = grow(data, capacity);\n}\ndata[count++] = value;",
   "question": {
    "tr": "Dizi dolunca neden 1 değil de 2 katı kadar büyütülür?",
    "en": "Why does a full array grow to double its size instead of by 1?"
   },
   "options": [
    {
     "tr": "Bellek hiç boşa gitmez",
     "en": "No memory is ever wasted"
    },
    {
     "tr": "Kopyalama çok daha seyrek olur",
     "en": "Copying happens far less often"
    },
    {
     "tr": "Dizi sıralı kalır",
     "en": "The array stays sorted"
    },
    {
     "tr": "1 büyütmek C'de yasaktır",
     "en": "Growing by 1 is not allowed in C"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Birer birer büyütmek 1000 eklemede 1000 kez taşınmak demektir. İki katı yapınca yaklaşık 10 taşınma yeter. Karşılığında biraz yer boş bekler.",
    "en": "Growing by one means moving house 1000 times for 1000 items. Doubling needs about 10 moves, at the price of some idle space."
   }
  },
  {
   "id": "e-mem-free-list",
   "topic": "memory",
   "kind": "fill",
   "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { struct Node *next; };\n\nint main() {\n    struct Node *head = NULL;\n    for (int i = 0; i < 3; i++) {\n        struct Node *n = malloc(sizeof *n);\n        n->next = head;\n        head = n;\n    }\n    int freed = 0;\n    while (head) {\n        struct Node *next = ___;\n        free(head);\n        head = next;\n        freed++;\n    }\n    printf(\"%d\", freed);\n    return 0;\n}",
   "question": {
    "tr": "Bütün düğümleri güvenle geri verip 3 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to free every node safely and print 3?"
   },
   "options": [
    "NULL",
    "head->next",
    "head",
    "&head[1]"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Sonraki düğümün adresi, düğüm geri verilmeden önce alınmalı. Geri verilen kutunun içine bakılmaz.",
    "en": "The address of the next node must be taken before the node is freed. You do not look inside a box you gave back."
   }
  },
  {
   "id": "e-struct-tree",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct T { int v; struct T *left, *right; };\n\nvoid walk(struct T *t) {\n    if (t == NULL) return;\n    walk(t->left);\n    printf(\"%d\", t->v);\n    walk(t->right);\n}\n\nint main() {\n    struct T l = {3, NULL, NULL}, r = {8, NULL, NULL}, root = {5, &l, &r};\n    walk(&root);\n    return 0;\n}",
   "options": [
    "385",
    "538",
    "853",
    "358"
   ],
   "answer": 3,
   "explanation": {
    "tr": "Önce sol, sonra kendisi, sonra sağ. İkili arama ağacını böyle gezince sayılar kendiliğinden sıralı çıkar.",
    "en": "Left first, then the node, then right. Walking a binary search tree like this gives the numbers in sorted order."
   }
  },
  {
   "id": "e-struct-depth",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct T { struct T *left, *right; };\n\nint depth(struct T *t) {\n    if (!t) return 0;\n    int l = depth(t->left), r = depth(t->right);\n    return 1 + (l > r ? l : r);\n}\n\nint main() {\n    struct T d = {NULL, NULL}, b = {&d, NULL}, c = {NULL, NULL}, a = {&b, &c};\n    printf(\"%d\", depth(&a));\n    return 0;\n}",
   "options": [
    "2",
    "3",
    "1",
    "4"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Her düğüm \"derin olan kolum + 1\" der. En uzun yol a, b, d olduğu için sonuç 3.",
    "en": "Each node says \"my deeper side plus 1\". The longest path is a, b, d, so the answer is 3."
   }
  },
  {
   "id": "e-struct-event",
   "topic": "structs",
   "kind": "output",
   "code": "#include <stdio.h>\n\nstruct Task { char *name; int urgency; };\n\nint main() {\n    struct Task q[] = {{\"mail\", 2}, {\"fire\", 9}, {\"lunch\", 5}};\n    for (int k = 0; k < 2; k++) {\n        int m = 0;\n        for (int i = 1; i < 3; i++)\n            if (q[i].urgency > q[m].urgency) m = i;\n        printf(\"%s \", q[m].name);\n        q[m].urgency = -1;\n    }\n    return 0;\n}",
   "options": [
    "fire fire",
    "mail fire",
    "fire lunch",
    "lunch mail"
   ],
   "answer": 2,
   "explanation": {
    "tr": "Her turda en acil iş seçilir ve -1 verilerek listeden düşürülür. Acil servis sırası gibi, gelen değil acil olan önce.",
    "en": "Each round picks the most urgent task and retires it with -1. Like an emergency room, urgency beats arrival order."
   }
  },
  {
   "id": "e-rle",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"aaabcc\";\n    for (int i = 0; s[i]; ) {\n        int n = 1;\n        while (s[i + n] == s[i]) n++;\n        printf(\"%c%d\", s[i], n);\n        i += n;\n    }\n    return 0;\n}",
   "options": [
    "abc",
    "a3b1c2",
    "a3bc2",
    "3a1b2c"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Yan yana aynı harfler sayılıp tek seferde yazılır. Basit bir sıkıştırma yöntemidir.",
    "en": "Runs of the same letter are counted and written once. It is a simple way to compress data."
   }
  },
  {
   "id": "e-caesar-wrap",
   "topic": "strings",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    char s[] = \"xyz\";\n    for (int i = 0; s[i]; i++) {\n        s[i] = 'a' + (s[i] - 'a' + 3) % 26;\n    }\n    printf(\"%s\", s);\n    return 0;\n}",
   "options": [
    "xyz",
    "abc",
    "bcd",
    "zab"
   ],
   "answer": 1,
   "explanation": {
    "tr": "z'yi geçince % 26 başa döndürür. x 23. harf, 23 + 3 = 26 ve 26 % 26 = 0, yani a.",
    "en": "% 26 wraps back to the start after z. x is letter 23, 23 + 3 = 26 and 26 % 26 = 0, which is a."
   }
  },
  {
   "id": "e-check-digit",
   "topic": "strings",
   "kind": "reason",
   "code": "int sum = 0;\nfor (int i = 0; code[i]; i++) {\n    sum += (code[i] - '0') * (i + 1);\n}\nint valid = (sum % 11 == 0);",
   "question": {
    "tr": "Son satır neyi yakalamaya yarar?",
    "en": "What does the last line help catch?"
   },
   "options": [
    {
     "tr": "Kodun gizli olup olmadığını",
     "en": "Whether the code is secret"
    },
    {
     "tr": "Kodun kaç kez kullanıldığını",
     "en": "How many times it was used"
    },
    {
     "tr": "Yanlış ya da yer değiştirmiş rakamları",
     "en": "Wrong or swapped digits"
    },
    {
     "tr": "Kodun kime ait olduğunu",
     "en": "Who the code belongs to"
    }
   ],
   "answer": 2,
   "explanation": {
    "tr": "Her rakam sırasıyla çarpılır, bu yüzden iki rakamın yeri değişse toplam da değişir. Eski ISBN numaraları benzer bir hesapla korunur.",
    "en": "Each digit is multiplied by its position, so swapping two digits changes the sum. Older ISBN numbers are protected by a similar calculation."
   }
  },
  {
   "id": "e-safe-copy",
   "topic": "strings",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    char src[] = \"merhaba dunya\";\n    char dst[8];\n    int i;\n    for (i = 0; ___; i++) {\n        dst[i] = src[i];\n    }\n    dst[i] = '\\0';\n    printf(\"%s\", dst);\n    return 0;\n}",
   "question": {
    "tr": "8 baytlık kutuya taşmadan kopyalayıp \"merhaba\" yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to copy into 8 bytes without overflow and print \"merhaba\"?"
   },
   "options": [
    "src[i] != 'h'",
    "i < 5 || !src[i]",
    "i < 6 && src[i]",
    "i < 7 && src[i]"
   ],
   "answer": 3,
   "explanation": {
    "tr": "8 baytın sonuncusu '\\0' için ayrılır, yani en çok 7 harf sığar. Bu sınırı unutmak, güvenlik açıklarının en eski türü olan tampon taşmasına yol açar.",
    "en": "The last of the 8 bytes is reserved for '\\0', so at most 7 letters fit. Forgetting this limit leads to buffer overflows, one of the oldest kinds of security holes."
   }
  },
  {
   "id": "e-timing-safe",
   "topic": "strings",
   "kind": "reason",
   "code": "int same(const char *a, const char *b, int n) {\n    int diff = 0;\n    for (int i = 0; i < n; i++) {\n        diff |= a[i] ^ b[i];\n    }\n    return diff == 0;\n}",
   "question": {
    "tr": "Bu fonksiyon neden fark bulunca hemen çıkmaz?",
    "en": "Why does this function not stop at the first difference?"
   },
   "options": [
    {
     "tr": "break bu döngüde yasak olduğu için",
     "en": "Because break is not allowed here"
    },
    {
     "tr": "Süreden ipucu sızmasın diye",
     "en": "So timing leaks no hint"
    },
    {
     "tr": "Daha hızlı çalıştığı için",
     "en": "Because it runs faster"
    },
    {
     "tr": "Farkların yerini saklamak için",
     "en": "To store where they differ"
    }
   ],
   "answer": 1,
   "explanation": {
    "tr": "Hemen çıksaydı, doğru başlayan bir parola tahmini biraz daha uzun sürerdi ve saldırgan süreyi ölçerek harfleri tek tek bulabilirdi.",
    "en": "If it stopped early, a guess that starts correctly would take slightly longer, and an attacker could time it to find the letters one by one."
   }
  },
  {
   "id": "e-overflow-check",
   "topic": "variables",
   "kind": "reason",
   "code": "#include <limits.h>\n// a + b, INT_MAX'ı aşıyor mu?",
   "question": {
    "tr": "a + b'nin sığıp sığmadığını taşma olmadan nasıl anlarsın? (ikisi de 0 veya büyük)",
    "en": "How do you tell whether a + b fits, without overflowing? (both are 0 or more)"
   },
   "options": [
    "a + b > INT_MAX",
    "a + b < 0",
    "a * b > INT_MAX",
    "a > INT_MAX - b"
   ],
   "answer": 3,
   "explanation": {
    "tr": "a + b'yi hesaplayıp sonra bakmak geç kalmaktır, çünkü taşma çoktan olmuştur. İşlemi öbür tarafa geçirince hiçbir ara sonuç taşmaz.",
    "en": "Computing a + b and checking afterwards is too late because the overflow already happened. Moving the operation to the other side keeps every step in range."
   }
  },
  {
   "id": "e-short-circuit-count",
   "topic": "operators",
   "kind": "reason",
   "code": "// check(x), x > 2 ise 1, değilse 0 verir\nint r = check(1) || check(3) || check(5);",
   "question": {
    "tr": "check() kaç kez çağrılır?",
    "en": "How many times is check() called?"
   },
   "options": [
    "1",
    "2",
    "3",
    "0"
   ],
   "answer": 1,
   "explanation": {
    "tr": "check(1) yanlış, check(3) doğru. || için bir doğru yettiğinden check(5)'e sıra gelmez.",
    "en": "check(1) is false and check(3) is true. One true is enough for ||, so check(5) is never called."
   }
  },
  {
   "id": "e-loop-spiral",
   "topic": "loops",
   "kind": "output",
   "code": "#include <stdio.h>\n\nint main() {\n    int x = 0, y = 0, step = 1, dir = 1;\n    for (int k = 0; k < 3; k++) {\n        x += dir * step;\n        y += dir * step;\n        dir = -dir;\n        step++;\n    }\n    printf(\"%d %d\", x, y);\n    return 0;\n}",
   "options": [
    "-2 -2",
    "2 2",
    "6 6",
    "3 3"
   ],
   "answer": 1,
   "explanation": {
    "tr": "Adımlar +1, -2, +3 diye büyür ve yön her turda döner. Toplam 1 - 2 + 3 = 2.",
    "en": "The steps grow as +1, -2, +3 while the direction flips each round. The total is 1 - 2 + 3 = 2."
   }
  },
  {
   "id": "e-array-rotate",
   "topic": "arrays",
   "kind": "fill",
   "code": "#include <stdio.h>\n\nint main() {\n    int a[] = {1, 2, 3, 4, 5};\n    int n = 5, k = 2;\n    for (int i = 0; i < n; i++) {\n        printf(\"%d\", a[___]);\n    }\n    return 0;\n}",
   "question": {
    "tr": "Diziyi 2 adım sola döndürüp 34512 yazdırmak için boşluğa ne gelmeli?",
    "en": "What goes in the blank to rotate the array left by 2 and print 34512?"
   },
   "options": [
    "(i + k) % n",
    "(i + n) % n",
    "(i * k) % n",
    "(i - k + n) % n"
   ],
   "answer": 0,
   "explanation": {
    "tr": "Okumaya k kadar ileriden başlanır, sona gelince % n başa döndürür. Dizi hiç taşınmadan dönmüş gibi okunur.",
    "en": "Reading starts k steps ahead and % n wraps it to the front. The array looks rotated without moving anything."
   }
  }
 ]
};

if (typeof window !== "undefined") {
  window.TOPICS = TOPICS;
  window.QUESTIONS = QUESTIONS;
}
