// Uzman: düşünmeyi gerektiren problemler. Zorluk C'nin tuzaklarından değil, mantıktan gelir.
const { M, F, out, fill, why } = require("./dsl");

module.exports = [
  // Mantık bulmacaları
  out("e-lockers", "logic", M(`
int open[11] = {0};
for (int s = 1; s <= 10; s++)
    for (int d = s; d <= 10; d += s)
        open[d] = !open[d];
for (int d = 1; d <= 10; d++)
    if (open[d]) printf("%d ", d);`), ["1 4 9", "2 3 5 7", "1 3 5 7 9", "2 4 6 8 10"],
    "Her dolap, bölen sayısı kadar çevrilir. Bölen sayısı yalnızca kare sayılarda tek olduğu için onlar açık kalır.",
    "Each locker is flipped once per divisor. Only square numbers have an odd number of divisors, so they stay open."),
  out("e-josephus", "logic", M(`
int alive = 0;
for (int n = 2; n <= 5; n++) {
    alive = (alive + 2) % n;
}
printf("%d", alive + 1);`), ["3", "5", "1", "4"],
    "alive sırayla 0, 2, 0, 2 olur, 1 eklenince 3. Çemberdeki 5 kişiden her ikincinin çıktığı Josephus oyununda son kalan 3. kişidir.",
    "alive goes 0, 2, 0, 2 and adding 1 gives 3. In the Josephus game with 5 people, removing every second one, person 3 is the last standing."),
  why("e-knights", "logic", ["Üç sanıktan tam olarak biri doğru söylüyor. A: \"B suçlu.\" B: \"Ben suçsuzum.\" C: \"Ben suçsuzum.\" Suçlu kim?", "Exactly one of three suspects tells the truth. A: \"B did it.\" B: \"I am innocent.\" C: \"I am innocent.\" Who did it?"], F(`
for (char g = 'A'; g <= 'C'; g++) {
    int truths = (g == 'B') + (g != 'B') + (g != 'C');
    if (truths == 1) printf("%c", g);
}`), ["C", "A", "B", "AB"],
    "A ile B zıt şeyler söylüyor, ikisinden biri mutlaka doğru. O hâlde C yalan söylüyor ve suçlu odur. Kod da bütün ihtimalleri deneyip aynı sonuca varır.",
    "A and B contradict each other, so one of them is right. That makes C the liar and the culprit. The code tries every option and reaches the same answer.",
    { check: ["@CODE@", "C"] }),
  why("e-water-jugs", "logic", ["3 ve 5 litrelik kaplarla hangi miktar ölçülemez?", "With a 3 litre and a 5 litre jug, which amount cannot be measured?"], F(`
// Yalnızca doldurma, boşaltma ve
// birinden ötekine aktarma serbest.
int small = 3, big = 5;`), ["9", "4", "1", "7"],
    "İki kap toplam 8 litre alır, 9 litre hiçbir şekilde sığmaz. 1'den 8'e kadar her miktar ise ölçülebilir, çünkü 3 ve 5'in ortak böleni yalnızca 1'dir.",
    "The two jugs hold 8 litres together, so 9 can never fit. Every amount from 1 to 8 works because 3 and 5 share no divisor other than 1.",
    { check: ["int seen[4][6] = {0}, ok[20] = {0}; seen[0][0] = 1;\nfor (int r = 0; r < 50; r++) for (int a = 0; a < 4; a++) for (int b = 0; b < 6; b++) if (seen[a][b]) { ok[a + b] = 1; seen[3][b] = seen[a][5] = seen[0][b] = seen[a][0] = 1; int m = a < 5 - b ? a : 5 - b; seen[a - m][b + m] = 1; m = b < 3 - a ? b : 3 - a; seen[a + m][b - m] = 1; }\nprintf(\"%d%d%d%d\", ok[9], ok[4], ok[1], ok[7]);", "0111"] }),
  out("e-collatz", "logic", M(`
int n = 6, steps = 0;
while (n != 1) {
    n = (n % 2 == 0) ? n / 2 : 3 * n + 1;
    steps++;
}
printf("%d", steps);`), ["8", "6", "3", "16"],
    "6, 3, 10, 5, 16, 8, 4, 2, 1. Toplam 8 adım. Bu kuralın her sayıda 1'e vardığını bugüne kadar kimse kanıtlayamadı.",
    "6, 3, 10, 5, 16, 8, 4, 2, 1. That is 8 steps. Nobody has proven yet that this rule reaches 1 for every number."),
  why("e-swap-no-temp", "logic", ["a = 4, b = 9 iken bu üç satırdan sonra ne olur?", "With a = 4 and b = 9, what do we get after these three lines?"], F(`
a = a + b;
b = a - b;
a = a - b;`), ["a = 9, b = 4", "a = 4, b = 9", "a = 13, b = 4", "a = 9, b = 9"],
    "a = 13, sonra b = 13 - 9 = 4, sonra a = 13 - 4 = 9. Üçüncü değişken olmadan takas. Büyük sayılarda taşabileceği için gerçek kodda temp tercih edilir.",
    "a = 13, then b = 13 - 9 = 4, then a = 13 - 4 = 9. A swap without a third variable. It can overflow with big numbers, so real code prefers temp.",
    { check: ["int a = 4, b = 9;\n@CODE@\nprintf(\"%d %d\", a, b);", "9 4"] }),
  fill("e-robot-turn", "logic", ["Yön 0 kuzey, 1 doğu, 2 güney, 3 batı. Kuzeye bakan robotun sola dönüp batıya (3) bakması için boşluğa ne gelmeli?", "Directions are 0 north, 1 east, 2 south, 3 west. What goes in the blank so a robot facing north turns left to west (3)?"], M(`
int dir = 0;
dir = ___;
printf("%d", dir);`), ["(dir + 3) % 4", "(dir - 1) % 4", "(dir + 1) % 4", "dir - 1"], "3",
    "Sola bir dönüş, sağa üç dönüşle aynıdır. C'de -1 % 4 sonucu 3 değil -1 olduğu için dir - 1 işe yaramaz.",
    "One turn left equals three turns right. In C, -1 % 4 is -1 and not 3, so dir - 1 does not work."),
  why("e-game-of-21", "logic", ["Sırayla 1, 2 veya 3 taş alınıyor, son taşı alan kazanıyor. 21 taşla başlayan ilk hamlede kaç taş almalı?", "Players take 1, 2 or 3 stones in turn and whoever takes the last one wins. With 21 stones, how many should the first player take?"], F(`
int stones = 21;
int take = stones % 4;`), ["1", "3", "2", "4"],
    "Rakibe hep 4'ün katı bırakırsan kazanırsın: o k alırsa sen 4 - k alırsın. 21'den 1 alınca 20 kalır.",
    "Always leave a multiple of 4 and you win: if the opponent takes k, you take 4 - k. Taking 1 from 21 leaves 20.",
    { check: ["@CODE@\nprintf(\"%d\", take);", "1"] }),
  out("e-ladder", "logic", M(`
int ways[6] = {1, 1};
for (int i = 2; i < 6; i++) {
    ways[i] = ways[i - 1] + ways[i - 2];
}
printf("%d", ways[5]);`), ["8", "5", "10", "6"],
    "5 basamağı birer ya da ikişer çıkmanın yolları: 1, 1, 2, 3, 5, 8. Her basamağa ya bir ya iki alttakinden gelinir, ikisini toplarsın.",
    "Ways to climb 5 steps taking one or two at a time: 1, 1, 2, 3, 5, 8. You reach each step from one or two below, so you add the two."),
  why("e-parity-proof", "logic", ["Bu döngü biter mi?", "Does this loop end?"], F(`
int n = 7;
while (n != 0) {
    n -= 2;
}`), [["Hayır, 0'ın üstünden atlar", "No, it jumps over 0"], ["Evet, 3 turda", "Yes, in 3 rounds"], ["Evet, 4 turda", "Yes, in 4 rounds"], ["Evet, 7 turda", "Yes, in 7 rounds"]],
    "Tek sayıdan 2 çıkınca hep tek kalır: 7, 5, 3, 1, -1. 0'a hiç denk gelmez. n > 0 yazmak bu yüzden daha güvenlidir.",
    "Subtracting 2 from an odd number keeps it odd: 7, 5, 3, 1, -1. It never lands on 0, which is why n > 0 is safer."),
  why("e-password-rule", "logic", ["Hangi parola bu kontrolden geçer?", "Which password passes this check?"], F(`
int up = 0, dig = 0, n = 0;
for (; s[n]; n++) {
    if (isupper(s[n])) up++;
    if (isdigit(s[n])) dig++;
}
int ok = n >= 4 && up >= 1 && dig >= 2;`), ["aB12", "A12", "abc12", "ABCD"],
    "En az 4 karakter, 1 büyük harf ve 2 rakam gerekir. A12 kısa kalır, abc12'de büyük harf, ABCD'de rakam yok.",
    "It needs at least 4 characters, 1 capital and 2 digits. A12 is too short, abc12 has no capital and ABCD has no digits.",
    { check: ["char *w[] = {\"aB12\", \"A12\", \"abc12\", \"ABCD\"};\nfor (int k = 0; k < 4; k++) { char *s = w[k]; @CODE@ printf(\"%d\", ok); }", "1000"] }),
  why("e-demorgan", "logic", ["Hangisi bu koşulun tam tersidir?", "Which one is the exact opposite of this condition?"], F(`
if (age >= 18 && (member || ticket)) {
    let_in();
}`), ["age < 18 || (!member && !ticket)", "age < 18 && (!member || !ticket)", "age < 18 || (!member || !ticket)", "age <= 18 || (!member && !ticket)"],
    "Tersini alırken && ile || yer değiştirir, her parça da tersine döner. >= işaretinin tersi < olur, <= değil.",
    "Negating swaps && and || and flips every part. The opposite of >= is <, not <=.",
    { check: ["int bad = 0;\nfor (int age = 17; age < 20; age++) for (int member = 0; member < 2; member++) for (int ticket = 0; ticket < 2; ticket++) if (!(age >= 18 && (member || ticket)) != (age < 18 || (!member && !ticket))) bad++;\nprintf(\"%d\", bad);", "0"] }),

  // Algoritmalar
  out("e-kadane", "algorithms", M(`
int a[] = {2, -5, 3, 4, -1, 2};
int cur = 0, best = 0;
for (int i = 0; i < 6; i++) {
    cur += a[i];
    if (cur < 0) cur = 0;
    if (cur > best) best = cur;
}
printf("%d", best);`), ["8", "9", "7", "5"],
    "Toplam eksiye düşünce geçmişi bırakıp yeniden başlanır. En kazançlı kesintisiz parça 3 + 4 - 1 + 2 = 8. Adı Kadane algoritması.",
    "When the sum drops below zero, it forgets the past and starts fresh. The best unbroken stretch is 3 + 4 - 1 + 2 = 8. This is Kadane's algorithm."),
  out("e-profit", "algorithms", M(`
int p[] = {7, 2, 6, 1, 4};
int low = p[0], best = 0;
for (int i = 1; i < 5; i++) {
    if (p[i] - low > best) best = p[i] - low;
    if (p[i] < low) low = p[i];
}
printf("%d", best);`), ["4", "6", "5", "3"],
    "Önce al, sonra sat kuralı var. 2'den alıp 6'ya satmak 4 kazandırır. 7 - 1 = 6 olmaz, çünkü 7 daha önce geliyor.",
    "You must buy before you sell. Buying at 2 and selling at 6 earns 4. 7 - 1 = 6 is impossible because 7 comes first."),
  fill("e-binary-mid", "algorithms", ["İkili aramanın 9'u 4. sırada bulması için boşluğa ne gelmeli?", "What goes in the blank so binary search finds 9 at index 4?"], M(`
int a[] = {1, 3, 5, 7, 9, 11};
int lo = 0, hi = 5, pos = -1;
for (int guard = 0; guard < 20 && lo <= hi; guard++) {
    int mid = (lo + hi) / 2;
    if (a[mid] == 9) { pos = mid; break; }
    if (a[mid] < 9) ___;
    else hi = mid - 1;
}
printf("%d", pos);`), ["lo = mid + 1", "hi = mid + 1", "lo = lo - 1", "hi = mid - 1"], "4",
    "Ortadaki 9'dan küçükse cevap sağdadır, sol sınır ortanın bir sağına taşınır.",
    "If the middle is below 9, the answer is on the right, so the left limit moves just past the middle."),
  why("e-binary-first", "algorithms", ["Fonksiyon {1, 4, 4, 4, 9} içinde 4 için ne döndürür?", "What does the function return for 4 in {1, 4, 4, 4, 9}?"], F(`
int find(int *a, int n, int key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`), ["1", "2", "3", "4"],
    "Eşitlikte durmaz, sola doğru aramayı sürdürür. Bu yüzden 4'ün ilk geçtiği yeri verir.",
    "It does not stop at a match and keeps searching to the left, so it returns the first place where 4 appears.",
    { check: ["int a[] = {1, 4, 4, 4, 9}; printf(\"%d\", find(a, 5, 4));", "1"] }),
  why("e-unique", "algorithms", ["Kod sıralı {1, 1, 2, 3, 3} dizisi için n'yi kaç yapar?", "What does n become for the sorted array {1, 1, 2, 3, 3}?"], F(`
int n = 1;
for (int i = 1; i < 5; i++) {
    if (a[i] != a[n - 1]) {
        a[n] = a[i];
        n++;
    }
}`), ["3", "5", "2", "4"],
    "Son saklanandan farklı olan her değer öne yazılır. Geriye 1, 2, 3 kalır. Ek dizi kullanmadan tekrarlar temizlenir.",
    "Every value that differs from the last kept one is written to the front. 1, 2, 3 remain, and no extra array was needed.",
    { check: ["int a[] = {1, 1, 2, 3, 3};\n@CODE@\nprintf(\"%d\", n);", "3"] }),
  why("e-merge", "algorithms", ["Bu parça ne yapar? (a ve b sıralı)", "What does this piece do? (a and b are sorted)"], F(`
int i = 0, j = 0, k = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) c[k++] = a[i++];
    else c[k++] = b[j++];
}
while (i < n) c[k++] = a[i++];
while (j < m) c[k++] = b[j++];`), [["İki diziyi sıralı biçimde birleştirir", "It joins both arrays in sorted order"], ["Ortak elemanları bulur", "It finds the common elements"], ["a'yı b'nin sonuna ekler", "It appends a to the end of b"], ["İki diziyi karşılaştırır", "It compares the two arrays"]],
    "İki sıralı kart destesinin üstündeki kartlardan küçük olanı al, bitene kadar tekrarla. Birleştirmeli sıralamanın kalbi budur.",
    "Take the smaller of the two top cards from two sorted decks and repeat. This is the heart of merge sort.",
    { check: ["int a[] = {1, 5}, b[] = {2, 3, 9}, c[5]; int n = 2, m = 3;\n@CODE@\nfor (int q = 0; q < 5; q++) printf(\"%d\", c[q]);", "12359"] }),
  out("e-sieve", "algorithms", M(`
int gone[20] = {0};
int count = 0;
for (int i = 2; i < 20; i++) {
    if (gone[i]) continue;
    count++;
    for (int j = i * i; j < 20; j += i) gone[j] = 1;
}
printf("%d", count);`), ["8", "9", "18", "10"],
    "Eratosthenes kalburu: her asalın katları elenir. 20'den küçük asallar 2, 3, 5, 7, 11, 13, 17, 19.",
    "The sieve of Eratosthenes crosses out the multiples of each prime. The primes below 20 are 2, 3, 5, 7, 11, 13, 17, 19."),
  out("e-prefix", "algorithms", M(`
int a[] = {3, 1, 4, 1, 5};
int sum[6] = {0};
for (int i = 0; i < 5; i++) sum[i + 1] = sum[i] + a[i];
printf("%d", sum[4] - sum[1]);`), ["6", "9", "10", "5"],
    "sum[4] ilk dört elemanın toplamı (9), sum[1] ilk elemandır (3). Farkı 1 + 4 + 1 = 6. Böylece istenen aralığın toplamı tek çıkarmayla bulunur.",
    "sum[4] is the total of the first four (9) and sum[1] is the first one (3). The difference is 1 + 4 + 1 = 6, so any range takes one subtraction."),
  why("e-window", "algorithms", ["Kod {4, 1, 2, 6, 3} için ne yazar?", "What does the code print for {4, 1, 2, 6, 3}?"], F(`
int sum = a[0] + a[1] + a[2];
int best = sum;
for (int i = 3; i < 5; i++) {
    sum += a[i] - a[i - 3];
    if (sum > best) best = sum;
}
printf("%d", best);`), ["11", "9", "16", "7"],
    "Yan yana 3 elemanın en büyük toplamı aranır. Pencere kayarken yeni gelen eklenir, çıkan çıkarılır: 7, 9, 11.",
    "It looks for the largest sum of 3 neighbours. As the window slides, the new one is added and the old one removed: 7, 9, 11.",
    { check: ["int a[] = {4, 1, 2, 6, 3};\n@CODE@", "11"] }),
  why("e-anagram", "algorithms", ["Fonksiyon hangi çift için 1 döndürür?", "For which pair does the function return 1?"], F(`
int same(char *s, char *t) {
    int c[256] = {0};
    for (; *s; s++) c[(unsigned char)*s]++;
    for (; *t; t++) c[(unsigned char)*t]--;
    for (int i = 0; i < 256; i++)
        if (c[i] != 0) return 0;
    return 1;
}`), ["\"kasa\", \"saka\"", "\"kasa\", \"kase\"", "\"kas\", \"kasa\"", "\"ab\", \"abb\""],
    "İlk kelimenin harfleri sayacı artırır, ikincininkiler azaltır. Hepsi sıfırlanırsa iki kelime aynı harflerden oluşuyordur.",
    "Letters of the first word raise the counters and those of the second lower them. If all end at zero, the words use the same letters.",
    { check: ["printf(\"%d%d%d%d\", same(\"kasa\", \"saka\"), same(\"kasa\", \"kase\"), same(\"kas\", \"kasa\"), same(\"ab\", \"abb\"));", "1000"] }),
  why("e-greedy-fail", "algorithms", ["Madeni paralar 1, 3 ve 4. \"Hep en büyüğü al\" yöntemi 6 için kaç para kullanır, en iyisi kaçtır?", "Coins are 1, 3 and 4. How many coins does \"always take the largest\" use for 6, and what is the best?"], F(`
int coins[] = {4, 3, 1};
int left = 6, used = 0;
for (int i = 0; i < 3; i++) {
    while (left >= coins[i]) {
        left -= coins[i];
        used++;
    }
}`), [["3 kullanır, en iyisi 2", "Uses 3, the best is 2"], ["2 kullanır, en iyisi 2", "Uses 2, the best is 2"], ["6 kullanır, en iyisi 2", "Uses 6, the best is 2"], ["2 kullanır, en iyisi 1", "Uses 2, the best is 1"]],
    "Açgözlü yöntem 4 + 1 + 1 alır. Oysa 3 + 3 yeter. Her adımda en iyi görüneni seçmek her zaman en iyi sonucu vermez.",
    "The greedy way takes 4 + 1 + 1 while 3 + 3 is enough. Picking what looks best at each step does not always give the best result.",
    { check: ["@CODE@\nprintf(\"%d\", used);", "3"] }),
  out("e-coin-dp", "algorithms", M(`
int best[7] = {0};
for (int m = 1; m <= 6; m++) {
    best[m] = best[m - 1] + 1;
    if (m >= 3 && best[m - 3] + 1 < best[m]) best[m] = best[m - 3] + 1;
    if (m >= 4 && best[m - 4] + 1 < best[m]) best[m] = best[m - 4] + 1;
}
printf("%d", best[6]);`), ["2", "3", "6", "1"],
    "Küçük tutarların en iyi çözümü saklanır ve büyükler onlardan kurulur. 6 için 3 + 3 yani 2 para. Bu yöntemin adı dinamik programlama.",
    "The best answers for small amounts are stored and larger ones are built from them. For 6 it is 3 + 3, two coins. This is dynamic programming."),
  fill("e-partition", "algorithms", ["Negatifleri başa toplayıp n = 2 bulmak için boşluğa ne gelmeli?", "What goes in the blank to gather negatives at the front and get n = 2?"], M(`
int a[] = {5, -2, 7, -8};
int n = 0;
for (int i = 0; i < 4; i++) {
    if (a[i] < 0) {
        int t = a[i];
        a[i] = a[n];
        a[n] = t;
        ___;
    }
}
printf("%d %d %d", n, a[0], a[1]);`), ["n++", "i++", "n = i", "n += 2"], "2 -2 -8",
    "n, negatiflerin nereye kadar dolduğunu gösterir. Her yeni negatif oraya konur ve sınır bir adım ilerler.",
    "n marks how far the negatives reach. Each new one goes there and the border moves one step."),
  why("e-stable-choice", "algorithms", ["1 milyon kayıtta bir kez arama yapılacak ve dizi sırasız. En mantıklısı hangisi?", "You need to search 1 million unsorted records exactly once. What makes the most sense?"], F(`
int records[1000000];
int key = 42;`), [["Baştan sona tek tek bakmak", "Look at each one from start to end"], ["Önce sıralayıp sonra ikili arama", "Sort first, then binary search"], ["Sıralamadan ikili arama yapmak", "Binary search without sorting"], ["Diziyi ters çevirip aramak", "Reverse the array, then search"]],
    "Sıralamak, bir kez taramaktan daha pahalıdır. Aynı dizide defalarca arama yapılacaksa sıralama kendini amorti eder.",
    "Sorting costs more than scanning once. If you were to search the same array many times, sorting would pay off."),

  // Özyineleme
  out("e-hanoi", "recursion", M(`
printf("%d", moves(5));`, `
int moves(int n) {
    if (n == 0) return 0;
    return 2 * moves(n - 1) + 1;
}`), ["31", "10", "16", "25"],
    "Hanoi kuleleri: 1, 3, 7, 15, 31. n disk için 2 üssü n, eksi 1 hamle gerekir. 64 disk saniyede bir hamleyle yaklaşık 585 milyar yıl sürer.",
    "Towers of Hanoi: 1, 3, 7, 15, 31. n disks need 2 to the n minus 1 moves. 64 disks at one move per second would take about 585 billion years."),
  out("e-binary-print", "recursion", M(`
bits(13);`, `
void bits(int n) {
    if (n > 1) bits(n / 2);
    printf("%d", n % 2);
}`), ["1101", "1011", "13", "0011"],
    "En dıştaki basamak en derin çağrıda yazılır. 13 = 8 + 4 + 1, yani 1101.",
    "The leading digit is printed by the deepest call. 13 = 8 + 4 + 1, which is 1101."),
  out("e-fib-calls", "recursion", M(`
fib(5);
printf("%d", calls);`, `
int calls = 0;

int fib(int n) {
    calls++;
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}`), ["15", "5", "8", "10"],
    "Her çağrı iki yeni çağrı doğurur ve aynı hesaplar tekrar tekrar yapılır. fib(5) için 15 çağrı, fib(30) için 2 milyondan fazla çağrı gerekir.",
    "Each call spawns two more and the same work is repeated. fib(5) needs 15 calls and fib(30) needs more than 2 million."),
  fill("e-fib-memo", "recursion", ["Tekrar hesaplamayı önleyip 9 çağrıda bitirmek için boşluğa ne gelmeli?", "What goes in the blank to avoid repeated work and finish in 9 calls?"], M(`
fib(5);
printf("%d", calls);`, `
int calls = 0;
int memo[10];

int fib(int n) {
    calls++;
    if (n < 2) return n;
    if (___) return memo[n];
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
}`), ["memo[n] != 0", "memo[n] == 0", "n == 0", "calls > 9"], "9",
    "Cevap daha önce bulunduysa saklanan değer kullanılır. Bir kez hesapla, not al, sonra oku.",
    "If the answer was already found, the stored value is used. Compute once, write it down, then read it."),
  out("e-rec-reverse", "recursion", M(`
rev("net");`, `
void rev(char *s) {
    if (*s == '\\0') return;
    rev(s + 1);
    printf("%c", *s);
}`), ["ten", "net", "t", "nnn"],
    "Önce kelimenin sonuna inilir, harfler dönüş yolunda yazılır.",
    "It dives to the end of the word first and prints the letters on the way back."),
  why("e-rec-power-fast", "recursion", ["f(2, 16) çağrılınca n 0 olmadan önce f kaç kez çalışır?", "When f(2, 16) is called, how many times does f run before n becomes 0?"], F(`
long f(long b, int n) {
    if (n == 0) return 1;
    long half = f(b, n / 2);
    if (n % 2) return half * half * b;
    return half * half;
}`), ["5", "16", "8", "4"],
    "n her seferinde yarıya iner: 16, 8, 4, 2, 1. Tek tek çarpmak 16 adım isterdi. Şifreleme kütüphaneleri dev üsleri bu fikirle hesaplar.",
    "n halves every time: 16, 8, 4, 2, 1. Multiplying one by one would take 16 steps. Cryptography libraries raise numbers to huge powers with this idea.",
    { check: ["int c = 0; for (int n = 16; n > 0; n /= 2) c++; printf(\"%d\", c);", "5"] }),
  out("e-rec-paths", "recursion", M(`
printf("%d", paths(3, 3));`, `
int paths(int r, int c) {
    if (r == 1 || c == 1) return 1;
    return paths(r - 1, c) + paths(r, c - 1);
}`), ["6", "9", "4", "3"],
    "3x3 tahtada sol üstten sağ alta yalnızca sağa ve aşağı giderek 6 yol vardır. Her kareye üstten ya da soldan gelinir.",
    "On a 3x3 board there are 6 ways from the top left to the bottom right moving only right and down. You enter each cell from above or from the left."),
  out("e-rec-subset", "recursion", M(`
int a[] = {1, 2, 3};
printf("%d", ways(a, 3, 3));`, `
int ways(int *a, int n, int target) {
    if (target == 0) return 1;
    if (n == 0 || target < 0) return 0;
    return ways(a + 1, n - 1, target - a[0]) + ways(a + 1, n - 1, target);
}`), ["2", "1", "3", "6"],
    "Her sayı için iki seçenek denenir: al ya da alma. 3'e ulaşan seçimler {1, 2} ve {3}.",
    "Each number is tried both ways: take it or leave it. The choices that reach 3 are {1, 2} and {3}."),
  out("e-rec-mutual", "recursion", M(`
printf("%d%d", even(4), even(7));`, `
int odd(int n);

int even(int n) {
    if (n == 0) return 1;
    return odd(n - 1);
}

int odd(int n) {
    if (n == 0) return 0;
    return even(n - 1);
}`), ["10", "01", "11", "00"],
    "İki fonksiyon topu birbirine atar. 4'ten başlayınca 0'a even'da varılır (1), 7'den başlayınca odd'da varılır (0).",
    "The two functions pass the ball back and forth. From 4 you reach 0 inside even (1) and from 7 you reach it inside odd (0)."),

  // Bit düzeyi
  why("e-bit-pow2", "bitwise", ["Koşul hangi sayılar için doğrudur? (n > 0)", "For which numbers is the condition true? (n > 0)"], F(`
if ((n & (n - 1)) == 0) {
    printf("%d ", n);
}`), [["1, 2, 4, 8 gibi 2'nin kuvvetleri", "Powers of 2 such as 1, 2, 4, 8"], ["Bütün çift sayılar", "All even numbers"], ["Bütün tek sayılar", "All odd numbers"], ["Yalnızca 1 ve 2", "Only 1 and 2"]],
    "2'nin kuvvetlerinde tek bir 1 biti vardır. 1 çıkarınca o bit söner, altındakiler yanar ve ortak bit kalmaz.",
    "Powers of 2 have a single 1 bit. Subtracting 1 turns it off and lights the ones below, so no bit is shared.",
    { old: "intermediate:26", check: ["for (int n = 1; n <= 16; n++) { @CODE@ }", "1 2 4 8 16"] }),
  out("e-bit-single", "bitwise", M(`
int a[] = {4, 7, 4, 9, 7};
int x = 0;
for (int i = 0; i < 5; i++) x ^= a[i];
printf("%d", x);`), ["9", "31", "0", "4"],
    "Aynı sayının XOR'u kendini yok eder. Çiftler silinir ve yalnız kalan 9 ortaya çıkar.",
    "XOR of a number with itself cancels out. The pairs vanish and the lonely 9 is left."),
  fill("e-bit-clear", "bitwise", ["Yalnızca yazma iznini kaldırıp 5 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to remove only the write permission and print 5?"], M(`
int perms = 7;
perms = perms & ___;
printf("%d", perms);`, `
enum { READ = 4, WRITE = 2, RUN = 1 };`), ["~WRITE", "WRITE", "!WRITE", "RUN"], "5",
    "~WRITE, yazma biti dışında bütün bitleri 1 olan bir maskedir. & ile yalnızca o bit söner.",
    "~WRITE is a mask with every bit set except the write bit. With & only that bit goes dark."),
  out("e-bit-subsets", "bitwise", M(`
int w[] = {1, 3, 5};
int count = 0;
for (int mask = 0; mask < 8; mask++) {
    int sum = 0;
    for (int i = 0; i < 3; i++)
        if (mask & (1 << i)) sum += w[i];
    if (sum <= 4) count++;
}
printf("%d", count);`), ["4", "3", "8", "7"],
    "Üç eşyanın 8 farklı seçimi 0'dan 7'ye sayılarla gezilir. 4'ü aşmayanlar: hiçbiri, {1}, {3}, {1, 3}.",
    "The 8 possible picks of three items are visited as the numbers 0 to 7. Those not above 4 are: none, {1}, {3} and {1, 3}."),
  out("e-bit-pack", "bitwise", M(`
int r = 1, g = 2, b = 3;
int color = (r << 8) | (g << 4) | b;
printf("%d", (color >> 4) & 15);`), ["2", "1", "3", "18"],
    "Üç küçük sayı tek sayıya paketlenir. Sağa 4 kaydırıp son 4 biti alınca ortadaki, yani g geri gelir.",
    "Three small numbers are packed into one. Shift right by 4 and keep the last 4 bits, and the middle one, g, comes back."),

  // İşaretçiler, bellek ve yapılar
  out("e-list-reverse", "pointers", M(`
struct Node c = {3, NULL}, b = {2, &c}, a = {1, &b};
struct Node *prev = NULL, *cur = &a;
while (cur) {
    struct Node *next = cur->next;
    cur->next = prev;
    prev = cur;
    cur = next;
}
for (; prev; prev = prev->next) printf("%d", prev->v);`, `
struct Node { int v; struct Node *next; };`), ["321", "123", "3", "1"],
    "Her düğümün oku geriye çevrilir. next önceden saklanmazsa listenin kalanı kaybolur.",
    "Each node's arrow is turned backwards. Without saving next first, the rest of the list would be lost."),
  why("e-list-cycle", "pointers", ["slow ile fast ne zaman buluşur?", "When do slow and fast meet?"], F(`
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return 1;
}
return 0;`), [["Listede döngü varsa", "If the list has a cycle"], ["Liste sıralıysa", "If the list is sorted"], ["Listede tekrar eden değer varsa", "If a value repeats in the list"], ["Listenin tam ortasında", "Exactly in the middle of the list"]],
    "Dairesel pistte hızlı koşan yavaşa tur bindirir. Düz yolda ise hızlı olan sona varır ve hiç buluşmazlar.",
    "On a circular track the fast runner laps the slow one. On a straight road the fast one reaches the end and they never meet.",
    { check: ["struct N { struct N *next; } a, b, c; a.next = &b; b.next = &c; c.next = &a;\nstruct N *slow = &a, *fast = &a; int r = 0;\nwhile (fast && fast->next) { slow = slow->next; fast = fast->next->next; if (slow == fast) { r = 1; break; } }\nc.next = NULL; slow = fast = &a; int q = 0;\nwhile (fast && fast->next) { slow = slow->next; fast = fast->next->next; if (slow == fast) { q = 1; break; } }\nprintf(\"%d%d\", r, q);", "10"] }),
  out("e-list-middle", "pointers", M(`
struct Node e = {5, NULL}, d = {4, &e}, c = {3, &d}, b = {2, &c}, a = {1, &b};
struct Node *slow = &a, *fast = &a;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
}
printf("%d", slow->v);`, `
struct Node { int v; struct Node *next; };`), ["3", "5", "2", "4"],
    "fast iki, slow bir adım atar. fast sona varınca slow tam ortadadır. Listenin uzunluğunu bilmek gerekmez.",
    "fast takes two steps and slow takes one. When fast reaches the end, slow is in the middle, with no need to know the length."),
  out("e-ptr-filter", "pointers", M(`
char s[] = "a1b2c3";
char *w = s;
for (char *r = s; *r; r++) {
    if (*r >= 'a') *w++ = *r;
}
*w = '\\0';
printf("%s", s);`), ["abc", "123", "abc2c3", "a1b2c3"],
    "r okur, w yazar. Yalnızca harfler öne kopyalanır ve sonuna bitiş işareti konur. Ek bellek gerekmez.",
    "r reads and w writes. Only letters are copied to the front and an end marker closes the string. No extra memory is needed."),
  out("e-ptr-grid", "pointers", M(`
int grid[12];
for (int i = 0; i < 12; i++) grid[i] = i;
int cols = 4;
int *row = grid + 2 * cols;
printf("%d", row[1]);`), ["9", "8", "6", "3"],
    "Tek boyutlu bir dizi 4 sütunlu tablo gibi kullanılıyor. 2. satır 8'de başlar, 1. sütunu 9'dur. Ekran görüntüleri de bellekte böyle durur.",
    "A flat array is used as a table with 4 columns. Row 2 starts at 8 and its column 1 is 9. Screen images sit in memory the same way."),
  out("e-ptr-callback", "pointers", M(`
int a[] = {1, 2, 3, 4, 5, 6};
printf("%d %d", count(a, 6, is_even), count(a, 6, is_big));`, `
int is_even(int n) { return n % 2 == 0; }
int is_big(int n) { return n > 4; }

int count(int *a, int n, int (*test)(int)) {
    int c = 0;
    for (int i = 0; i < n; i++) c += test(a[i]);
    return c;
}`), ["3 2", "2 3", "6 6", "3 4"],
    "Sayma işi tek yerde yazılır, kural dışarıdan verilir. Çiftler 3 tane, 4'ten büyükler 2 tane.",
    "The counting is written once and the rule comes from outside. There are 3 even numbers and 2 above 4."),
  why("e-mem-grow", "memory", ["Dizi dolunca neden 1 değil de 2 katı kadar büyütülür?", "Why does a full array grow to double its size instead of by 1?"], F(`
if (count == capacity) {
    capacity *= 2;
    data = grow(data, capacity);
}
data[count++] = value;`), [["Kopyalama çok daha seyrek olur", "Copying happens far less often"], ["Bellek hiç boşa gitmez", "No memory is ever wasted"], ["1 büyütmek C'de yasaktır", "Growing by 1 is not allowed in C"], ["Dizi sıralı kalır", "The array stays sorted"]],
    "Birer birer büyütmek 1000 eklemede 1000 kez taşınmak demektir. İki katı yapınca yaklaşık 10 taşınma yeter. Karşılığında biraz yer boş bekler.",
    "Growing by one means moving house 1000 times for 1000 items. Doubling needs about 10 moves, at the price of some idle space.",
    { check: ["int cap = 1, moves = 0; for (int c = 0; c < 1000; c++) if (c == cap) { cap *= 2; moves++; } printf(\"%d\", moves);", "10"] }),
  fill("e-mem-free-list", "memory", ["Bütün düğümleri güvenle geri verip 3 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to free every node safely and print 3?"], M(`
struct Node *head = NULL;
for (int i = 0; i < 3; i++) {
    struct Node *n = malloc(sizeof *n);
    n->next = head;
    head = n;
}
int freed = 0;
while (head) {
    struct Node *next = ___;
    free(head);
    head = next;
    freed++;
}
printf("%d", freed);`, `
struct Node { struct Node *next; };`), ["head->next", "head", "NULL", "&head[1]"], "3",
    "Sonraki düğümün adresi, düğüm geri verilmeden önce alınmalı. Geri verilen kutunun içine bakılmaz.",
    "The address of the next node must be taken before the node is freed. You do not look inside a box you gave back."),
  out("e-struct-tree", "structs", M(`
struct T l = {3, NULL, NULL}, r = {8, NULL, NULL}, root = {5, &l, &r};
walk(&root);`, `
struct T { int v; struct T *left, *right; };

void walk(struct T *t) {
    if (t == NULL) return;
    walk(t->left);
    printf("%d", t->v);
    walk(t->right);
}`), ["358", "538", "385", "853"],
    "Önce sol, sonra kendisi, sonra sağ. İkili arama ağacını böyle gezince sayılar kendiliğinden sıralı çıkar.",
    "Left first, then the node, then right. Walking a binary search tree like this gives the numbers in sorted order."),
  out("e-struct-depth", "structs", M(`
struct T d = {NULL, NULL}, b = {&d, NULL}, c = {NULL, NULL}, a = {&b, &c};
printf("%d", depth(&a));`, `
struct T { struct T *left, *right; };

int depth(struct T *t) {
    if (!t) return 0;
    int l = depth(t->left), r = depth(t->right);
    return 1 + (l > r ? l : r);
}`), ["3", "4", "2", "1"],
    "Her düğüm \"derin olan kolum + 1\" der. En uzun yol a, b, d olduğu için sonuç 3.",
    "Each node says \"my deeper side plus 1\". The longest path is a, b, d, so the answer is 3."),
  out("e-struct-event", "structs", M(`
struct Task q[] = {{"mail", 2}, {"fire", 9}, {"lunch", 5}};
for (int k = 0; k < 2; k++) {
    int m = 0;
    for (int i = 1; i < 3; i++)
        if (q[i].urgency > q[m].urgency) m = i;
    printf("%s ", q[m].name);
    q[m].urgency = -1;
}`, `
struct Task { char *name; int urgency; };`), ["fire lunch", "mail fire", "fire fire", "lunch mail"],
    "Her turda en acil iş seçilir ve -1 verilerek listeden düşürülür. Acil servis sırası gibi, gelen değil acil olan önce.",
    "Each round picks the most urgent task and retires it with -1. Like an emergency room, urgency beats arrival order."),

  // String ve güvenlik mantığı
  out("e-rle", "strings", M(`
char s[] = "aaabcc";
for (int i = 0; s[i]; ) {
    int n = 1;
    while (s[i + n] == s[i]) n++;
    printf("%c%d", s[i], n);
    i += n;
}`), ["a3b1c2", "a3bc2", "abc", "3a1b2c"],
    "Yan yana aynı harfler sayılıp tek seferde yazılır. Basit bir sıkıştırma yöntemidir.",
    "Runs of the same letter are counted and written once. It is a simple way to compress data."),
  out("e-caesar-wrap", "strings", M(`
char s[] = "xyz";
for (int i = 0; s[i]; i++) {
    s[i] = 'a' + (s[i] - 'a' + 3) % 26;
}
printf("%s", s);`), ["abc", "bcd", "xyz", "zab"],
    "z'yi geçince % 26 başa döndürür. x 23. harf, 23 + 3 = 26 ve 26 % 26 = 0, yani a.",
    "% 26 wraps back to the start after z. x is letter 23, 23 + 3 = 26 and 26 % 26 = 0, which is a."),
  why("e-check-digit", "strings", ["Son satır neyi yakalamaya yarar?", "What does the last line help catch?"], F(`
int sum = 0;
for (int i = 0; code[i]; i++) {
    sum += (code[i] - '0') * (i + 1);
}
int valid = (sum % 11 == 0);`), [["Yanlış ya da yer değiştirmiş rakamları", "Wrong or swapped digits"], ["Kodun gizli olup olmadığını", "Whether the code is secret"], ["Kodun kime ait olduğunu", "Who the code belongs to"], ["Kodun kaç kez kullanıldığını", "How many times it was used"]],
    "Her rakam sırasıyla çarpılır, bu yüzden iki rakamın yeri değişse toplam da değişir. Eski ISBN numaraları benzer bir hesapla korunur.",
    "Each digit is multiplied by its position, so swapping two digits changes the sum. Older ISBN numbers are protected by a similar calculation.",
    { check: ["char *w[] = {\"0306406152\", \"0306406512\"}; for (int k = 0; k < 2; k++) { char *code = w[k]; @CODE@ printf(\"%d\", valid); }", "10"] }),
  fill("e-safe-copy", "strings", ["8 baytlık kutuya taşmadan kopyalayıp \"merhaba\" yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to copy into 8 bytes without overflow and print \"merhaba\"?"], M(`
char src[] = "merhaba dunya";
char dst[8];
int i;
for (i = 0; ___; i++) {
    dst[i] = src[i];
}
dst[i] = '\\0';
printf("%s", dst);`), ["i < 7 && src[i]", "i < 6 && src[i]", "i < 5 || !src[i]", "src[i] != 'h'"], "merhaba",
    "8 baytın sonuncusu '\\0' için ayrılır, yani en çok 7 harf sığar. Bu sınırı unutmak, güvenlik açıklarının en eski türü olan tampon taşmasına yol açar.",
    "The last of the 8 bytes is reserved for '\\0', so at most 7 letters fit. Forgetting this limit leads to buffer overflows, one of the oldest kinds of security holes."),
  why("e-timing-safe", "strings", ["Bu fonksiyon neden fark bulunca hemen çıkmaz?", "Why does this function not stop at the first difference?"], F(`
int same(const char *a, const char *b, int n) {
    int diff = 0;
    for (int i = 0; i < n; i++) {
        diff |= a[i] ^ b[i];
    }
    return diff == 0;
}`), [["Süreden ipucu sızmasın diye", "So timing leaks no hint"], ["Daha hızlı çalıştığı için", "Because it runs faster"], ["break bu döngüde yasak olduğu için", "Because break is not allowed here"], ["Farkların yerini saklamak için", "To store where they differ"]],
    "Hemen çıksaydı, doğru başlayan bir parola tahmini biraz daha uzun sürerdi ve saldırgan süreyi ölçerek harfleri tek tek bulabilirdi.",
    "If it stopped early, a guess that starts correctly would take slightly longer, and an attacker could time it to find the letters one by one.",
    { check: ["printf(\"%d%d\", same(\"abc\", \"abc\", 3), same(\"abc\", \"abd\", 3));", "10"] }),
  why("e-overflow-check", "variables", ["a + b'nin sığıp sığmadığını taşma olmadan nasıl anlarsın? (ikisi de 0 veya büyük)", "How do you tell whether a + b fits, without overflowing? (both are 0 or more)"], F(`
#include <limits.h>
// a + b, INT_MAX'ı aşıyor mu?`), ["a > INT_MAX - b", "a + b > INT_MAX", "a + b < 0", "a * b > INT_MAX"],
    "a + b'yi hesaplayıp sonra bakmak geç kalmaktır, çünkü taşma çoktan olmuştur. İşlemi öbür tarafa geçirince hiçbir ara sonuç taşmaz.",
    "Computing a + b and checking afterwards is too late because the overflow already happened. Moving the operation to the other side keeps every step in range.",
    { check: ["int big = 2147483647; printf(\"%d%d\", big > big - 1, 5 > big - 6);", "10"] }),
  why("e-short-circuit-count", "operators", ["check() kaç kez çağrılır?", "How many times is check() called?"], F(`
// check(x), x > 2 ise 1, değilse 0 verir
int r = check(1) || check(3) || check(5);`), ["2", "3", "1", "0"],
    "check(1) yanlış, check(3) doğru. || için bir doğru yettiğinden check(5)'e sıra gelmez.",
    "check(1) is false and check(3) is true. One true is enough for ||, so check(5) is never called.",
    { check: ["int n = 0; int v[] = {1, 3, 5}; int r = 0; for (int i = 0; i < 3 && !r; i++) { n++; r = v[i] > 2; } printf(\"%d\", n);", "2"] }),
  out("e-loop-spiral", "loops", M(`
int x = 0, y = 0, step = 1, dir = 1;
for (int k = 0; k < 3; k++) {
    x += dir * step;
    y += dir * step;
    dir = -dir;
    step++;
}
printf("%d %d", x, y);`), ["2 2", "6 6", "-2 -2", "3 3"],
    "Adımlar +1, -2, +3 diye büyür ve yön her turda döner. Toplam 1 - 2 + 3 = 2.",
    "The steps grow as +1, -2, +3 while the direction flips each round. The total is 1 - 2 + 3 = 2."),
  fill("e-array-rotate", "arrays", ["Diziyi 2 adım sola döndürüp 34512 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to rotate the array left by 2 and print 34512?"], M(`
int a[] = {1, 2, 3, 4, 5};
int n = 5, k = 2;
for (int i = 0; i < n; i++) {
    printf("%d", a[___]);
}`), ["(i + k) % n", "(i - k + n) % n", "(i * k) % n", "(i + n) % n"], "34512",
    "Okumaya k kadar ileriden başlanır, sona gelince % n başa döndürür. Dizi hiç taşınmadan dönmüş gibi okunur.",
    "Reading starts k steps ahead and % n wraps it to the front. The array looks rotated without moving anything.")
];
