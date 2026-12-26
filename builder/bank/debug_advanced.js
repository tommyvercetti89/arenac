// Hata avı, ileri: bellek, işaretçi ve algoritma hataları.
const { M, bug } = require("./dsl");

const NODE = `
struct Node { int v; struct Node *next; };`;

module.exports = [
  bug("da-double-free", "memory", M(`
int *p = malloc(sizeof(int));
if (!p) return 1;
*p = 7;
printf("%d", *p);
free(p);
free(p);`), [["Aynı bellek iki kez geri veriliyor", "The same memory is freed twice"], ["free'den önce p NULL yapılmalıydı", "p had to be NULL before free"], ["malloc sonucu hiç kontrol edilmiyor", "The malloc result is never checked"], ["sizeof(int) yerine 1 yazılmalıydı", "It had to be 1 and not sizeof(int)"]],
    "Bir kez geri verilen kutu artık senin değil. Güvenlikte bu hatanın numarası CWE-415'tir ve saldırganlar bunu kullanabilir.",
    "Once returned, the box is no longer yours. In security this bug is CWE-415 and attackers can exploit it.",
    { fix: [["    free(p);\n    free(p);", "    free(p);"]], expect: "7", old: "debug:advanced:0" }),
  bug("da-use-after-free", "memory", M(`
int *score = malloc(sizeof(int));
if (!score) return 1;
*score = 90;
free(score);
printf("%d", *score);`), [["Geri verilen bellek okunuyor", "Freed memory is being read"], ["score için & işareti eksik", "The & sign is missing on score"], ["malloc main içinde kullanılamaz", "malloc cannot be used in main"], ["free en başta çağrılmalıydı", "free had to be called first"]],
    "Önce kullan, sonra geri ver. free'den sonra okumak CWE-416 olarak bilinir ve tarayıcılarda görülen en tehlikeli açıklardandır.",
    "Use it first, then give it back. Reading after free is known as CWE-416 and is among the most dangerous bugs found in browsers.",
    { fix: [["    free(score);\n    printf(\"%d\", *score);", "    printf(\"%d\", *score);\n    free(score);"]], expect: "90", old: "debug:advanced:1" }),
  bug("da-overflow", "strings", M(`
char name[5];
strcpy(name, "Vercingetorix");
printf("%s", name);`), [["Yazı kutuya sığmıyor", "The text does not fit"], ["name küçük harf olmalı", "name needs lower case"], ["strcpy dizi kopyalamaz", "strcpy cannot copy arrays"], ["Kutu NULL yapılmalıydı", "The box had to be NULL"]],
    "strcpy yer var mı diye bakmaz, yandaki belleğin üstüne yazar. Bu hataya tampon taşması (CWE-120) denir. Kutu en az 14 bayt olmalı.",
    "strcpy never checks for room and writes over the memory next door. This is a buffer overflow (CWE-120). The box needs at least 14 bytes.",
    { fix: [["name[5]", "name[14]"]], expect: "Vercingetorix", old: "debug:advanced:6" }),
  bug("da-wild-pointer", "pointers", M(`
int *p = NULL;
*p = 5;
printf("%d", *p);`), [["p hiçbir yeri göstermiyor", "p points at nothing"], ["*p yerine &p yazılmalı", "It should be &p, not *p"], ["5 sayısı fazla büyük", "The number 5 is too big"], ["p'nin tipi int olmalı", "p should be a plain int"]],
    "Adres defteri boşken mektup gönderilmez. Önce p'ye gerçek bir değişkenin adresi verilmeli.",
    "You cannot post a letter with an empty address. Give p the address of a real variable first.",
    { fix: [["int *p = NULL;", "int x;\n    int *p = &x;"]], expect: "5", old: "debug:intermediate:6" }),
  bug("da-dot-arrow", "structs", M(`
struct User u = {42};
struct User *p = &u;
printf("%d", p.id);`, `
struct User { int id; };`), [["p.id yerine p->id yazılmalı", "It should be p->id, not p.id"], ["struct içinde int bulunamaz", "A struct cannot hold an int"], ["u için malloc gerekiyordu", "u needed a malloc call"], ["& yerine * kullanılmalıydı", "It had to use *, not &"]],
    "Paketin kendisi elindeyse nokta, adresi elindeyse ok kullanılır.",
    "Use a dot when you hold the package itself and an arrow when you hold its address.",
    { fix: [["p.id", "p->id"]], expect: "42", old: "debug:advanced:9" }),
  bug("da-ptr-swap-noop", "pointers", M(`
int a = 1, b = 2;
swap(&a, &b);
printf("%d %d", a, b);`, `
void swap(int *x, int *y) {
    int *t = x;
    x = y;
    y = t;
}`), [["Değerler değil adresler takas ediliyor", "It swaps the addresses, not the values"], ["swap'e adres yerine a ve b verilmeli", "swap should get a and b, no addresses"], ["t değişkeni malloc ile ayrılmalıydı", "The t variable needed a malloc call"], ["Fonksiyonun int döndürmesi gerekiyor", "The function has to return an int"]],
    "x ve y, adreslerin kopyalarıdır. Onları değiştirmek dışarıda hiçbir şeyi değiştirmez. Kutuların içine *x ve *y ile ulaşılır.",
    "x and y are copies of the addresses. Changing them changes nothing outside. The boxes are reached with *x and *y.",
    { fix: [["int *t = x;", "int t = *x;"], ["    x = y;", "    *x = *y;"], ["    y = t;", "    *y = t;"]], expect: "2 1" }),
  bug("da-moved-free", "memory", M(`
char *s = malloc(4);
if (!s) return 1;
strcpy(s, "abc");
while (*s) {
    printf("%c", *s);
    s++;
}
free(s);`), [["free'ye baştaki adres gitmiyor", "free does not get the first address"], ["4 bayt \"abc\" için yetmiyor", "4 bytes are too few for \"abc\""], ["while yerine for kullanılmalı", "It should use for and not while"], ["strcpy'den önce free gerekir", "free is needed before strcpy"]],
    "s döngüde ilerlediği için ilk adres kayboldu. Yürümek için ayrı bir işaretçi kullan, asıl adresi sakla.",
    "s moved along in the loop and the first address is lost. Walk with a separate pointer and keep the original.",
    { fix: [["while (*s) {\n        printf(\"%c\", *s);\n        s++;", "for (char *p = s; *p; p++) {\n        printf(\"%c\", *p);"]], expect: "abc", old: "debug:advanced:8" }),
  bug("da-list-free", "memory", M(`
struct Node *head = NULL;
for (int i = 0; i < 2; i++) {
    struct Node *n = malloc(sizeof *n);
    if (!n) return 1;
    n->v = i;
    n->next = head;
    head = n;
}
while (head) {
    free(head);
    head = head->next;
}
printf("OK");`, NODE), [["next, düğüm silindikten sonra okunuyor", "next is read after the node is freed"], ["Liste ters sırada kurulduğu için bozuk", "The list is broken since it is reversed"], ["Son düğümün next değeri NULL değil", "The next of the last node is not NULL"], ["free yalnızca bir kez çağrılabilir", "free can only be called a single time"]],
    "Geri verilen kutunun içine bakılıyor. Sonraki adres önce bir değişkene alınmalı, sonra free çağrılmalı.",
    "It looks inside a box it has already returned. Save the next address first and then call free.",
    { fix: [["        free(head);\n        head = head->next;", "        struct Node *next = head->next;\n        free(head);\n        head = next;"]], expect: "OK" }),
  bug("da-list-lost", "memory", M(`
struct Node a = {1, NULL}, fresh = {0, NULL};
struct Node *head = &a;
head = &fresh;
fresh.next = head;
int n = 0;
for (struct Node *p = head; p && n < 5; p = p->next) {
    printf("%d", p->v);
    n++;
}`, NODE), [["Yeni düğüm kendisini gösteriyor", "The new node points at itself"], ["head en başta NULL olmalıydı", "head had to be NULL at first"], ["fresh için v değeri verilmemiş", "fresh was given no v value"], ["for döngüsü bir adım eksik", "The for loop is one step short"]],
    "head önce değiştirildiği için fresh.next = head, fresh'i kendine bağlar ve eski liste kaybolur. İki satırın yeri değişmeli.",
    "head was changed first, so fresh.next = head ties fresh to itself and the old list is lost. The two lines must switch places.",
    { fix: [["    head = &fresh;\n    fresh.next = head;", "    fresh.next = head;\n    head = &fresh;"]], expect: "01" }),
  bug("da-rec-base", "recursion", M(`
printf("%d", sum(5));`, `
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 2);
}`), [["5'ten ikişer inince 0'a denk gelmiyor", "Stepping by 2 from 5 never lands on 0"], ["return 0 yerine return 1 yazılmalıydı", "It had to be return 1, not return 0"], ["sum adı C'de kullanılamaz", "The name sum cannot be used in C"], ["n parametresi işaretçi olmalıydı", "The n parameter had to be a pointer"]],
    "5, 3, 1, -1 diye 0'ın üstünden atlar ve hiç durmaz. n <= 0 yazmak her başlangıç için güvenlidir.",
    "It goes 5, 3, 1, -1, jumps over 0 and never stops. n <= 0 is safe for any starting point.",
    { fix: [["n == 0", "n <= 0"]], expect: "9" }),
  bug("da-binary-stuck", "algorithms", M(`
int a[] = {1, 3, 5, 7};
int lo = 0, hi = 3, turns = 0;
while (lo <= hi && turns < 50) {
    turns++;
    int mid = (lo + hi) / 2;
    if (a[mid] == 7) break;
    if (a[mid] < 7) lo = mid;
    else hi = mid;
}
printf("%d", turns);`), [["lo = mid aynı yerde takılı kalıyor", "lo = mid gets stuck in one place"], ["Dizi büyükten küçüğe sıralanmalı", "The array has to be in descending order"], ["mid hesabında 2 yerine 3 olmalı", "mid should divide by 3, not by 2"], ["break yerine continue gerekiyor", "It needs continue instead of break"]],
    "lo 2, hi 3 iken mid hep 2 çıkar ve arama ilerlemez. Ortaya zaten bakıldı, lo = mid + 1 ile onu da ele.",
    "With lo at 2 and hi at 3, mid is always 2 and the search never moves. The middle was already checked, so drop it with lo = mid + 1.",
    { fix: [["lo = mid;", "lo = mid + 1;"], ["hi = mid;", "hi = mid - 1;"]], expect: "3" }),
  bug("da-macro-twice", "operators", `#include <stdio.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main() {
    int i = 5;
    int m = MAX(i++, 2);
    printf("%d %d", m, i);
    return 0;
}`, [["i++ iki kez çalışıyor", "i++ runs two times"], ["MAX küçük harf olmalı", "MAX should be lower case"], ["Parantezler gereksiz", "The parentheses are useless"], ["2 ile 5 yer değiştirmeli", "2 and 5 should swap"]],
    "Makro i++ yazısını iki yere yapıştırır ve i 7 olur. Makroya yan etkisi olan ifade verme ya da gerçek bir fonksiyon yaz.",
    "The macro pastes i++ in two places and i becomes 7. Do not pass expressions with side effects to a macro, or write a real function.",
    { fix: [["MAX(i++, 2);", "MAX(i, 2);\n    i++;"]], expect: "5 6", old: "debug:advanced:4" }),
  bug("da-literal-write", "strings", M(`
char *s = "arena";
s[0] = 'A';
printf("%s", s);`), [["Sabit yazı değiştirilmeye çalışılıyor", "It tries to change a constant text"], ["'A' yerine \"A\" yazılması gerekiyordu", "It had to be \"A\" instead of 'A'"], ["s[0] yerine s[1] değiştirilmeliydi", "It had to change s[1] and not s[0]"], ["char * yerine int * kullanılmalıydı", "It had to use int * and not char *"]],
    "Tırnak içindeki yazı salt okunur bir yerde durur. char s[] = \"arena\"; yazınca sana ait, değiştirebileceğin bir kopya oluşur.",
    "Quoted text lives in a read-only place. With char s[] = \"arena\"; you get your own copy that you can change.",
    { fix: [["char *s =", "char s[] ="]], expect: "Arena", old: "debug:advanced:3" }),
  bug("da-malloc-bytes", "memory", M(`
int *a = malloc(4);
if (!a) return 1;
for (int i = 0; i < 4; i++) a[i] = i;
printf("%d", a[3]);
free(a);`), [["4 int yerine 4 bayt ayrılmış", "It reserved 4 bytes, not 4 ints"], ["a[3] yerine a[4] yazılmalıydı", "It had to print a[4], not a[3]"], ["free döngünün içinde olmalıydı", "free had to be inside the loop"], ["i 1'den başlamak zorundaydı", "i was required to start from 1"]],
    "malloc bayt sayar. 4 tamsayı için 4 * sizeof(int) istemek gerekir, yoksa kalanlar başkasının yerine yazılır.",
    "malloc counts bytes. Ask for 4 * sizeof(int) to hold 4 ints, otherwise the rest lands on someone else's space.",
    { fix: [["malloc(4)", "malloc(4 * sizeof(int))"]], expect: "3" }),
  bug("da-int-overflow", "variables", M(`
int seconds = 60 * 60 * 24 * 365;
int ms = seconds * 1000;
printf("%d", ms > 0);`), [["Sonuç int'e sığmayıp taşıyor", "The result overflows an int"], ["Bir yıl 366 gün olmalıydı", "A year had to be 366 days"], ["1000 yerine 100 ile çarpılmalı", "It should multiply by 100"], ["Önce toplama yapılması gerekir", "It should add before it multiplies"]],
    "31.536.000 saniye, milisaniyeye çevrilince 31 milyarı aşar. int yaklaşık 2,1 milyara kadar tutar. long long kullan.",
    "31,536,000 seconds become more than 31 billion milliseconds. An int holds about 2.1 billion. Use long long.",
    { fix: [["int ms = seconds * 1000", "long long ms = seconds * 1000LL"]], expect: "1" })
];
