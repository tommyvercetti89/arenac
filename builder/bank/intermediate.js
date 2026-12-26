// Orta: diziler, string'ler, fonksiyonlar ve iç içe döngüler.
const { M, F, out, fill, why } = require("./dsl");

module.exports = [
  // Diziler
  out("i-arr-index", "arrays", M(`
int a[] = {10, 20, 30, 40};
int i = 1;
printf("%d", a[i + 1]);`), ["30", "20", "21", "40"],
    "Dizi sayımı 0'dan başlar. a[2] üçüncü elemandır, yani 30. a[i] + 1 yazsaydık 21 olurdu.",
    "Arrays count from 0. a[2] is the third element, 30. Writing a[i] + 1 would give 21.", { old: "beginner:16" }),
  out("i-arr-zero", "arrays", M(`
int a[5] = {10, 20};
printf("%d %d", a[1], a[2]);`), ["20 0", "10 20", "20 20", "20 10"],
    "Başlangıç listesi kısa kalırsa kalan elemanlar 0 olur.",
    "When the initializer list is short, the remaining elements become 0.", { old: "beginner:17" }),
  out("i-arr-as-index", "arrays", M(`
int a[] = {2, 0, 3, 1};
printf("%d", a[a[0]]);`), ["3", "2", "0", "1"],
    "İçten dışa oku: a[0] = 2, sonra a[2] = 3.",
    "Read from the inside out: a[0] = 2, then a[2] = 3."),
  out("i-arr-shift", "arrays", M(`
int a[] = {1, 2, 3, 4};
for (int i = 0; i < 3; i++) {
    a[i] = a[i + 1];
}
for (int i = 0; i < 4; i++) printf("%d", a[i]);`), ["2344", "2341", "2340", "1123"],
    "Her eleman sağındakini alır. Son elemana dokunulmadığı için 4 iki kez görünür.",
    "Each element takes the one on its right. The last one is never touched, so 4 appears twice."),
  out("i-arr-spread", "arrays", M(`
int a[] = {1, 2, 3, 4};
for (int i = 1; i < 4; i++) {
    a[i] = a[i - 1];
}
for (int i = 0; i < 4; i++) printf("%d", a[i]);`), ["1111", "1123", "1234", "4123"],
    "a[1], a[0]'ı alır ve 1 olur. a[2] de artık 1 olan a[1]'i alır. Değer domino gibi yayılır. Sağa kaydırmak için sondan başlamak gerekir.",
    "a[1] copies a[0] and becomes 1, then a[2] copies that 1, and so on like dominoes. To shift right you must start from the end."),
  fill("i-arr-shift-right", "arrays", ["Diziyi sağa kaydırıp 0123 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to shift the array right and print 0123?"], M(`
int a[] = {1, 2, 3, 4};
for (___) {
    a[i] = a[i - 1];
}
a[0] = 0;
for (int i = 0; i < 4; i++) printf("%d", a[i]);`), ["int i = 3; i > 0; i--", "int i = 1; i < 4; i++", "int i = 3; i > 1; i--", "int i = 1; i < 3; i++"], "0123",
    "Sondan başlayınca her değer üzerine yazılmadan önce taşınmış olur.",
    "Starting from the end moves each value before it gets overwritten."),
  fill("i-arr-last", "arrays", ["Dizinin son elemanını (8) yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to print the last element (8)?"], M(`
int a[] = {5, 6, 7, 8};
int n = 4;
printf("%d", a[___]);`), ["n - 1", "0", "n - 2", "n / 2"], "8",
    "Numaralar 0'dan başladığı için 4 elemanlı dizinin son numarası 3'tür. a[n] dizinin dışına çıkardı.",
    "Numbering starts at 0, so the last index of 4 elements is 3. a[n] would fall outside the array."),
  fill("i-arr-reverse", "arrays", ["Diziyi ters çevirip 4321 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to reverse the array and print 4321?"], M(`
int a[] = {1, 2, 3, 4};
int n = 4;
for (int i = 0; i < ___; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}
for (int i = 0; i < n; i++) printf("%d", a[i]);`), ["n / 2", "n", "n - 1", "1"], "4321",
    "Yarıya kadar gitmek yeter. n'ye kadar gidersen her çifti iki kez takas eder, diziyi eski hâline döndürürsün.",
    "Going halfway is enough. Go all the way to n and you swap each pair twice, ending up where you started."),
  why("i-arr-dup", "arrays", ["Kod neyi kontrol eder?", "What does this code check?"], F(`
int flag = 0;
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        if (a[i] == a[j]) flag = 1;
    }
}`), [["Tekrar eden eleman var mı", "Whether any element repeats"], ["Dizi sıralı mı", "Whether the array is sorted"], ["Bütün elemanlar eşit mi", "Whether all elements are equal"], ["Dizi tersiyle aynı mı", "Whether it reads the same backwards"]],
    "j = i + 1'den başladığı için her çift bir kez karşılaştırılır. Tek bir eşit çift bile flag'i kaldırır.",
    "j starts at i + 1, so each pair is compared once. A single equal pair raises the flag.",
    { check: ["int n = 4; int a[] = {3, 1, 4, 1};\n@CODE@\nprintf(\"%d\", flag);", "1"] }),
  why("i-arr-sorted", "arrays", ["ok ne zaman 1 olarak kalır?", "When does ok stay 1?"], F(`
int ok = 1;
for (int i = 0; i < n - 1; i++) {
    if (a[i] > a[i + 1]) ok = 0;
}`), [["Dizi küçükten büyüğe sıralıysa", "If the array goes from small to large"], ["Dizi büyükten küçüğe sıralıysa", "If the array goes from large to small"], ["Dizide tekrar yoksa", "If there are no repeats"], ["İlk eleman en büyükse", "If the first element is the largest"]],
    "Yan yana iki elemandan soldaki büyükse sıra bozulmuştur. Hiç böyle bir çift yoksa dizi sıralıdır.",
    "If the left one of two neighbours is larger, the order is broken. No such pair means the array is sorted.",
    { check: ["int n = 4; int a[] = {1, 2, 2, 9};\n@CODE@\nprintf(\"%d\", ok);", "1"] }),
  out("i-arr-count", "arrays", M(`
int votes[] = {1, 2, 1, 3, 1, 2};
int count[4] = {0};
for (int i = 0; i < 6; i++) {
    count[votes[i]]++;
}
printf("%d %d %d", count[1], count[2], count[3]);`), ["3 2 1", "1 2 3", "6 6 6", "3 3 0"],
    "Oyun kendisi sayacın numarası olur. Üç kişi 1'e, iki kişi 2'ye, bir kişi 3'e oy vermiş.",
    "Each vote is used as the index of a counter. Three people chose 1, two chose 2 and one chose 3."),
  out("i-arr-max-index", "arrays", M(`
int a[] = {4, 9, 2, 7};
int m = 0;
for (int i = 1; i < 4; i++) {
    if (a[i] > a[m]) m = i;
}
printf("%d", m);`), ["1", "9", "3", "0"],
    "m değeri değil, yeri tutar. En büyük eleman 9 ve onun yeri 1.",
    "m stores the position, not the value. The largest element is 9 and it sits at index 1."),
  fill("i-arr-avg", "arrays", ["Ortalamanın 2.5 çıkması için boşluğa ne gelmeli?", "What goes in the blank so the average is 2.5?"], M(`
int a[] = {1, 2, 3, 4};
int sum = 0;
for (int i = 0; i < 4; i++) sum += a[i];
double avg = ___;
printf("%.1f", avg);`), ["sum / 4.0", "sum / 4", "sum % 4", "sum * 4"], "2.5",
    "10 / 4 iki tamsayıdır ve 2 verir. 4.0 yazınca bölme ondalıklı yapılır.",
    "10 / 4 uses two ints and gives 2. With 4.0 the division keeps its fraction."),
  out("i-arr-2d", "arrays", M(`
int seats[2][3] = {{1, 0, 1}, {0, 0, 1}};
int empty = 0;
for (int r = 0; r < 2; r++)
    for (int c = 0; c < 3; c++)
        if (seats[r][c] == 0) empty++;
printf("%d", empty);`), ["3", "2", "6", "1"],
    "Sinema salonu gibi düşün: 0 boş, 1 dolu koltuk. İki satırda toplam üç tane 0 var.",
    "Think of a cinema: 0 is a free seat and 1 is taken. The two rows hold three zeros."),
  out("i-arr-diagonal", "arrays", M(`
int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int sum = 0;
for (int i = 0; i < 3; i++) sum += m[i][i];
printf("%d", sum);`), ["15", "45", "6", "12"],
    "Satır ve sütun numarası aynı olan kutular köşegendir: 1 + 5 + 9 = 15.",
    "Cells whose row equals their column form the diagonal: 1 + 5 + 9 = 15."),
  fill("i-arr-column", "arrays", ["Ortadaki sütunun toplamını (15) bulmak için boşluğa ne gelmeli?", "What goes in the blank to sum the middle column (15)?"], M(`
int m[3][3] = {{1, 2, 3}, {4, 5, 7}, {7, 8, 9}};
int sum = 0;
for (int i = 0; i < 3; i++) sum += ___;
printf("%d", sum);`), ["m[i][1]", "m[1][i]", "m[i][2]", "m[0][i]"], "15",
    "Sütun sabit kalır (1), satır değişir (i): 2 + 5 + 8 = 15. m[1][i] orta satırı toplar ve 16 verirdi.",
    "The column stays fixed (1) while the row moves (i): 2 + 5 + 8 = 15. m[1][i] would sum the middle row and give 16."),

  // String'ler
  out("i-str-char", "strings", M(`
char name[] = "ArenaC";
printf("%c", name[1]);`), ["r", "A", "e", "C"],
    "String de bir dizidir ve sayım 0'dan başlar. 1 numaralı harf r'dir.",
    "A string is an array too and counting starts at 0. Letter number 1 is r.", { old: "beginner:38" }),
  out("i-str-len", "strings", M(`
char word[] = "kedi";
printf("%d %d", (int)strlen(word), (int)sizeof(word));`), ["4 5", "4 4", "5 5", "5 4"],
    "strlen görünen harfleri sayar. sizeof sondaki gizli bitiş işaretini ('\\0') de sayar.",
    "strlen counts the visible letters. sizeof also counts the hidden end marker ('\\0').", { old: "intermediate:7" }),
  out("i-str-cut", "strings", M(`
char s[] = "programlama";
s[7] = '\\0';
printf("%s", s);`), ["program", "programlama", "programl", "lama"],
    "'\\0' string'in bittiği yerdir. 7 numaralı yere konunca ilk 7 harf görünür, gerisi bellekte dursa da yazılmaz.",
    "'\\0' marks where a string ends. Placed at index 7 it leaves the first 7 letters visible, even though the rest is still in memory.", { old: "beginner:15" }),
  why("i-str-count", "strings", ["Bu kod n'de neyi bulur?", "What does this code find in n?"], F(`
int n = 0;
for (int i = 0; s[i] != '\\0'; i++) {
    if (s[i] == 'a') n++;
}`), [["Kaç tane a harfi olduğunu", "How many letters a there are"], ["İlk a harfinin yerini", "Where the first a is"], ["String'in uzunluğunu", "The length of the string"], ["a olmayan harf sayısını", "How many letters are not a"]],
    "String'in sonuna kadar gidilir ve a görüldükçe n artar.",
    "It walks to the end of the string and bumps n for each a.",
    { check: ["char s[] = \"araba\";\n@CODE@\nprintf(\"%d\", n);", "3"] }),
  why("i-str-palin", "strings", ["ok hangi kelime için 1 kalır?", "For which word does ok stay 1?"], F(`
int ok = 1;
int n = strlen(s);
for (int i = 0; i < n / 2; i++) {
    if (s[i] != s[n - 1 - i]) ok = 0;
}`), ["kayak", "kitap", "araba", "masal"],
    "İlk harf sonuncuyla, ikinci harf sondan ikinciyle karşılaştırılır. kayak tersten de kayak okunur.",
    "The first letter is compared with the last, the second with the one before last. kayak reads the same backwards.",
    { check: ["char *w[] = {\"kayak\", \"kitap\", \"araba\", \"masal\"};\nfor (int k = 0; k < 4; k++) { char *s = w[k]; @CODE@ printf(\"%d\", ok); }", "1000"] }),
  fill("i-str-loop", "strings", ["Kelimenin bütün harflerini yazıp durması için boşluğa ne gelmeli?", "What goes in the blank so it prints every letter and stops?"], M(`
char s[] = "zar";
for (int i = 0; ___; i++) {
    printf("%c", s[i]);
}`), ["s[i] != '\\0'", "s[i] == '\\0'", "s[i] != 'r'", "i < 2"], "zar",
    "String'in bittiğini '\\0' söyler. Uzunluğu bilmesen de bu koşul her kelimede çalışır.",
    "'\\0' tells you the string is over. This condition works for any word even if you do not know its length."),
  out("i-str-upper", "strings", M(`
char s[] = "cok";
for (int i = 0; s[i]; i++) {
    s[i] = s[i] - 'a' + 'A';
}
printf("%s", s);`), ["COK", "cok", "Cok", "abc"],
    "s[i] - 'a' harfin alfabedeki sırasını verir. 'A' eklenince aynı sıradaki büyük harfe ulaşılır.",
    "s[i] - 'a' gives the letter's place in the alphabet. Adding 'A' lands on the capital letter at the same place."),
  out("i-str-caesar", "strings", M(`
char s[] = "abc";
for (int i = 0; s[i]; i++) {
    s[i] = s[i] + 1;
}
printf("%s", s);`), ["bcd", "abc", "abd", "zab"],
    "Her harf bir sonrakine kayar. Bu, bilinen en eski şifrelerden Sezar şifresinin en basit hâlidir.",
    "Every letter moves to the next one. This is the simplest form of the Caesar cipher, one of the oldest known ciphers."),
  fill("i-str-decrypt", "strings", ["\"dbu\" şifresini çözüp cat yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to decrypt \"dbu\" and print cat?"], M(`
char s[] = "dbu";
for (int i = 0; s[i]; i++) {
    s[i] = s[i] ___ 1;
}
printf("%s", s);`), ["-", "+", "*", "/"], "cat",
    "Şifrelerken 1 ileri gidildiyse çözerken 1 geri gidilir. Şifre çözmek, şifrelemenin tersini yapmaktır.",
    "If encryption moved 1 forward, decryption moves 1 back. Decrypting means undoing the encryption."),
  why("i-str-compare", "strings", ["a ve b aynı kelimeyi tutuyor mu diye bakmanın doğru yolu hangisi?", "What is the right way to check that a and b hold the same word?"], F(`
char a[] = "elma";
char b[] = "elma";
if (/* ? */) printf("OK");`), ["strcmp(a, b) == 0", "a == b", "strcmp(a, b) == 1", "a = b"],
    "a == b kelimeleri değil, bellekteki adresleri karşılaştırır. strcmp harf harf bakar ve aynıysa 0 döndürür, yani fark yok der.",
    "a == b compares addresses in memory and ignores the letters. strcmp checks letter by letter and returns 0 when there is no difference.",
    { old: "intermediate:39", check: ["char a[] = \"elma\"; char b[] = \"elma\";\nif (strcmp(a, b) == 0) printf(\"OK\");", "OK"] }),
  out("i-str-digits", "strings", M(`
char s[] = "42";
int n = 0;
for (int i = 0; s[i]; i++) {
    n = n * 10 + (s[i] - '0');
}
printf("%d", n + 1);`), ["43", "421", "7", "53"],
    "Önce n = 4, sonra 4 * 10 + 2 = 42. Yazı artık gerçek bir sayıdır, 1 eklenince 43 olur.",
    "First n = 4, then 4 * 10 + 2 = 42. The text is now a real number, so adding 1 gives 43."),
  out("i-str-space", "strings", M(`
char s[] = "bir iki uc";
int words = 1;
for (int i = 0; s[i]; i++) {
    if (s[i] == ' ') words++;
}
printf("%d", words);`), ["3", "2", "10", "1"],
    "Kelime sayısı, boşluk sayısından bir fazladır. words bu yüzden 1'den başlar.",
    "There is one more word than there are spaces, which is why words starts at 1."),

  // Fonksiyonlar
  out("i-fn-copy", "functions", M(`
int x = 5;
add_one(x);
printf("%d", x);`, `
void add_one(int n) {
    n++;
}`), ["5", "6", "1", "0"],
    "Fonksiyon x'in kopyasını alır ve kopyayı artırır. Asıl x yerinde durur.",
    "The function gets a copy of x and bumps the copy. The real x stays put.", { old: "beginner:27" }),
  fill("i-fn-return", "functions", ["x'in 6 olması için boşluğa ne gelmeli?", "What goes in the blank so x becomes 6?"], M(`
int x = 5;
___;
printf("%d", x);`, `
int add_one(int n) {
    return n + 1;
}`), ["x = add_one(x)", "add_one(x)", "add_one(6)", "x = add_one(6)"], "6",
    "Fonksiyon sonucu geri verir ama onu bir yere koymak senin işin. Sadece add_one(x) yazarsan sonuç çöpe gider.",
    "The function hands back a result and storing it is your job. Calling add_one(x) alone throws the result away."),
  out("i-fn-nested", "functions", M(`
printf("%d", twice(twice(3)));`, `
int twice(int n) {
    return n * 2;
}`), ["12", "6", "9", "18"],
    "İçteki çağrı önce çalışır: twice(3) = 6. Sonra twice(6) = 12.",
    "The inner call runs first: twice(3) = 6. Then twice(6) = 12."),
  out("i-fn-early", "functions", M(`
printf("%d", check(12));`, `
int check(int n) {
    if (n > 10) return 1;
    if (n > 5) return 2;
    return 3;
}`), ["1", "2", "3", "123"],
    "return fonksiyonu o anda bitirir. İlk koşul doğru olduğu için ötekilere sıra gelmez.",
    "return ends the function on the spot. The first condition is true, so the others are never reached."),
  why("i-fn-prime", "functions", ["Fonksiyon n için ne söyler? (n 2 veya daha büyük)", "What does the function say about n? (n is 2 or more)"], F(`
int test(int n) {
    for (int i = 2; i < n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}`), [["n asal mı", "Whether n is prime"], ["n çift mi", "Whether n is even"], ["n tek mi", "Whether n is odd"], ["n'nin kaç böleni var", "How many divisors n has"]],
    "2'den n - 1'e kadar bir bölen bulunursa 0 döner. Hiç bulunmazsa sayı asaldır.",
    "If any divisor turns up between 2 and n - 1 it returns 0. If none does, the number is prime.",
    { check: ["for (int n = 2; n <= 11; n++) printf(\"%d\", test(n));", "1101010001"] }),
  why("i-fn-mystery-abs", "functions", ["f(n) neyi verir?", "What does f(n) return?"], F(`
int f(int n) {
    if (n < 0) return -n;
    return n;
}`), [["n'nin mutlak değerini", "The absolute value of n"], ["n'nin negatifini", "The negative of n"], ["Her zaman 0 veya 1", "Always 0 or 1"], ["n'nin karesini", "The square of n"]],
    "Negatifse işareti çevrilir, değilse olduğu gibi kalır. Yani sayının sıfıra uzaklığı.",
    "A negative number gets its sign flipped and others stay as they are. That is the distance from zero.",
    { check: ["printf(\"%d %d %d\", f(-4), f(4), f(0));", "4 4 0"] }),
  why("i-fn-clamp", "functions", ["volume(130) ne döndürür?", "What does volume(130) return?"], F(`
int volume(int v) {
    if (v < 0) return 0;
    if (v > 100) return 100;
    return v;
}`), ["100", "130", "0", "30"],
    "Değer 0 ile 100 arasına sıkıştırılır. Ses düğmesini ne kadar çevirirsen çevir 100'ü geçmez.",
    "The value is squeezed between 0 and 100. Turn the knob as far as you like, it never passes 100.",
    { check: ["printf(\"%d\", volume(130));", "100"] }),
  fill("i-fn-power", "functions", ["2'nin 5. kuvvetini (32) hesaplamak için boşluğa ne gelmeli?", "What goes in the blank to compute 2 to the power 5 (32)?"], M(`
printf("%d", power(2, 5));`, `
int power(int base, int exp) {
    int result = ___;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}`), ["1", "0", "base", "exp"], "32",
    "Çarpmada başlangıç değeri 1'dir. 0 ile başlarsan sonuç hep 0 kalır, base ile başlarsan bir fazla çarpmış olursun.",
    "A running product starts at 1. Start at 0 and it stays 0, start at base and you multiply once too often."),
  out("i-fn-static", "scope", M(`
hit();
hit();
hit();`, `
void hit() {
    static int count = 0;
    count++;
    printf("%d", count);
}`), ["123", "111", "012", "333"],
    "static değişken fonksiyon bitince silinmez, bir sonraki çağrıda kaldığı yerden devam eder.",
    "A static variable survives the end of the function and picks up where it left off on the next call.", { old: "intermediate:18" }),
  out("i-fn-local", "scope", M(`
hit();
hit();
hit();`, `
void hit() {
    int count = 0;
    count++;
    printf("%d", count);
}`), ["111", "123", "000", "012"],
    "count her çağrıda yeniden doğar ve 0'dan başlar. Hatırlaması için static olması gerekirdi.",
    "count is born again on every call and starts at 0. To remember, it would have to be static."),
  out("i-scope-shadow", "scope", M(`
int x = 5;
{
    int x = 10;
    x++;
}
printf("%d", x);`), ["5", "10", "11", "6"],
    "İçerideki x, aynı adlı başka bir değişkendir ve süslü parantez kapanınca yok olur.",
    "The inner x is a different variable with the same name and it disappears when the brace closes.", { old: "beginner:26" }),
  out("i-scope-global", "scope", M(`
earn(10);
earn(5);
printf("%d", total);`, `
int total = 0;

void earn(int n) {
    total += n;
}`), ["15", "0", "5", "10"],
    "total fonksiyonların dışında tanımlı olduğu için herkes aynı değişkeni görür.",
    "total is defined outside the functions, so everyone shares the same variable."),
  why("i-scope-who", "scope", ["g() neden 1 yazar?", "Why does g() print 1?"], M(`
f();`, `
int a = 1;

void g() { printf("%d", a); }

void f() {
    int a = 2;
    g();
}`), [["g yalnızca dıştaki a'yı görür", "g only sees the outer a"], ["f'deki a hiç oluşmaz", "the a in f is never created"], ["g, f'den önce çalışır", "g runs before f"], ["a sabit bir değerdir", "a is a constant"]],
    "Bir fonksiyon, onu çağıranın yerel değişkenlerini göremez. g yazıldığı yerden bakar ve dıştaki a'yı bulur.",
    "A function cannot see its caller's local variables. g looks from where it was written and finds the outer a.",
    { old: "expert:26", check: ["", "1"] }),

  // İç içe döngüler ve izleme
  out("i-loop-pairs", "loops", M(`
int n = 0;
for (int i = 0; i < 4; i++) {
    for (int j = i + 1; j < 4; j++) {
        n++;
    }
}
printf("%d", n);`), ["6", "16", "12", "4"],
    "4 kişi birbiriyle birer kez tokalaşırsa kaç tokalaşma olur sorusu: 3 + 2 + 1 = 6.",
    "Four people each shake hands once with everyone else: 3 + 2 + 1 = 6 handshakes."),
  out("i-loop-digit-sum", "loops", M(`
int n = 482;
int sum = 0;
while (n > 0) {
    sum += n % 10;
    n /= 10;
}
printf("%d", sum);`), ["14", "482", "12", "284"],
    "% 10 son basamağı alır, / 10 onu siler. 2 + 8 + 4 = 14.",
    "% 10 grabs the last digit and / 10 removes it. 2 + 8 + 4 = 14."),
  out("i-loop-reverse", "loops", M(`
int n = 123;
int r = 0;
while (n > 0) {
    r = r * 10 + n % 10;
    n /= 10;
}
printf("%d", r);`), ["321", "123", "6", "3210"],
    "r sırayla 3, 32, 321 olur. Her turda sola bir basamak yer açılır, son basamak oraya konur.",
    "r becomes 3, 32, 321. Each round makes room for one digit and drops the last digit in."),
  out("i-loop-two-ends", "loops", M(`
int left = 0, right = 9;
int steps = 0;
while (left < right) {
    left++;
    right -= 2;
    steps++;
}
printf("%d", steps);`), ["3", "9", "4", "5"],
    "(1,7), (2,5), (3,3). Üçüncü adımda buluşurlar ve döngü biter.",
    "(1,7), (2,5), (3,3). They meet at the third step and the loop ends."),
  out("i-loop-while-post", "loops", M(`
int i = 3;
while (i--) {
    printf("%d", i);
}`), ["210", "321", "3210", "21"],
    "Koşulda eski değer kontrol edilir, içeride azalmış değer yazılır. i 1 iken koşul doğrudur ve 0 yazılır.",
    "The condition checks the old value and the body prints the reduced one. When i is 1 the check passes and 0 is printed.", { old: "beginner:8" }),
  why("i-loop-inner-break", "loops", ["break hangi döngüyü bitirir?", "Which loop does break end?"], F(`
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) break;
        printf("*");
    }
}`), [["Yalnızca içteki döngüyü", "Only the inner loop"], ["İki döngüyü birden", "Both loops"], ["Yalnızca dıştaki döngüyü", "Only the outer loop"], ["Bütün programı", "The whole program"]],
    "break en yakın döngüden çıkarır. Dış döngü 3 kez dönmeye devam eder ve toplam 3 yıldız yazılır.",
    "break leaves the nearest loop. The outer loop still runs 3 times, so 3 stars are printed.",
    { check: ["@CODE@", "***"] }),
  fill("i-loop-times-table", "loops", ["7 çarpım tablosunun ilk üçünü (7 14 21) yazması için boşluğa ne gelmeli?", "What goes in the blank to print the first three multiples of 7 (7 14 21)?"], M(`
for (int i = 1; i <= 3; i++) {
    printf("%d ", ___);
}`), ["i * 7", "i + 7", "7", "i % 7"], "7 14 21",
    "i sırayla 1, 2, 3 olur ve her biri 7 ile çarpılır.",
    "i goes 1, 2, 3 and each one is multiplied by 7."),
  out("i-cond-fall", "conditions", M(`
int level = 2;
int gold = 0;
switch (level) {
    case 3: gold += 100;
    case 2: gold += 50;
    case 1: gold += 10;
}
printf("%d", gold);`), ["60", "50", "160", "10"],
    "break olmadığı için case 2'den girip aşağı akar: 50 + 10. Burada bilerek yapılmış, üst seviye alt seviyelerin ödülünü de alıyor.",
    "There is no break, so it enters at case 2 and falls down: 50 + 10. Here it is on purpose: higher levels also get the lower rewards.", { old: "beginner:9" }),
  out("i-op-short", "operators", M(`
int a = 0;
int b = 5;
if (a && ++b) {
    printf("X");
}
printf("%d", b);`), ["5", "6", "X6", "X5"],
    "a yanlış olunca sonuç belli olur ve && sağ tarafa hiç bakmaz. ++b çalışmaz.",
    "Once a is false the answer is settled and && never looks at the right side. ++b does not run.", { old: "beginner:6" }),
  why("i-op-guard", "operators", ["n != 0 kontrolü neden başa yazılmış?", "Why is the n != 0 check written first?"], F(`
if (n != 0 && total / n > 10) {
    printf("OK");
}`), [["n 0 iken bölme yapılmasın diye", "So the division is skipped when n is 0"], ["Kod daha kısa olsun diye", "To make the code shorter"], ["total sıfırlanmasın diye", "So total is not reset"], ["Sıranın bir önemi yok", "The order does not matter"]],
    "&& soldan sağa çalışır ve sol yanlışsa durur. Bu sıra sıfıra bölmeyi engeller, ters yazılsa program çökerdi.",
    "&& works left to right and stops when the left is false. This order prevents division by zero, and reversing it would crash.",
    { check: ["int n = 0, total = 50;\n@CODE@\nprintf(\"-\");", "-"] }),
  fill("i-op-range", "operators", ["x, 1 ile 5 arasındaysa IN yazmalı. x 10 olduğuna göre ekrana OUT gelmesi için boşluğa ne yazılmalı?", "It should print IN when x is between 1 and 5. With x at 10 it must print OUT. What goes in the blank?"], M(`
int x = 10;
if (___) {
    printf("IN");
} else {
    printf("OUT");
}`), ["1 < x && x < 5", "1 < x || x < 5", "1 < x < 5", "1 < x"], "OUT",
    "İki koşul da tutmalı, bu yüzden && gerekir. 1 < x < 5 matematikteki gibi okunmaz: önce 1 < 10 hesaplanır ve 1 çıkar, sonra 1 < 5 doğru olur. Yeni derleyicilerin bir kısmı bu yazımı hata sayar.",
    "Both conditions must hold, so it needs &&. 1 < x < 5 does not read like maths: 1 < 10 gives 1 first and then 1 < 5 is true. Some newer compilers reject it as an error.", { old: "advanced:13" }),

  // Struct ve mantık
  out("i-struct-sum", "structs", M(`
struct Item tea = {15, 4};
printf("%d", tea.price * tea.count);`, `
struct Item {
    int price;
    int count;
};`), ["60", "19", "15", "4"],
    "struct, birbiriyle ilgili bilgileri tek pakette toplar. 15 liralık çaydan 4 tane: 60.",
    "A struct keeps related facts in one package. Four teas at 15 each make 60.", { old: "beginner:39" }),
  out("i-struct-copy", "structs", M(`
struct Point p = {10, 20};
struct Point q = p;
q.x = 99;
printf("%d %d", p.x, q.x);`, `
struct Point { int x; int y; };`), ["10 99", "99 99", "10 10", "99 10"],
    "q = p bütün paketi kopyalar. Kopyadaki değişiklik asıl pakete dokunmaz.",
    "q = p copies the whole package. Changing the copy leaves the original alone.", { old: "advanced:23" }),
  why("i-logic-second", "logic", ["Hangi dizi için second doğru sonucu (ikinci en büyük) verMEZ?", "For which array does second NOT give the second largest value?"], F(`
int first = a[0], second = -1;
for (int i = 1; i < 3; i++) {
    if (a[i] > first) {
        second = first;
        first = a[i];
    }
}`), ["{9, 5, 7}", "{1, 5, 9}", "{5, 1, 9}", "{2, 3, 4}"],
    "En büyük baştaysa koşul hiç doğru olmaz ve second -1 kalır. Eksik olan, first'ten küçük ama second'dan büyük sayıları yakalayan bir else if.",
    "If the largest comes first the condition is never true and second stays -1. What is missing is an else if for values between second and first.",
    { check: ["int all[4][3] = {{9, 5, 7}, {1, 5, 9}, {5, 1, 9}, {2, 3, 4}};\nfor (int k = 0; k < 4; k++) { int *a = all[k]; @CODE@ printf(\"%d \", second); }", "-1 5 5 3"] }),
  out("i-logic-password", "logic", M(`
int secret = 742;
int tries[] = {111, 742, 555, 742};
int used = 0;
for (int i = 0; i < 4; i++) {
    used++;
    if (tries[i] == secret) break;
}
printf("%d", used);`), ["2", "4", "1", "3"],
    "İkinci denemede şifre tutar ve break ile çıkılır.",
    "The second try matches and break leaves the loop."),
  fill("i-logic-lock", "logic", ["Üç yanlış denemeden sonra hesap kilitlenmeli (LOCKED). Boşluğa ne gelmeli?", "The account must lock after three wrong tries (LOCKED). What goes in the blank?"], M(`
int wrong = 0;
for (int i = 0; i < 3; i++) {
    wrong++;
    if (___) {
        printf("LOCKED");
    }
}`), ["wrong == 3", "wrong >= 2", "wrong > 3", "i == 3"], "LOCKED",
    "wrong sırayla 1, 2, 3 olur ve kilit üçüncüde devreye girer. >= 2 iki kez yazardı, i ise 3'e hiç ulaşmaz.",
    "wrong goes 1, 2, 3 and the lock kicks in on the third. >= 2 would print twice, and i never reaches 3."),
  why("i-logic-gcd-table", "logic", ["Kod ekrana ne yazar?", "What does the code print?"], M(`
int a = 12, b = 18;
int d = a;
while (a % d != 0 || b % d != 0) {
    d--;
}
printf("%d", d);`), ["6", "12", "2", "36"],
    "d 12'den aşağı iner ve ikisini de bölen ilk sayıda durur. Bu, en büyük ortak bölendir.",
    "d walks down from 12 and stops at the first number that divides both. That is the greatest common divisor.", { check: ["", "6"] }),
  out("i-logic-streak", "logic", M(`
int days[] = {1, 1, 0, 1, 1, 1, 0};
int now = 0, best = 0;
for (int i = 0; i < 7; i++) {
    if (days[i]) now++;
    else now = 0;
    if (now > best) best = now;
}
printf("%d", best);`), ["3", "5", "0", "2"],
    "Gün kaçırılınca sayaç sıfırlanır, en iyi seri best içinde kalır. En uzun kesintisiz seri 3 gün.",
    "Missing a day resets the counter while best keeps the record. The longest unbroken run is 3 days."),
  why("i-logic-early-return", "logic", ["Fonksiyon aranan sayı yoksa -1 vermeli. Hata nerede?", "The function should give -1 when the key is missing. What is wrong?"], F(`
int find(int *a, int n, int key) {
    for (int i = 0; i < n; i++) {
        if (a[i] == key) return i;
        else return -1;
    }
    return -1;
}`), [["Yalnızca ilk elemana bakıp çıkıyor", "It leaves after checking the first element"], ["Döngü bir eleman fazla dönüyor", "The loop runs one element too far"], ["Bulunca değil, bulamayınca devam ediyor", "It continues only when it finds nothing"], ["-1 yerine 0 döndürmesi gerekiyor", "It should return 0 instead of -1"]],
    "else return -1 daha ilk turda fonksiyonu bitirir. \"Yok\" diyebilmek için bütün elemanlara bakmış olmak gerekir.",
    "else return -1 ends the function in the very first round. You can only say \"not here\" after looking at every element.",
    { check: ["int a[] = {4, 7}; printf(\"%d %d\", find(a, 2, 4), find(a, 2, 7));", "0 -1"] })
];
