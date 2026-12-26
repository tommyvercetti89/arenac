// Başlangıç: değişken, koşul, basit döngü ve günlük hayattan mantık.
const { M, F, out, fill, why } = require("./dsl");

module.exports = [
  // Değişkenler
  out("b-swap-fail", "variables", M(`
int a = 3;
int b = 7;
a = b;
b = a;
printf("%d %d", a, b);`), ["7 7", "7 3", "3 7", "3 3"],
    "a = b satırından sonra 3 değeri kaybolur, ikisi de 7 olur. Takas için eski değeri saklayacak üçüncü bir değişken gerekir.",
    "After a = b the value 3 is gone, so both hold 7. A swap needs a third variable to keep the old value."),
  fill("b-swap-temp", "variables", ["a ile b'nin yer değiştirmesi (7 3 yazması) için boşluğa ne gelmeli?", "What goes in the blank so a and b swap places (prints 7 3)?"], M(`
int a = 3;
int b = 7;
int temp = a;
a = b;
b = ___;
printf("%d %d", a, b);`), ["temp", "a", "b", "a + b"], "7 3",
    "a'nın eski değeri temp içinde duruyor. Onu b'ye koyunca takas tamamlanır. İki bardaktaki içeceği değiştirmek için üçüncü bardak kullanmak gibi.",
    "The old value of a is waiting in temp. Put it into b and the swap is done, just like using a third glass to swap two drinks."),
  out("b-overwrite", "variables", M(`
int score = 10;
score = score + 5;
score = score * 2;
printf("%d", score);`), ["30", "20", "25", "15"],
    "Satırlar sırayla çalışır: 10 + 5 = 15, sonra 15 * 2 = 30.",
    "Lines run in order: 10 + 5 = 15, then 15 * 2 = 30."),
  out("b-copy", "variables", M(`
int a = 5;
int b = a;
a = 9;
printf("%d", b);`), ["5", "9", "14", "0"],
    "b = a, o andaki değeri kopyalar. Sonradan a'nın değişmesi b'yi etkilemez.",
    "b = a copies the value at that moment. Changing a later does not touch b."),
  out("b-int-div", "variables", M(`
int cookies = 7;
int kids = 2;
printf("%d", cookies / kids);`), ["3", "3.5", "4", "1"],
    "İki tamsayının bölümü yine tamsayıdır, küsurat atılır. 7 kurabiye 2 çocuğa üçer üçer dağılır.",
    "Dividing two ints gives an int and drops the fraction. 7 cookies split between 2 kids gives 3 each.", { old: "beginner:0" }),
  out("b-float-trap", "variables", M(`
float half = 5 / 2;
printf("%.1f", half);`), ["2.0", "2.5", "3.0", "0.0"],
    "Önce 5 / 2 tamsayı olarak hesaplanır ve 2 çıkar, sonra 2.0 olarak saklanır. 2.5 için 5.0 / 2 yazılmalı.",
    "5 / 2 is computed with ints first and gives 2, then it is stored as 2.0. Write 5.0 / 2 to get 2.5.", { old: "beginner:35" }),
  out("b-char-digit", "variables", M(`
char c = '7';
int value = c - '0';
printf("%d", value + 1);`), ["8", "56", "71", "7"],
    "Rakam karakterleri tabloda yan yana dizilir, bu yüzden '7' - '0' = 7 sayısını verir. Üstüne 1 eklenince 8 olur.",
    "Digit characters sit side by side in the table, so '7' - '0' gives the number 7. Add 1 and you get 8.", { old: "beginner:36" }),
  out("b-char-next", "variables", M(`
char c = 'A';
c = c + 2;
printf("%c", c);`), ["C", "B", "A2", "67"],
    "Karakterler arka planda sayıdır ve harfler sıralıdır. A'dan iki sonraki harf C'dir. %c sayıyı harf olarak yazar.",
    "Characters are numbers underneath and letters are in order. Two after A is C, and %c prints it as a letter.", { old: "beginner:3" }),

  // Operatörler
  out("b-mod-clock", "operators", M(`
int hour = 22;
hour = (hour + 5) % 24;
printf("%d", hour);`), ["3", "27", "2", "5"],
    "22 + 5 = 27, 24'e bölümünden kalan 3. Saat 24'ü geçince başa sarar, % operatörü tam bu iş için idealdir.",
    "22 + 5 = 27 and the remainder by 24 is 3. A clock wraps around after 24 and % does exactly that."),
  out("b-mod-basic", "operators", M(`
int eggs = 17;
printf("%d %d", eggs / 5, eggs % 5);`), ["3 2", "3 0", "2 3", "4 2"],
    "17 yumurta beşli kutulara konursa 3 kutu dolar, 2 yumurta artar. / kutu sayısını, % artanı verir.",
    "Put 17 eggs in boxes of 5: 3 boxes fill up and 2 eggs remain. / gives the boxes, % gives the leftover.", { old: "beginner:19" }),
  fill("b-even", "operators", ["Kod çift sayılar için 1 yazmalı. Boşluğa ne gelmeli?", "The code must print 1 for even numbers. What goes in the blank?"], M(`
int n = 14;
int is_even = (___);
printf("%d", is_even);`), ["n % 2 == 0", "n % 2 == 1", "n / 2 == 0", "n % 2"], "1",
    "Çift sayı 2'ye kalansız bölünür, yani n % 2 sıfırdır.",
    "An even number divides by 2 with no remainder, so n % 2 is zero."),
  fill("b-last-digit", "operators", ["Sayının son basamağını (4) yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to print the last digit (4)?"], M(`
int n = 1234;
printf("%d", n ___ 10);`), ["%", "/", "-", "*"], "4",
    "10'a bölümden kalan her zaman son basamaktır. 1234 % 10 = 4.",
    "The remainder by 10 is always the last digit. 1234 % 10 = 4."),
  fill("b-drop-digit", "operators", ["Sayının son basamağını silip 123 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to drop the last digit and print 123?"], M(`
int n = 1234;
printf("%d", n ___ 10);`), ["/", "%", "-", "+"], "123",
    "Tamsayı bölmesi küsuratı atar. 1234 / 10 = 123, yani son basamak silinmiş olur.",
    "Integer division drops the fraction. 1234 / 10 = 123, so the last digit disappears."),
  out("b-post-inc", "operators", M(`
int x = 5;
int y = x++;
printf("%d %d", x, y);`), ["6 5", "6 6", "5 6", "5 5"],
    "x++ önce eski değeri (5) verir, sonra x'i artırır. y 5 alır, x 6 olur.",
    "x++ hands over the old value (5) first, then bumps x. y gets 5 and x becomes 6.", { old: "beginner:1" }),
  out("b-pre-inc", "operators", M(`
int x = 5;
int y = ++x;
printf("%d %d", x, y);`), ["6 6", "6 5", "5 6", "5 5"],
    "++x önce artırır, sonra yeni değeri verir. İkisi de 6 olur.",
    "++x bumps first and then hands over the new value. Both are 6.", { old: "beginner:2" }),
  out("b-compound", "operators", M(`
int x = 5;
x *= 2 + 3;
printf("%d", x);`), ["25", "13", "15", "10"],
    "Önce sağ taraf bütünüyle hesaplanır: 2 + 3 = 5. Sonra x = 5 * 5 = 25.",
    "The whole right side is computed first: 2 + 3 = 5. Then x = 5 * 5 = 25.", { old: "beginner:18" }),
  out("b-compare-value", "operators", M(`
int x = 10;
int same = (x == 10);
int bigger = (x > 50);
printf("%d %d", same, bigger);`), ["1 0", "10 50", "0 1", "1 1"],
    "Karşılaştırmanın sonucu bir sayıdır: doğruysa 1, yanlışsa 0.",
    "A comparison produces a number: 1 when true, 0 when false.", { old: "beginner:32" }),
  fill("b-round-up", "operators", ["10 kişi 4 kişilik taksilere binecek. Gereken taksi sayısını (3) bulmak için boşluğa ne gelmeli?", "10 people ride in taxis that seat 4. What goes in the blank to get the number of taxis (3)?"], M(`
int people = 10;
int seats = 4;
int taxis = (people + ___) / seats;
printf("%d", taxis);`), ["seats - 1", "0", "1", "seats * 2"], "3",
    "10 / 4 = 2 olur ve 2 kişi açıkta kalır. Bölmeden önce seats - 1 eklemek sonucu yukarı yuvarlar: 13 / 4 = 3.",
    "10 / 4 = 2 leaves two people behind. Adding seats - 1 before dividing rounds up: 13 / 4 = 3."),

  // Koşullar
  out("b-if-else", "conditions", M(`
int temp = 18;
if (temp > 25) {
    printf("A");
} else if (temp > 15) {
    printf("B");
} else {
    printf("C");
}`), ["B", "A", "C", "BC"],
    "İlk koşul yanlış, ikincisi doğru. Doğru koşul bulununca kalanlara bakılmaz.",
    "The first condition is false and the second is true. Once one matches, the rest are skipped."),
  out("b-else-if-order", "conditions", M(`
int score = 95;
if (score > 50) {
    printf("C");
} else if (score > 70) {
    printf("B");
} else if (score > 90) {
    printf("A");
}`), ["C", "A", "B", "CBA"],
    "95, 50'den de büyüktür ve ilk koşul zinciri bitirir. Notları kontrol ederken en yüksekten başlamak gerekir.",
    "95 is also greater than 50, so the first branch ends the chain. Grade checks must start from the highest."),
  out("b-two-ifs", "conditions", M(`
int x = 12;
if (x > 5) printf("A");
if (x > 10) printf("B");
if (x > 15) printf("C");`), ["AB", "A", "B", "ABC"],
    "Burada else yok, her if bağımsızdır. 12 hem 5'ten hem 10'dan büyük, 15'ten değil.",
    "There is no else, so each if stands alone. 12 is above 5 and 10 but not 15."),
  why("b-input-between", "conditions", ["Hangi age değeri ekrana OK yazdırır?", "Which value of age prints OK?"], F(`
if (age >= 13 && age < 18) {
    printf("OK");
}`), ["13", "18", "12", "20"],
    "&& iki koşulun da doğru olmasını ister. 13 dahildir (>=), 18 dahil değildir (<).",
    "&& needs both sides to be true. 13 is included (>=) and 18 is not (<).",
    { check: ["int list[] = {13, 18, 12, 20};\nfor (int i = 0; i < 4; i++) { int age = list[i]; @CODE@ printf(\"|\"); }", "OK||||"] }),
  why("b-input-or", "conditions", ["Hangi day değeri ekrana REST yazdırMAZ?", "Which value of day does NOT print REST?"], F(`
if (day == 6 || day == 7 || day < 2) {
    printf("REST");
}`), ["5", "1", "6", "7"],
    "|| için tek bir koşulun doğru olması yeter. 1, 6 ve 7 birini sağlar, 5 hiçbirini sağlamaz.",
    "With || one true condition is enough. 1, 6 and 7 each satisfy one of them and 5 satisfies none.",
    { check: ["int list[] = {5, 1, 6, 7};\nfor (int i = 0; i < 4; i++) { int day = list[i]; @CODE@ printf(\"|\"); }", "|REST|REST|REST|"] }),
  fill("b-coffee", "conditions", ["Kahve 30 lira. Para yetiyorsa 1 yazmalı, tam 30 lira da yeterli. Boşluğa ne gelmeli?", "Coffee costs 30. It must print 1 when the money is enough, and exactly 30 is enough. What goes in the blank?"], M(`
int money = 30;
int price = 30;
if (money ___ price) {
    printf("1");
} else {
    printf("0");
}`), [">=", ">", "<", "!="], "1",
    "Tam para da kabul edildiği için eşitlik dahil olmalı. > kullansaydın 30 lirası olan müşteri kahvesiz kalırdı.",
    "Exact money counts, so equality must be included. With > a customer holding exactly 30 would leave without coffee."),
  why("b-not-and", "conditions", ["Bu koşulla aynı anlama gelen hangisi?", "Which one means the same as this condition?"], F(`
if (!(rain && cold)) {
    go_out();
}`), ["!rain || !cold", "!rain && !cold", "rain || cold", "!rain && cold"],
    "\"Hem yağmur hem soğuk\" değilse, en az biri yoktur. ! parantezin içine girerken && ile || yer değiştirir.",
    "If it is not \"both rain and cold\", at least one is missing. When ! moves inside, && turns into ||.",
    { check: ["int bad = 0;\nfor (int rain = 0; rain < 2; rain++) for (int cold = 0; cold < 2; cold++) if (!(rain && cold) != (!rain || !cold)) bad++;\nprintf(\"%d\", bad);", "0"] }),
  out("b-truthy", "conditions", M(`
int x = -5;
if (x) {
    printf("A");
} else {
    printf("B");
}`), ["A", "B", "-5", "AB"],
    "C'de 0 yanlış, geri kalan her sayı doğru sayılır. -5 sıfır olmadığı için A yazılır.",
    "In C only 0 is false and every other number is true. -5 is not zero, so A is printed.", { old: "beginner:4" }),
  out("b-not-flag", "conditions", M(`
int door_open = 0;
if (!door_open) {
    printf("KNOCK");
} else {
    printf("ENTER");
}`), ["KNOCK", "ENTER", "0", "1"],
    "! doğruyu yanlışa, yanlışı doğruya çevirir. Kapı açık değil, o yüzden KNOCK yazılır.",
    "! flips true and false. The door is not open, so it prints KNOCK.", { old: "beginner:33" }),
  out("b-ternary", "conditions", M(`
int a = 10, b = 20;
int x = (a > b) ? a : b;
printf("%d", x);`), ["20", "10", "0", "30"],
    "Koşul ? doğruysa : yanlışsa. 10 > 20 yanlış, bu yüzden b seçilir. Bu satır iki sayının büyüğünü bulur.",
    "condition ? if_true : if_false. 10 > 20 is false, so b is chosen. This line finds the larger of two numbers.", { old: "beginner:24" }),
  out("b-switch-break", "conditions", M(`
int floor = 2;
switch (floor) {
    case 1: printf("A"); break;
    case 2: printf("B"); break;
    default: printf("C");
}`), ["B", "BC", "A", "C"],
    "switch doğrudan case 2'ye gider, B yazar, break ile çıkar.",
    "switch jumps straight to case 2, prints B and leaves with break."),
  fill("b-max3", "conditions", ["Üç sayının en büyüğünü (9) bulmak için boşluğa ne gelmeli?", "What goes in the blank to find the largest of three numbers (9)?"], M(`
int a = 4, b = 9, c = 6;
int max = a;
if (b > max) max = b;
if (___) max = c;
printf("%d", max);`), ["c > max", "c < max", "c > a", "c != b"], "9",
    "Şimdiye kadarki en büyük max içinde durur, yeni aday onunla karşılaştırılmalı. c > a yazsan 6, 4'ten büyük diye 9'un üzerine yazılırdı.",
    "The largest so far lives in max, so each new candidate is compared with it. With c > a, 6 would overwrite 9 just because it beats 4."),
  out("b-and-both", "conditions", M(`
int has_ticket = 1;
int age = 15;
if (has_ticket && age >= 18) {
    printf("IN");
} else {
    printf("OUT");
}`), ["OUT", "IN", "1", "0"],
    "Bilet var ama yaş tutmuyor. && için iki şartın da sağlanması gerekir.",
    "There is a ticket but the age fails. && needs both conditions."),
  why("b-dead-branch", "conditions", ["Bu kodda hangi harf hiçbir zaman yazılamaz?", "Which letter can never be printed by this code?"], F(`
if (n > 0) {
    printf("A");
} else if (n > 10) {
    printf("B");
} else if (n == 0) {
    printf("C");
} else {
    printf("D");
}`), ["B", "A", "C", "D"],
    "10'dan büyük her sayı 0'dan da büyüktür, yani hep A dalına girer. B dalına sıra gelmez.",
    "Every number above 10 is also above 0, so it always takes branch A. Branch B is never reached.",
    { check: ["for (int n = -20; n <= 20; n += 10) { @CODE@ }", "DDCAA"] }),

  // Döngüler
  out("b-for-count", "loops", M(`
for (int i = 1; i <= 4; i++) {
    printf("%d", i);
}`), ["1234", "123", "01234", "12345"],
    "i 1'den başlar, 4 dahil (<=) devam eder.",
    "i starts at 1 and goes up to and including 4 (<=)."),
  out("b-for-sum", "loops", M(`
int total = 0;
for (int i = 1; i <= 4; i++) {
    total += i;
}
printf("%d", total);`), ["10", "4", "6", "15"],
    "total sırayla 1, 3, 6, 10 olur. Biriktirme döngüsü programlamanın en çok kullanılan kalıplarından biridir.",
    "total becomes 1, 3, 6, 10. This accumulator loop is one of the most used patterns in programming."),
  why("b-loop-times", "loops", ["Döngünün gövdesi kaç kez çalışır?", "How many times does the loop body run?"], F(`
for (int i = 0; i < 10; i += 3) {
    ring_bell();
}`), ["4", "3", "10", "9"],
    "i sırayla 0, 3, 6, 9 olur. 12, 10'dan küçük olmadığı için döngü biter. Toplam 4 tur.",
    "i takes 0, 3, 6, 9. Then 12 is not below 10 and the loop ends. That is 4 rounds.",
    { check: ["int n = 0;\nfor (int i = 0; i < 10; i += 3) n++;\nprintf(\"%d\", n);", "4"] }),
  out("b-while-half", "loops", M(`
int n = 16;
int steps = 0;
while (n > 1) {
    n = n / 2;
    steps++;
}
printf("%d", steps);`), ["4", "8", "5", "3"],
    "16, 8, 4, 2, 1. Dört kez yarıya bölünür ve 1 olunca döngü durur.",
    "16, 8, 4, 2, 1. It is halved four times and the loop stops at 1."),
  fill("b-countdown", "loops", ["Geri sayım (321) yapması için boşluğa ne gelmeli?", "What goes in the blank to count down (321)?"], M(`
for (int i = 3; i > 0; ___) {
    printf("%d", i);
}`), ["i--", "i -= 2", "i -= 3", "i /= 2"], "321",
    "i her turda bir azalmalı. i -= 2 olsaydı 31 yazardı, bir sayıyı atlardı.",
    "i must drop by one each round. With i -= 2 it would print 31 and skip a number."),
  fill("b-odd-sum", "loops", ["1'den 9'a kadar tek sayıları toplayıp 25 yazması için boşluğa ne gelmeli?", "What goes in the blank to add the odd numbers from 1 to 9 and print 25?"], M(`
int total = 0;
for (int i = 1; i <= 9; ___) {
    total += i;
}
printf("%d", total);`), ["i += 2", "i++", "i += 3", "i *= 2"], "25",
    "1'den başlayıp ikişer atlarsan yalnızca tek sayılara uğrarsın: 1 + 3 + 5 + 7 + 9 = 25.",
    "Start at 1 and hop by two and you only land on odd numbers: 1 + 3 + 5 + 7 + 9 = 25."),
  out("b-do-while", "loops", M(`
int tries = 0;
do {
    tries++;
} while (tries < 0);
printf("%d", tries);`), ["1", "0", "-1", "2"],
    "do while önce yapar, sonra sorar. Koşul baştan yanlış olsa bile gövde bir kez çalışır.",
    "do while acts first and asks later. The body runs once even if the condition is false from the start.", { old: "beginner:25" }),
  out("b-continue", "loops", M(`
int sum = 0;
for (int i = 0; i < 4; i++) {
    if (i == 2) continue;
    sum += i;
}
printf("%d", sum);`), ["4", "6", "1", "3"],
    "continue o turun kalanını atlar. 2 toplanmaz: 0 + 1 + 3 = 4.",
    "continue skips the rest of that round. 2 is not added: 0 + 1 + 3 = 4.", { old: "beginner:28" }),
  out("b-break", "loops", M(`
int count = 0;
for (int i = 0; i < 5; i++) {
    if (i == 3) break;
    count++;
}
printf("%d", count);`), ["3", "4", "5", "2"],
    "break döngüyü tamamen bitirir. i 0, 1 ve 2 iken sayılır, 3'te çıkılır.",
    "break ends the loop for good. It counts for i = 0, 1, 2 and leaves at 3.", { old: "beginner:29" }),
  out("b-nested-count", "loops", M(`
int count = 0;
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 2; j++) {
        count++;
    }
}
printf("%d", count);`), ["6", "5", "3", "9"],
    "Dış döngünün her turunda iç döngü 2 kez döner. 3 * 2 = 6.",
    "For each outer round the inner loop runs twice. 3 * 2 = 6.", { old: "beginner:30" }),
  why("b-infinite", "loops", ["Bu döngü neden hiç bitmez?", "Why does this loop never end?"], F(`
int n = 5;
while (n > 0) {
    printf("%d ", n);
    n++;
}`), [["n sıfırdan uzaklaşıyor", "n moves away from zero"], ["n başta 5 olduğu için", "because n starts at 5"], ["printf n'yi sıfırlıyor", "printf resets n"], ["while içinde n kullanılamaz", "n cannot be used in while"]],
    "Döngünün bitmesi için n'nin 0'a yaklaşması gerekir, burada artıyor. Döngü yazarken hep şunu sor: her turda bitişe yaklaşıyor muyum?",
    "n has to get closer to 0 for the loop to end, but here it grows. Always ask: does each round bring me closer to the exit?"),
  fill("b-piggy", "loops", ["Kumbaraya her gün 20 lira atılıyor. 100 liraya kaç günde ulaşılacağını (5) bulmak için boşluğa ne gelmeli?", "You save 20 every day. What goes in the blank to find how many days it takes to reach 100 (5)?"], M(`
int money = 0;
int days = 0;
while (___) {
    money += 20;
    days++;
}
printf("%d", days);`), ["money < 100", "money <= 100", "days < 100", "money > 100"], "5",
    "Hedefe ulaşılmadığı sürece devam edilir. <= yazılırsa 100 olduğunda da bir gün fazladan çalışır ve 6 çıkar.",
    "Keep going while the goal is not reached. With <= it would work one extra day at exactly 100 and give 6."),
  out("b-last-i", "loops", M(`
int i;
for (i = 0; i < 5; i++) {
}
printf("%d", i);`), ["5", "4", "0", "6"],
    "Döngü ancak i < 5 yanlış olunca biter. Bu da i 5 olduğunda gerçekleşir.",
    "The loop only ends when i < 5 becomes false, and that happens when i is 5.", { old: "beginner:11" }),
  out("b-stars", "loops", M(`
for (int row = 1; row <= 3; row++) {
    for (int s = 0; s < row; s++) {
        printf("*");
    }
    printf("-");
}`), ["*-**-***-", "***-***-***-", "***-**-*-", "*-*-*-"],
    "İç döngü row kadar yıldız basar: 1, 2, sonra 3. İç döngünün sınırı dış döngüye bağlı olunca üçgen oluşur.",
    "The inner loop prints as many stars as row: 1, 2, then 3. Tying the inner limit to the outer loop makes a triangle."),

  // Mantık
  why("b-logic-min", "logic", ["Döngü bittiğinde best neyi tutar?", "What does best hold when the loop ends?"], F(`
int best = prices[0];
for (int i = 1; i < n; i++) {
    if (prices[i] < best) {
        best = prices[i];
    }
}`), [["En düşük fiyatı", "The lowest price"], ["En yüksek fiyatı", "The highest price"], ["Son fiyatı", "The last price"], ["Fiyatların toplamını", "The sum of prices"]],
    "Daha küçük bir fiyat görüldükçe best güncellenir. Pazarda tezgâh tezgâh gezip en ucuzu aklında tutmak gibi.",
    "best is updated whenever a smaller price shows up, like walking a market and remembering the cheapest stall.",
    { check: ["int prices[] = {8, 3, 9, 5}; int n = 4;\n@CODE@\nprintf(\"%d\", best);", "3"] }),
  why("b-logic-counter", "logic", ["total neyi hesaplar?", "What does total compute?"], F(`
int total = 0;
for (int i = 0; i < n; i++) {
    if (grades[i] >= 50) {
        total++;
    }
}`), [["Geçen öğrenci sayısını", "How many students passed"], ["Notların toplamını", "The sum of the grades"], ["Geçenlerin not ortalamasını", "The average of passing grades"], ["En yüksek notu", "The highest grade"]],
    "total++ notu değil 1'i ekler, yani 50 ve üstü notları sayar. Toplam için total += grades[i] gerekirdi.",
    "total++ adds 1 rather than the grade, so it counts grades of 50 or more. A sum would need total += grades[i].",
    { check: ["int grades[] = {80, 40, 50, 20}; int n = 4;\n@CODE@\nprintf(\"%d\", total);", "2"] }),
  out("b-logic-toggle", "logic", M(`
int light = 0;
for (int press = 1; press <= 5; press++) {
    light = !light;
}
printf("%d", light);`), ["1", "0", "5", "-5"],
    "Her basış ışığı tersine çevirir. Tek sayıda basınca açık (1) kalır.",
    "Each press flips the light. An odd number of presses leaves it on (1)."),
  fill("b-logic-discount", "logic", ["200 lira ve üstü alışverişte 50 lira indirim var. 200 liralık sepet için 150 yazması için boşluğa ne gelmeli?", "Orders of 200 or more get 50 off. What goes in the blank so a 200 basket prints 150?"], M(`
int basket = 200;
if (basket >= 200) {
    basket = ___;
}
printf("%d", basket);`), ["basket - 50", "50 - basket", "50", "basket / 50"], "150",
    "Yeni sepet, eski sepetten 50 eksiktir. Çıkarmada sıra önemlidir: 50 - basket -150 verirdi.",
    "The new basket is the old one minus 50. Order matters in subtraction: 50 - basket would give -150."),
  why("b-logic-order", "logic", ["Asansör en çok 5 kişi alıyor. Doğru sıra hangisi?", "The lift takes at most 5 people. Which order of steps is right?"], F(`
// 1: people++;
// 2: if (people < 5)
// 3: close_door();`), [["Önce 2, uygunsa 1, sonra 3", "2 first, 1 if allowed, then 3"], ["Önce 1, sonra 2, sonra 3", "1 first, then 2, then 3"], ["Önce 3, sonra 1, sonra 2", "3 first, then 1, then 2"], ["Önce 1, sonra 3, sonra 2", "1 first, then 3, then 2"]],
    "Önce yer var mı diye bakılır, sonra kişi alınır. Kontrol işlemden sonra yapılırsa altıncı kişi çoktan binmiş olur.",
    "Check for room first and let the person in after. If the check comes later, the sixth person is already inside."),
  out("b-logic-robot", "logic", M(`
int x = 0;
char moves[] = "RRLRL";
for (int i = 0; i < 5; i++) {
    if (moves[i] == 'R') x++;
    else x--;
}
printf("%d", x);`), ["1", "5", "3", "-1"],
    "Üç kez sağa, iki kez sola gidilir: 3 - 2 = 1.",
    "Three steps right and two left: 3 - 2 = 1."),
  fill("b-logic-leap", "logic", ["2024 için 1, 2023 için 0 yazması gerekiyor. Boşluğa ne gelmeli?", "It should print 1 for 2024 and 0 for 2023. What goes in the blank?"], M(`
int years[] = {2024, 2023};
for (int i = 0; i < 2; i++) {
    printf("%d", years[i] % ___ == 0);
}`), ["4", "2023", "5", "17"], "10",
    "2024, 4'e tam bölünür (4 * 506), 2023 bölünmez. Artık yıl kuralının ilk adımı budur.",
    "2024 divides evenly by 4 (4 * 506) and 2023 does not. This is the first step of the leap year rule."),
  why("b-logic-guess", "logic", ["1 ile 100 arasında bir sayı tuttum. En az tahminle bulmak için ilk soru ne olmalı?", "I picked a number from 1 to 100. Which first question finds it in the fewest guesses?"], F(`
int low = 1;
int high = 100;
// ?`), [["Sayı 50'den büyük mü?", "Is it greater than 50?"], ["Sayı 1 mi?", "Is it 1?"], ["Sayı 90'dan büyük mü?", "Is it greater than 90?"], ["Sayı 100 mü?", "Is it 100?"]],
    "50'yi sormak cevap ne olursa olsun ihtimallerin yarısını eler. Bu fikrin adı ikili arama ve en fazla 7 soruda sayıyı bulur.",
    "Asking about 50 removes half the options whatever the answer is. The idea is called binary search and needs at most 7 questions."),
  out("b-logic-lives", "logic", M(`
int lives = 3;
int hits = 5;
while (hits > 0 && lives > 0) {
    lives--;
    hits--;
}
printf("%d %d", lives, hits);`), ["0 2", "0 0", "-2 0", "3 5"],
    "Can bitince döngü durur. 3 darbe alınır, geriye 2 darbe kalır.",
    "The loop stops when lives run out. Three hits land and two remain."),
  fill("b-logic-fizz", "logic", ["Hem 3'e hem 5'e bölünen ilk sayıyı (15) bulmak için boşluğa ne gelmeli?", "What goes in the blank to find the first number divisible by both 3 and 5 (15)?"], M(`
int n = 1;
while (!(n % 3 == 0 ___ n % 5 == 0)) {
    n++;
}
printf("%d", n);`), ["&&", "||", "!=", ">"], "15",
    "İkisi birden isteniyorsa && gerekir. || olsaydı döngü 3'te dururdu.",
    "Both at once means &&. With || the loop would stop at 3."),
  why("b-logic-first", "logic", ["found değişkeni ne işe yarar?", "What is the found variable for?"], F(`
int found = 0;
for (int i = 0; i < n; i++) {
    if (bag[i] == key) found = 1;
}
if (found) printf("OK");`), [["Aranan şey görüldü mü, onu hatırlar", "It remembers if the key was seen"], ["Kaç tane bulunduğunu sayar", "It counts how many were found"], ["Bulunan yerin sırasını tutar", "It stores the position found"], ["Döngüyü erkenden durdurur", "It stops the loop early"]],
    "found bir bayraktır: bir kez kalkarsa kalkık kalır. Sayısını ya da yerini tutmaz, döngüyü de durdurmaz.",
    "found is a flag: once raised it stays raised. It holds no count or position and it does not stop the loop.",
    { check: ["int bag[] = {4, 7, 7}; int n = 3, key = 7;\n@CODE@", "OK"] }),
  out("b-logic-change", "logic", M(`
int money = 87;
int fifty = money / 50;
money = money % 50;
int ten = money / 10;
printf("%d %d", fifty, ten);`), ["1 3", "1 8", "1 4", "0 8"],
    "87 liradan bir ellilik çıkar, 37 kalır. 37'den üç onluk çıkar. Para üstü makineleri böyle çalışır.",
    "One fifty comes out of 87 and leaves 37, which gives three tens. Change machines work like this."),
  why("b-logic-xor", "logic", ["Koşul ne zaman doğru olur?", "When is this condition true?"], F(`
if (left_switch != right_switch) {
    lamp_on();
}`), [["Anahtarlardan yalnızca biri açıkken", "When exactly one switch is on"], ["İki anahtar da açıkken", "When both switches are on"], ["İki anahtar da kapalıyken", "When both switches are off"], ["Her durumda", "In every case"]],
    "İki değer farklıysa biri 1, öteki 0'dır. Merdiven başındaki ve sonundaki lamba anahtarları tam böyle çalışır.",
    "If the two values differ, one is 1 and the other is 0. Stair lights with a switch at each end work exactly like this."),
  out("b-logic-queue", "logic", M(`
int a = 1, b = 2, c = 3;
int first = a;
a = b;
b = c;
c = first;
printf("%d%d%d", a, b, c);`), ["231", "312", "123", "222"],
    "Sıradaki ilk kişi en sona geçer, diğerleri birer adım öne kayar. first değişkeni olmasa 1 kaybolurdu.",
    "The first in line moves to the back and everyone else steps forward. Without first, the 1 would be lost.")
];
