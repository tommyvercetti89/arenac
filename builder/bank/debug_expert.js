// Hata avı, uzman: gerçek projelerde saatler yedirten mantık ve güvenlik hataları.
const { M, bug } = require("./dsl");

module.exports = [
  bug("de-toctou-index", "logic", M(`
int items[3] = {10, 20, 30};
int i = 3;
if (items[i] > 0 && i < 3) {
    printf("USE");
}
printf("-");`), [["Sınır kontrolü okumadan sonra yapılıyor", "The bounds check comes after the read"], ["&& yerine || kullanılması gerekiyordu", "It should have used || instead of &&"], ["i < 3 yerine i <= 3 yazılması gerekiyordu", "It should have been i <= 3 and not i < 3"], ["items dizisinin boyutu yanlış verilmiş", "The items array was given a wrong size"]],
    "&& soldan sağa çalışır, yani önce dizinin dışı okunur, sonra sınıra bakılır. i < 3 başa alınmalı.",
    "&& works left to right, so it reads outside the array first and checks the limit later. Put i < 3 first.",
    { fix: [["items[i] > 0 && i < 3", "i < 3 && items[i] > 0"]], expect: "-" }),
  bug("de-negative-len", "strings", M(`
char buf[8] = "";
int len = -1;
if (len < 8) {
    memcpy(buf, "abcdefgh", len);
    printf("COPIED");
}
printf("SAFE");`), [["Eksi uzunluk kontrolden geçiyor", "A negative length passes the check"], ["buf dizisi boş başlatılmamalıydı", "buf should not have started empty"], ["memcpy yalnızca int kopyalar", "memcpy can only copy integers"], ["len < 8 yerine len < 9 olmalı", "It should be len < 9, not len < 8"]],
    "-1, 8'den küçüktür. memcpy onu işaretsiz ve devasa bir sayı olarak görür. len >= 0 kontrolü de gerekir. Gerçek açıkların birçoğu tam olarak böyledir.",
    "-1 is less than 8. memcpy sees it as a huge unsigned number. It also needs len >= 0. Many real security holes look exactly like this.",
    { fix: [["len < 8", "len >= 0 && len < 8"]], expect: "SAFE" }),
  bug("de-format-string", "strings", M(`
char msg[] = "100%d safe";
printf(msg);`), [["Dışarıdan gelen yazı biçim olarak kullanılıyor", "Outside text is used as the format"], ["msg dizisi yeterince büyük tanımlanmamış", "The msg array was not made big enough"], ["Yazının içinde sayı kullanılmasına izin yok", "Numbers are not allowed inside the text"], ["printf yerine scanf çağrılması gerekiyordu", "It should have called scanf and not printf"]],
    "Yazıdaki %d gerçek bir belirteç sanılır ve bellekten rastgele bir şey okunur. printf(\"%s\", msg) yazılmalı. Güvenlikteki adı format string açığı, CWE-134.",
    "The %d in the text is taken as a real specifier and something random is read from memory. Write printf(\"%s\", msg). In security this is a format string bug, CWE-134.",
    { fix: [["printf(msg)", "printf(\"%s\", msg)"]], expect: "100%d safe" }),
  bug("de-overflow-sum", "algorithms", M(`
int lo = 2000000000, hi = 2100000000;
int mid = (lo + hi) / 2;
printf("%d", mid);`), [["lo + hi int sınırını aşıyor", "lo + hi goes past the int limit"], ["lo ile hi ters sırada verilmiş", "lo and hi are in the wrong order"], ["2 yerine 2.0 ile bölünmeliydi", "It had to divide by 2.0, not 2"], ["mid en başta 0 yapılmalıydı", "mid had to be set to 0 first"]],
    "Toplam 4,1 milyar eder ve int'e sığmaz. lo + (hi - lo) / 2 aynı sonucu taşmadan verir. Bu hata Java'nın ikili aramasında yıllarca fark edilmeden durdu.",
    "The sum is 4.1 billion and does not fit an int. lo + (hi - lo) / 2 gives the same result safely. This bug sat unnoticed in Java's binary search for years.",
    { fix: [["(lo + hi) / 2", "lo + (hi - lo) / 2"]], expect: "2050000000" }),
  bug("de-remove-while", "algorithms", M(`
int a[] = {1, 2, 2, 3};
int n = 4;
for (int i = 0; i < n; i++) {
    if (a[i] == 2) {
        for (int j = i; j < n - 1; j++) a[j] = a[j + 1];
        n--;
    }
}
for (int i = 0; i < n; i++) printf("%d", a[i]);`), [["Silince yerine gelen eleman atlanıyor", "The element that moves in is skipped"], ["n-- döngünün dışında olmalıydı", "n-- had to be outside of the loop"], ["İç döngü bir eleman fazla kaydırıyor", "The inner loop shifts one too many"], ["Dizi önce sıralanmalıydı", "The array had to be sorted first"]],
    "2 silinince sonraki 2 onun yerine kayar, ama i ilerlediği için ona hiç bakılmaz. Silme yapılınca i-- ile aynı yere bir daha bakılmalı.",
    "When a 2 is removed the next 2 slides into its place, but i has moved on and never looks. After a removal, i-- checks the same spot again.",
    { fix: [["        n--;", "        n--;\n            i--;"]], expect: "13" }),
  bug("de-float-equal", "variables", M(`
double x = 0.0;
int turns = 0;
while (x != 1.0 && turns < 100) {
    x += 0.1;
    turns++;
}
printf("%d", turns);`), [["0.1 tam saklanamaz, eşitlik tutmaz", "0.1 is inexact so equality fails"], ["x en başta 1.0 olması gerekiyordu", "x needed to be 1.0 at the start"], ["double yerine int kullanılmalıydı", "It had to use int, not double"], ["turns döngüden önce artmalıydı", "turns had to grow before the loop"]],
    "On tane 0.1 toplanınca 0.9999999999999999 çıkar. Ondalıklı sayılarda eşitlik yerine x < 0.95 gibi bir aralık ya da tamsayı sayaç kullanılır.",
    "Ten times 0.1 adds up to 0.9999999999999999. With decimals use a range such as x < 0.95, or count with an integer.",
    { fix: [["x != 1.0", "x < 0.95"]], expect: "10" }),
  bug("de-static-buffer", "scope", M(`
char *a = label(1);
char *b = label(2);
printf("%s %s", a, b);`, `
#include <stdio.h>

char *label(int n) {
    static char text[8];
    snprintf(text, sizeof text, "id%d", n);
    return text;
}`), [["İki çağrı aynı kutuyu paylaşıyor", "Both calls share the same box"], ["text dizisi 8 bayta sığmıyor", "The text does not fit 8 bytes"], ["label fonksiyonu void olmalı", "The label function should be void"], ["%s yerine %d yazılmalıydı", "It had to use %d, not %s"]],
    "static kutu tektir. İkinci çağrı birincinin yazısını ezer ve ekrana id2 id2 çıkar. Her çağıran kendi kutusunu vermeli.",
    "There is only one static box. The second call overwrites the first and it prints id2 id2. Each caller should bring its own box.",
    { fix: [["    static char text[8];\n    snprintf(text, sizeof text,", "    static char all[4][8];\n    char *text = all[n % 4];\n    snprintf(text, 8,"]], expect: "id1 id2" }),
  bug("de-state-reset", "logic", M(`
char s[] = "aab";
int seen[26] = {0};
int dup = 0;
for (int i = 0; s[i]; i++) {
    int k = s[i] - 'a';
    seen[k] = 1;
    if (seen[k]) dup++;
}
printf("%d", dup);`), [["Önce işaretleyip sonra kontrol ediyor", "It marks first and checks afterwards"], ["seen dizisi 26 yerine 27 olmalıydı", "The seen array needed 27, not 26"], ["dup döngünün içinde sıfırlanmalıydı", "dup had to be reset inside the loop"], ["'a' yerine 'A' çıkarılmalıydı", "It had to subtract 'A' and not 'a'"]],
    "Harf işaretlendikten hemen sonra \"görüldü mü\" diye sorulunca cevap hep evet olur. Önce sormalı, sonra işaretlemeli.",
    "Asking \"was it seen?\" right after marking always gives yes. Ask first, then mark.",
    { fix: [["        seen[k] = 1;\n        if (seen[k]) dup++;", "        if (seen[k]) dup++;\n        seen[k] = 1;"]], expect: "1" }),
  bug("de-flag-equal", "bitwise", M(`
int perms = READ | WRITE;
if (perms & WRITE == WRITE) {
    printf("CAN WRITE");
} else {
    printf("DENIED");
}`, `
enum { READ = 4, WRITE = 2, RUN = 1 };`), [["== işareti & işaretinden önce çalışıyor", "== runs before & does"], ["| yerine & ile birleştirilmesi gerekirdi", "They had to be joined with &, not |"], ["WRITE değeri 2 yerine 3 olmalıydı", "WRITE had to be 3 instead of 2"], ["enum değerleri if içinde kullanılamaz", "enum values cannot be used inside an if"]],
    "Önce WRITE == WRITE hesaplanır ve 1 çıkar, sonra perms & 1 sıfır verir. Yetkisi olan kullanıcı reddedilir. (perms & WRITE) paranteze alınmalı.",
    "WRITE == WRITE is computed first and gives 1, then perms & 1 is zero. A user with permission is rejected. Put (perms & WRITE) in parentheses.",
    { fix: [["perms & WRITE == WRITE", "(perms & WRITE) == WRITE"]], expect: "CAN WRITE" }),
  bug("de-memo-zero", "recursion", M(`
grid(3);
grid(3);
printf("%d", work);`, `
int work = 0;
int memo[5];

int grid(int n) {
    if (memo[n]) return memo[n];
    work++;
    memo[n] = n - 3;
    return memo[n];
}`), [["Gerçek cevap 0 olunca kayıtsız sanıyor", "A real answer of 0 looks like no record"], ["memo dizisi yeterince büyük değil", "The memo array is not large enough"], ["work her çağrıda sıfırlanmalıydı", "work had to be reset on every call"], ["grid kendini çağırmak zorundaydı", "grid was required to call itself"]],
    "0 hem \"boş\" hem \"cevap 0\" anlamına geliyor. \"Hesaplandı mı\" bilgisini ayrı bir dizide tutmak gerekir.",
    "0 means both \"empty\" and \"the answer is 0\". Keep a separate array for \"was it computed\".",
    { fix: [["int memo[5];", "int memo[5];\nint done[5];"], ["if (memo[n])", "if (done[n])"], ["    work++;", "    work++;\n    done[n] = 1;"]], expect: "1" }),
  bug("de-login-logic", "logic", M(`
int is_admin = 0;
int password_ok = 1;
int locked = 1;
if (is_admin || password_ok && !locked || password_ok) {
    printf("IN");
} else {
    printf("OUT");
}`), [["Son koşul kilidi etkisiz bırakıyor", "The last part cancels the lock"], ["is_admin en başta 1 olmalıydı", "is_admin had to start as 1"], ["!locked yerine locked yazılmalı", "It should say locked, not !locked"], ["Üç koşul bir if'e sığmaz", "Three checks do not fit one if"]],
    "Kilitli hesap, sondaki || password_ok yüzünden yine de içeri giriyor. Yetki kontrollerinde fazladan bir || bütün kapıyı açabilir.",
    "A locked account still gets in because of the trailing || password_ok. In access checks a single extra || can open the whole door.",
    { fix: [["password_ok && !locked || password_ok", "(password_ok && !locked)"]], expect: "OUT" }),
  bug("de-ring-full", "algorithms", M(`
int ring[4], head = 0, tail = 0;
for (int i = 1; i <= 4; i++) {
    ring[tail] = i;
    tail = (tail + 1) % 4;
}
int waiting = 0;
while (head != tail) {
    head = (head + 1) % 4;
    waiting++;
}
printf("%d", waiting);`), [["Dolu kuyruk boş kuyruk gibi görünüyor", "A full queue looks like an empty one"], ["% 4 yerine % 5 yazılması gerekiyordu", "It had to be % 5 instead of % 4"], ["head 0 yerine 1'den başlamalıydı", "head had to start from 1 and not 0"], ["while döngüsü bir tur fazla dönüyor", "The while loop runs one round too many"]],
    "4 eleman eklenince tail başa döner ve head ile eşitlenir, bekleyen 0 çıkar. Eleman sayısını ayrıca tutmak belirsizliği çözer.",
    "After 4 items tail wraps around and equals head, so it reports 0 waiting. Keeping a separate count removes the doubt.",
    { fix: [["int ring[4],", "int count = 0;\n    int ring[4],"], ["ring[tail] = i;", "ring[tail] = i;\n        count++;"], ["while (head != tail)", "while (count-- > 0)"]], expect: "4" }),
  bug("de-compare-sub", "algorithms", M(`
printf("%d", bigger(2000000000, -2000000000));`, `
int bigger(int a, int b) {
    return a - b > 0;
}`), [["a - b taşıyor, karşılaştırma bozuluyor", "a - b overflows and breaks the comparison"], ["> 0 yerine < 0 yazılması gerekiyordu", "It should have been < 0 instead of > 0"], ["Fonksiyon double döndürmek zorundaydı", "The function was required to return double"], ["Eksi sayılar parametre olarak verilemez", "Negative numbers cannot be passed in here"]],
    "Fark 4 milyar eder ve int'e sığmaz. Çıkarma yerine doğrudan a > b yaz.",
    "The difference is 4 billion and does not fit an int. Skip the subtraction and write a > b.",
    { fix: [["a - b > 0", "a > b"]], expect: "1" }),
  bug("de-realloc", "memory", M(`
int *a = malloc(2 * sizeof(int));
if (!a) return 1;
a[0] = 7;
int *first = &a[0];
int *bigger = realloc(a, 100000 * sizeof(int));
if (!bigger) { free(a); return 1; }
printf("%d", *first);
free(bigger);`), [["first eski adresi göstermeye devam ediyor", "first still points at the old address"], ["realloc eski değerlerin hepsini siler", "realloc wipes out all of the old values"], ["a[0] realloc'tan sonra yazılmalıydı", "a[0] had to be set after realloc only"], ["100000 eleman realloc ile istenemez", "realloc cannot ask for 100000 elements"]],
    "realloc veriyi başka bir yere taşıyabilir. Eski yere verilmiş bütün işaretçiler o anda geçersiz olur, adresi bigger üzerinden yeniden almak gerekir.",
    "realloc may move the data somewhere else. Every pointer into the old place becomes invalid, so take the address again from bigger.",
    { fix: [["*first);", "bigger[0]);"], ["    int *first = &a[0];\n", ""]], expect: "7" }),
  bug("de-off-by-one-terminator", "strings", M(`
char src[] = "arena";
char *copy = malloc(strlen(src));
if (!copy) return 1;
strcpy(copy, src);
printf("%s", copy);
free(copy);`), [["'\\0' için bir bayt eksik ayrılmış", "One byte is missing for the '\\0'"], ["strlen yerine sizeof(char) gerekir", "It needs sizeof(char), not strlen"], ["strcpy'nin sırası ters verilmiş", "The strcpy arguments are reversed"], ["copy geri verilmeden yazılıyor", "copy is printed before it is freed"]],
    "strlen bitiş işaretini saymaz, strcpy ise onu da kopyalar. strlen(src) + 1 istenmeli. Tek baytlık taşmalar çoğu testte fark edilmez, bu yüzden tehlikelidir.",
    "strlen does not count the end marker but strcpy copies it. Ask for strlen(src) + 1. One byte overflows slip through most tests, which makes them dangerous.",
    { fix: [["strlen(src))", "strlen(src) + 1)"]], expect: "arena" })
];
