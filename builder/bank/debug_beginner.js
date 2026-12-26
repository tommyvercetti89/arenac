// Hata avı, başlangıç: her programcının ilk haftasında yaptığı hatalar.
const { M, bug } = require("./dsl");

module.exports = [
  bug("db-semicolon", "variables", M(`
int x = 5
printf("%d", x);`), [["int x = 5 satırında ; eksik", "The int x = 5 line has no ;"], ["printf yerine print yazılmalı", "It should be print, not printf"], ["x'e başlangıç değeri verilmemiş", "x was given no starting value"], ["%d yerine %s kullanılmalı", "%s should be used, not %d"]],
    "C'de her deyim ; ile biter. Derleyici hatayı çoğu zaman bir sonraki satırda gösterir, o yüzden bir üst satıra da bak.",
    "Every statement in C ends with ;. The compiler often points at the next line, so check the one above too.",
    { fix: [["int x = 5\n", "int x = 5;\n"]], expect: "5", old: "debug:beginner:0" }),
  bug("db-assign-if", "conditions", M(`
int lives = 3;
if (lives = 0) {
    printf("GAME OVER");
} else {
    printf("PLAY %d", lives);
}`), [["= karşılaştırmaz, değer atar", "= assigns, it does not compare"], ["else kısmı hiç yazılmamalıydı", "The else part should not exist"], ["lives eksi bir sayı olmalıydı", "lives should be a negative number"], ["printf iki kez kullanılamaz", "printf cannot be used twice"]],
    "lives = 0 oyuncunun bütün canlarını siler ve PLAY 0 yazar. Karşılaştırma için == gerekir.",
    "lives = 0 wipes out the player's lives and prints PLAY 0. Comparing needs ==.",
    { fix: [["lives = 0)", "lives == 0)"]], expect: "PLAY 3", old: "debug:beginner:1" }),
  bug("db-scanf-amp", "pointers", M(`
int age = 0;
scanf("%d", age);
printf("%d", age);`), [["scanf'e &age verilmeli", "scanf needs &age"], ["age float tipinde olmalı", "age should be a float"], ["scanf %s ile kullanılmalı", "scanf should use %s"], ["printf'e &age verilmeli", "printf needs &age"]],
    "scanf'in sayıyı yazabilmesi için kutunun adresini bilmesi gerekir. & \"adresi\" demektir.",
    "scanf must know the address of the box to write into it, and & means \"address of\".",
    { fix: [["\"%d\", age);\n    printf", "\"%d\", &age);\n    printf"]], stdin: "7", expect: "7", old: "debug:beginner:2" }),
  bug("db-off-by-one", "arrays", M(`
int a[5] = {1, 2, 3, 4, 5};
int sum = 0;
for (int i = 0; i <= 5; i++) {
    sum += a[i];
}
printf("%d", sum);`), [["Döngü bir eleman fazla okuyor", "The loop reads one element too many"], ["Döngü ilk elemanı atlıyor", "The loop skips the first element"], ["sum en başta 1 olmalıydı", "sum should have started at 1"], ["Dizide yalnızca dört sayı var", "The array only has four numbers"]],
    "5 elemanın numaraları 0'dan 4'e kadardır. i <= 5 olunca dizinin dışındaki a[5] de okunur. Doğrusu i < 5.",
    "Five elements are numbered 0 to 4. With i <= 5 it also reads a[5], which is outside. It should be i < 5.",
    { fix: [["i <= 5", "i < 5"]], expect: "15", old: "debug:beginner:3" }),
  bug("db-no-increment", "loops", M(`
int i = 0;
while (i < 3) {
    printf("%d", i);
}`), [["i hiç artmadığı için döngü bitmiyor", "i never grows so the loop never ends"], ["while yerine if yazılması gerekiyordu", "It should have been if instead of while"], ["i en başta 3 olarak verilmeliydi", "i should have been set to 3 at the start"], ["printf döngünün içinde kullanılamaz", "printf cannot be used inside the loop"]],
    "Döngünün bitişe yaklaşması gerekir. Sonuna i++ eklenmezse sonsuza kadar 0 yazar.",
    "A loop has to move towards its end. Without i++ it prints 0 forever.",
    { fix: [["i);\n    }", "i);\n        i++;\n    }"]], expect: "012", old: "debug:beginner:8" }),
  bug("db-stray-semi", "conditions", M(`
int temp = 10;
if (temp > 30); {
    printf("HOT");
}
printf("-");`), [["if satırının sonunda fazladan ; var", "There is an extra ; after the if"], ["temp > 30 yerine temp < 30 olmalı", "It should be temp < 30, not temp > 30"], ["if için mutlaka else de gerekir", "An if always needs an else as well"], ["Süslü parantezler ters yazılmış", "The braces are written backwards"]],
    "O ; if'i orada bitirir. Aşağıdaki blok koşuldan kopar ve hava 10 derece olsa da HOT yazar.",
    "That ; ends the if right there. The block below is cut off from the condition and prints HOT even at 10 degrees.",
    { fix: [["30); {", "30) {"]], expect: "-", old: "debug:intermediate:9" }),
  bug("db-string-char", "variables", M(`
char grade = "A";
printf("%c", grade);`), [["Tek harf için 'A' yazılmalı", "A single letter needs 'A'"], ["char yerine int yazılmalı", "int is needed, not char"], ["grade adı C'de yasaktır", "The name grade is reserved"], ["Büyük harf kullanılamaz", "Capital letters are not allowed"]],
    "Çift tırnak bir kelimedir, tek tırnak bir harf. char yalnızca tek harf tutar.",
    "Double quotes make a word, single quotes make one letter. A char holds only one letter.",
    { fix: [["\"A\"", "'A'"]], expect: "A", old: "debug:beginner:7" }),
  bug("db-format-float", "variables", M(`
double price = 3.5;
printf("%d", price);`), [["Ondalıklı sayı %f ile yazılır", "A decimal number needs %f"], ["price tamsayı ile bölünmeli", "price should be divided by an int"], ["printf ondalık sayı yazamaz", "printf cannot print decimals"], ["3.5 yerine 3,5 yazılmalı", "It should be 3,5 and not 3.5"]],
    "%d tamsayı bekler. Yanlış belirteç verince ekrana anlamsız bir sayı çıkar.",
    "%d expects an integer. With the wrong specifier a meaningless number appears.",
    { fix: [["%d", "%.1f"]], expect: "3.5", old: "debug:beginner:9" }),
  bug("db-sum-reset", "loops", M(`
int sum;
for (int i = 1; i <= 3; i++) {
    sum = 0;
    sum += i;
}
printf("%d", sum);`), [["sum her turda sıfırlanıyor", "sum is reset in every round"], ["i 0'dan başlaması gerekiyor", "i has to start from 0"], ["sum += i yerine sum = i olmalı", "It should be sum = i, not sum += i"], ["Döngü bir tur eksik dönüyor", "The loop runs one round short"]],
    "sum = 0 döngünün içinde kalınca önceki toplam her turda silinir ve geriye yalnızca 3 kalır. Sıfırlama döngüden önce yapılmalı.",
    "With sum = 0 inside the loop, the previous total is erased each round and only 3 remains. Reset it before the loop.",
    { fix: [["int sum;", "int sum = 0;"], ["        sum = 0;\n", ""]], expect: "6" }),
  bug("db-int-average", "operators", M(`
int a = 3, b = 4;
double avg = (a + b) / 2;
printf("%.1f", avg);`), [["Bölme tamsayılarla yapılıyor", "The division uses integers"], ["Önce bölüp sonra toplanmalı", "It should divide first, then add"], ["avg değişkeni int olmalı", "The avg variable should be int"], ["%.1f yerine %d kullanılmalı", "It should use %d, not %.1f"]],
    "7 / 2 iki tamsayıdır ve 3 verir, .5 daha avg'ye varmadan kaybolur. 2.0 ile bölmek yeter.",
    "7 / 2 uses two ints and gives 3, so the .5 is lost before it reaches avg. Dividing by 2.0 is enough.",
    { fix: [["/ 2;", "/ 2.0;"]], expect: "3.5" }),
  bug("db-braces", "conditions", M(`
int paid = 0;
if (paid)
    printf("OK ");
    printf("OPEN");
printf(".");`), [["{ } yok, OPEN koşula bağlı değil", "No { }, so OPEN ignores the if"], ["paid en başta 1 olmak zorunda", "paid must be 1 at the start"], ["OK ile OPEN yer değiştirmeli", "OK and OPEN should swap places"], ["if (paid) yerine if (!paid) olmalı", "It should be if (!paid), not if (paid)"]],
    "Parantezsiz if yalnızca bir satırı kapsar. Girinti insana bir şey söyler, C'ye hiçbir şey söylemez. Apple'ın 2014'teki ünlü \"goto fail\" açığı da buna benzer bir hataydı.",
    "An if without braces covers a single line. Indentation speaks to people and says nothing to C. Apple's famous \"goto fail\" bug in 2014 was a similar mistake.",
    { fix: [["if (paid)\n        printf(\"OK \");\n        printf(\"OPEN\");", "if (paid) {\n        printf(\"OK \");\n        printf(\"OPEN\");\n    }"]], expect: "." }),
  bug("db-and-or", "conditions", M(`
int age = 40;
if (age < 13 && age > 65) {
    printf("FREE");
}
age = 70;
if (age < 13 && age > 65) {
    printf("FREE");
}`), [["&& yerine || kullanılmalı", "It needs || instead of &&"], ["13 ile 65 yer değiştirmeli", "13 and 65 should swap places"], ["age iki kez değiştirilemez", "age cannot be changed twice"], ["else olmadan if çalışmaz", "if does not work without else"]],
    "Kimse aynı anda hem 13'ten küçük hem 65'ten büyük olamaz. Çocuklara veya yaşlılara ücretsiz demek için || gerekir.",
    "Nobody is both under 13 and over 65. Free for children or seniors needs ||.",
    { fix: [["if (age < 13 && age > 65) {\n        printf(\"FREE\");\n    }\n    age = 70;\n    if (age < 13 && age > 65)", "if (age < 13 || age > 65) {\n        printf(\"FREE\");\n    }\n    age = 70;\n    if (age < 13 || age > 65)"]], expect: "FREE" }),
  bug("db-loop-direction", "loops", M(`
for (int i = 3; i > 0; i++) {
    printf("%d", i);
    if (i > 20) break;
}`), [["Sayaç azalacakken artıyor", "The counter grows instead of shrinking"], ["i > 0 yerine i < 0 yazılmalı", "It should be i < 0 and not i > 0"], ["i en başta 0 olarak verilmeli", "i should be set to 0 at the start"], ["break yalnızca while içinde olur", "break is only allowed inside while"]],
    "3'ten geriye sayılmak isteniyor ama i++ sayıyı büyütüyor. i > 0 hep doğru kalır, i-- olmalı.",
    "It wants to count down from 3 but i++ makes it bigger. i > 0 stays true, so it should be i--.",
    { fix: [["i++", "i--"]], expect: "321" }),
  bug("db-divide-zero", "operators", M(`
int total = 10;
int people = 0;
printf("%d", total / people);`), [["Sayı sıfıra bölünüyor", "A number is divided by zero"], ["total daha küçük olmalı", "total should be smaller"], ["/ yerine % kullanılmalı", "It should use %, not /"], ["Sonuç int'e sığmıyor", "The result does not fit an int"]],
    "Sıfıra bölme programı çökertir. Bölmeden önce people > 0 mı diye bakmak gerekir.",
    "Dividing by zero crashes the program. Check that people > 0 before dividing.",
    { fix: [["total / people", "people > 0 ? total / people : 0"]], expect: "0", old: "debug:beginner:6" }),
  bug("db-switch-break", "conditions", M(`
int day = 1;
switch (day) {
    case 1: printf("Mon ");
    case 2: printf("Tue ");
    case 3: printf("Wed ");
}`), [["case sonlarında break eksik", "break is missing after the cases"], ["day 0'dan başlamak zorunda", "day has to start from 0"], ["switch sayılarla çalışmaz", "switch does not work with numbers"], ["case 1 en sona yazılmalı", "case 1 should be written last"]],
    "break olmayınca switch alttaki satırlara akar ve bütün günleri yazar.",
    "Without break, switch falls into the lines below and prints every day.",
    { fix: [["\"Mon \");", "\"Mon \"); break;"], ["\"Tue \");", "\"Tue \"); break;"]], expect: "Mon", old: "debug:intermediate:0" })
];
