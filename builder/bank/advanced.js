// İleri: işaretçiler, bellek, struct, özyineleme ve temel algoritmalar.
const { M, F, out, fill, why } = require("./dsl");

module.exports = [
  // İşaretçiler
  out("a-ptr-write", "pointers", M(`
int a = 10;
int *p = &a;
*p = 25;
printf("%d", a);`), ["25", "10", "0", "35"],
    "p, a'nın adresini tutar. *p = 25 demek \"o adresteki kutuya 25 koy\" demektir, o kutu da a'dır.",
    "p holds the address of a. *p = 25 means \"put 25 in the box at that address\", and that box is a.", { old: "beginner:12" }),
  out("a-ptr-alias", "pointers", M(`
int x = 5;
int *p = &x;
int *q = p;
*q = 15;
printf("%d", *p);`), ["15", "5", "20", "0"],
    "p ve q aynı adresi gösterir. Birinden yapılan değişikliği öteki de görür, çünkü ortada tek bir x var.",
    "p and q point at the same address. A change through one is seen through the other because there is only one x.", { old: "advanced:18" }),
  out("a-ptr-retarget", "pointers", M(`
int a = 1, b = 2;
int *p = &a;
p = &b;
*p = 9;
printf("%d %d", a, b);`), ["1 9", "9 2", "9 9", "1 2"],
    "p = &b işaretçinin yönünü değiştirir. Sonraki yazma b'ye gider, a olduğu gibi kalır.",
    "p = &b changes where the pointer aims. The next write goes to b and a stays as it was."),
  out("a-ptr-value-copy", "pointers", M(`
int a = 1, b = 2;
int *p = &a, *q = &b;
*p = *q;
b = 7;
printf("%d %d", a, b);`), ["2 7", "7 7", "1 7", "2 2"],
    "*p = *q adresi değil değeri kopyalar, a 2 olur. İşaretçiler hâlâ farklı kutuları gösterdiği için b'nin 7 olması a'yı etkilemez.",
    "*p = *q copies the value, so a becomes 2. The pointers still aim at different boxes, so b turning 7 does not affect a."),
  out("a-ptr-swap", "pointers", M(`
int a = 10, b = 20;
swap(&a, &b);
printf("%d %d", a, b);`, `
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}`), ["20 10", "10 20", "20 20", "10 10"],
    "Fonksiyona adresler verildiği için asıl değişkenlere ulaşır ve onları takas eder.",
    "The function receives addresses, so it reaches the real variables and swaps them.", { old: "intermediate:21" }),
  fill("a-ptr-call", "pointers", ["Puanın 15 olması için fonksiyon nasıl çağrılmalı?", "How should the function be called so the score becomes 15?"], M(`
int score = 10;
___;
printf("%d", score);`, `
void bonus(int *s) {
    *s += 5;
}`), ["bonus(&score)", "bonus(score)", "bonus(*score)", "*bonus(score)"], "15",
    "Fonksiyon bir adres bekliyor. & işareti \"değişkenin adresi\" demektir.",
    "The function expects an address and & means \"the address of the variable\"."),
  why("a-ptr-why", "pointers", ["Bu fonksiyon neden işe yaramaz?", "Why does this function not work?"], F(`
void swap(int x, int y) {
    int t = x;
    x = y;
    y = t;
}`), [["Yalnızca kopyaları takas eder", "It only swaps copies"], ["t değişkeni gereksizdir", "The t variable is not needed"], ["Bir şey döndürmesi yasaktır", "It is not allowed to return"], ["x ve y aynı kutudadır", "x and y share one box"]],
    "x ve y, çağıranın değişkenlerinin kopyasıdır. Takas kopyalar üzerinde olur ve fonksiyon bitince kaybolur. Çözüm adres göndermek.",
    "x and y are copies of the caller's variables. The swap happens on the copies and vanishes when the function ends. Passing addresses fixes it.",
    { check: ["int a = 1, b = 2; swap(a, b); printf(\"%d %d\", a, b);", "1 2"] }),
  out("a-ptr-step", "pointers", M(`
int a[] = {10, 20, 30};
int *p = a;
p++;
printf("%d", *p);`), ["20", "11", "10", "30"],
    "p++ bir bayt değil, bir eleman ileri gider. Artık ikinci elemanı gösterir.",
    "p++ moves by one element, not by one byte. It now points at the second one."),
  out("a-ptr-paren", "pointers", M(`
int a[] = {10, 20, 30};
int *p = a;
(*p)++;
printf("%d %d", a[0], *p);`), ["11 11", "10 20", "11 20", "20 20"],
    "Parantez önce kutuyu açtırır, sonra içindeki sayıyı artırır. İşaretçi yerinden oynamaz.",
    "The parentheses open the box first and then bump the number inside. The pointer itself does not move.", { old: "intermediate:1" }),
  out("a-ptr-index", "pointers", M(`
int a[] = {10, 20, 30, 40, 50};
int *p = &a[2];
printf("%d %d", p[1], *(p - 1));`), ["40 20", "20 40", "30 10", "40 10"],
    "p artık 30'u gösteriyor. p[1] bir sonraki (40), p - 1 bir önceki (20) elemandır.",
    "p points at 30. p[1] is the next element (40) and p - 1 is the one before (20).", { old: "intermediate:5" }),
  out("a-ptr-distance", "pointers", M(`
int a[5] = {1, 2, 3, 4, 5};
int *p = &a[4];
int *q = &a[1];
printf("%d", (int)(p - q));`), ["3", "12", "4", "5"],
    "İki işaretçinin farkı aradaki eleman sayısıdır: 4 - 1 = 3.",
    "The difference of two pointers is the number of elements between them: 4 - 1 = 3.", { old: "intermediate:3" }),
  why("a-ptr-walk", "pointers", ["Fonksiyon neyi hesaplar?", "What does the function compute?"], F(`
int mystery(char *s) {
    char *p = s;
    while (*p) p++;
    return p - s;
}`), [["String'in uzunluğunu", "The length of the string"], ["Son harfin kodunu", "The code of the last letter"], ["Boşluk sayısını", "The number of spaces"], ["Harflerin toplamını", "The sum of the letters"]],
    "p, bitiş işaretine kadar yürür. Başlangıçtan ne kadar uzaklaştığı string'in uzunluğudur. strlen de özünde budur.",
    "p walks until the end marker. How far it got from the start is the length. strlen is the same idea.",
    { check: ["printf(\"%d\", mystery(\"arena\"));", "5"] }),
  out("a-ptr-null", "pointers", M(`
int *p = NULL;
if (p && *p > 0) {
    printf("YES");
} else {
    printf("NO");
}`), ["NO", "YES", "0", "NULL"],
    "p boş olduğu için && sağ tarafa hiç bakmaz ve *p okunmaz. Bu kontrol çökmeyi önler.",
    "p is empty, so && never looks at the right side and *p is not read. This check prevents a crash.", { old: "intermediate:34" }),
  out("a-ptr-double", "pointers", M(`
int x = 1, y = 2;
int *p = &x;
move(&p, &y);
*p = 9;
printf("%d %d", x, y);`, `
void move(int **pp, int *target) {
    *pp = target;
}`), ["1 9", "9 2", "1 2", "9 9"],
    "p'nin kendisini değiştirmek için p'nin adresi gerekir. Fonksiyondan sonra p, y'yi gösterir ve 9 oraya yazılır.",
    "To change p itself you need the address of p. After the call p aims at y, so 9 is written there.", { old: "advanced:11" }),
  out("a-ptr-local-copy", "pointers", M(`
int x = 1, y = 2;
int *p = &x;
move(p, &y);
*p = 9;
printf("%d %d", x, y);`, `
void move(int *p, int *target) {
    p = target;
}`), ["9 2", "1 9", "1 2", "9 9"],
    "Fonksiyon işaretçinin kopyasını alır ve kopyayı döndürür. Dışarıdaki p hâlâ x'i gösterir.",
    "The function gets a copy of the pointer and re-aims the copy. The p outside still points at x.", { old: "advanced:10" }),
  fill("a-ptr-sum", "pointers", ["Dizinin toplamını (60) bulmak için boşluğa ne gelmeli?", "What goes in the blank to sum the array (60)?"], M(`
int a[] = {10, 20, 30};
int sum = 0;
for (int *p = a; p < a + 3; p++) {
    sum += ___;
}
printf("%d", sum);`), ["*p", "(p - a)", "a[0]", "p[0] / 2"], "60",
    "p adrestir, *p o adresteki sayıdır. Toplanması gereken sayının kendisi.",
    "p is an address and *p is the number stored there. The number is what we want to add."),
  out("a-ptr-func", "pointers", M(`
int (*op)(int, int) = add;
int r = op(2, 3);
op = mul;
printf("%d %d", r, op(2, 3));`, `
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }`), ["5 6", "5 5", "6 6", "6 5"],
    "op bir fonksiyonu gösterir. Hangi fonksiyonu gösteriyorsa çağrı ona gider. Hesap makinesi tuşları gibi.",
    "op points at a function and the call goes wherever it aims, like the operation keys on a calculator.", { old: "intermediate:20" }),

  // Bellek
  out("a-mem-basic", "memory", M(`
int *box = malloc(sizeof(int));
if (box == NULL) return 1;
*box = 42;
int copy = *box;
free(box);
printf("%d", copy);`), ["42", "0", "4", "24"],
    "malloc yer kiralar, free yeri geri verir. copy ayrı bir değişken olduğu için kira bitse de 42'yi tutar.",
    "malloc rents space and free gives it back. copy is its own variable, so it keeps 42 after the lease ends."),
  why("a-mem-size", "memory", ["5 tamsayılık yer ayırmanın doğru yolu hangisi?", "Which one reserves room for 5 ints?"], F(`
int *a = /* ? */;`), ["malloc(5 * sizeof(int))", "malloc(5)", "malloc(sizeof(5))", "malloc(5 + sizeof(int))"],
    "malloc eleman sayısı değil bayt sayısı ister. Bir int genelde 4 bayt olduğu için 5 tanesi 20 bayt tutar.",
    "malloc wants bytes, not a number of elements. An int is usually 4 bytes, so five of them take 20.",
    { check: ["int *a = malloc(5 * sizeof(int)); int s = 0; for (int i = 0; i < 5; i++) { a[i] = i; s += a[i]; } printf(\"%d\", s); free(a);", "10"] }),
  why("a-mem-leak", "memory", ["Bu fonksiyon 1000 kez çağrılırsa ne olur?", "What happens if this function is called 1000 times?"], F(`
void greet() {
    char *text = malloc(100);
    strcpy(text, "hello");
    puts(text);
}`), [["Ayrılan bellek birikir, hiç geri verilmez", "Memory piles up and is never returned"], ["İkinci çağrıda program derlenmez", "The second call does not compile"], ["text her seferinde aynı yeri kullanır", "text uses the same spot every time"], ["Bellek fonksiyon bitince kendiliğinden döner", "Memory returns by itself when it ends"]],
    "Her çağrı 100 bayt ayırır ama free yok. Fonksiyon bitince adres unutulur, yer kiralı kalır. Buna bellek sızıntısı denir.",
    "Each call reserves 100 bytes and never calls free. The address is forgotten when the function ends but the space stays rented. This is a memory leak."),
  why("a-mem-owner", "memory", ["Hangi satır sırası güvenlidir?", "Which order of lines is safe?"], F(`
int *p = malloc(sizeof(int));
// 1: free(p);
// 2: printf("%d", *p);
// 3: *p = 5;`), ["3, 2, 1", "1, 3, 2", "3, 1, 2", "2, 3, 1"],
    "Önce doldur, sonra kullan, en son geri ver. Geri verilen ya da henüz doldurulmamış bir kutudan okumak hatadır.",
    "Fill it, use it, then give it back. Reading a box that was returned or never filled is a bug.",
    { check: ["int *p = malloc(sizeof(int)); *p = 5; printf(\"%d\", *p); free(p);", "5"] }),
  out("a-mem-list", "memory", M(`
struct Node c = {3, NULL};
struct Node b = {2, &c};
struct Node a = {1, &b};
int sum = 0;
for (struct Node *p = &a; p != NULL; p = p->next) {
    sum = sum * 10 + p->value;
}
printf("%d", sum);`, `
struct Node {
    int value;
    struct Node *next;
};`), ["123", "321", "6", "1"],
    "Bağlı liste define avına benzer: her düğüm sonrakinin yerini söyler. Sırayla 1, 12, 123 olur.",
    "A linked list is like a treasure hunt where each node tells you where the next one is. The value becomes 1, 12, 123.", { old: "intermediate:23" }),
  fill("a-mem-list-skip", "memory", ["Ortadaki düğümü listeden çıkarıp 13 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to remove the middle node and print 13?"], M(`
struct Node c = {3, NULL};
struct Node b = {2, &c};
struct Node a = {1, &b};
a.next = ___;
for (struct Node *p = &a; p != NULL; p = p->next) {
    printf("%d", p->value);
}`, `
struct Node {
    int value;
    struct Node *next;
};`), ["b.next", "&b", "NULL", "c.next"], "13",
    "a artık b'yi atlayıp b'nin gösterdiği yere, yani c'ye bağlanır. Zincirden halka çıkarmak bu kadar basittir.",
    "a skips b and links to where b was pointing, which is c. Taking a link out of a chain is that simple."),
  fill("a-mem-list-push", "memory", ["Yeni düğümü listenin başına ekleyip 012 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to put the new node at the front and print 012?"], M(`
struct Node b = {2, NULL};
struct Node a = {1, &b};
struct Node *head = &a;
struct Node fresh = {0, NULL};
fresh.next = ___;
head = &fresh;
for (struct Node *p = head; p != NULL; p = p->next) {
    printf("%d", p->value);
}`, `
struct Node {
    int value;
    struct Node *next;
};`), ["head", "&b", "NULL", "head->next"], "012",
    "Yeni düğüm önce eski başı gösterir, sonra head yeni düğüme çevrilir. Sıra ters olsaydı eski liste kaybolurdu.",
    "The new node first points at the old head and then head moves to it. The other order would lose the old list."),

  // Struct
  out("a-struct-ptr", "structs", M(`
struct Player hero = {100, 1};
hurt(&hero, 30);
printf("%d", hero.hp);`, `
struct Player { int hp; int level; };

void hurt(struct Player *p, int damage) {
    p->hp -= damage;
}`), ["70", "100", "30", "130"],
    "Adres gönderildiği için asıl oyuncunun canı azalır. p->hp, (*p).hp demenin kısa yoludur.",
    "The address was passed, so the real player loses health. p->hp is short for (*p).hp."),
  out("a-struct-copy-fn", "structs", M(`
struct Player hero = {100, 1};
hurt(hero, 30);
printf("%d", hero.hp);`, `
struct Player { int hp; int level; };

void hurt(struct Player p, int damage) {
    p.hp -= damage;
}`), ["100", "70", "30", "0"],
    "struct da kopyalanarak gönderilir. Hasarı kopya alır, asıl kahramanın canı 100 kalır.",
    "Structs are passed by copy as well. The copy takes the damage and the real hero stays at 100."),
  out("a-struct-array", "structs", M(`
struct Student list[] = {{"Ali", 60}, {"Ece", 90}, {"Can", 75}};
int best = 0;
for (int i = 1; i < 3; i++) {
    if (list[i].grade > list[best].grade) best = i;
}
printf("%s", list[best].name);`, `
struct Student { char *name; int grade; };`), ["Ece", "Ali", "Can", "90"],
    "best en yüksek notun yerini tutar. Yer bilinince aynı kişinin adına da ulaşılır.",
    "best keeps the position of the highest grade. Once you have the position you can reach that person's name too."),
  fill("a-struct-in-rect", "structs", ["Nokta kutunun içindeyse 1 yazmalı. Boşluğa ne gelmeli?", "It must print 1 when the point is inside the box. What goes in the blank?"], M(`
struct Point p = {3, 4};
struct Box b = {0, 0, 10, 5};
int inside = p.x >= b.left && p.x <= b.right &&
             p.y >= b.top && ___;
printf("%d", inside);`, `
struct Point { int x, y; };
struct Box { int left, top, right, bottom; };`), ["p.y <= b.bottom", "p.y >= b.bottom", "p.x == b.bottom", "p.y > b.right"], "1",
    "Dört kenar için dört koşul gerekir, eksik olan alt kenar. Oyunlardaki tıklama ve çarpışma kontrolünün temeli budur.",
    "Four sides need four conditions and the bottom one is missing. Click and collision checks in games start here."),
  out("a-enum-next", "structs", M(`
enum Light now = GREEN;
for (int i = 0; i < 4; i++) {
    now = (now + 1) % 3;
}
printf("%d", now);`, `
enum Light { RED, YELLOW, GREEN };`), ["0", "2", "1", "6"],
    "enum isimlere 0, 1, 2 sayılarını verir. GREEN = 2'den başlayıp 4 adım: 0, 1, 2, 0.",
    "enum gives the names 0, 1, 2. Starting at GREEN = 2 and taking 4 steps: 0, 1, 2, 0.", { old: "intermediate:25" }),

  // Özyineleme
  out("a-rec-fact", "recursion", M(`
printf("%d", f(4));`, `
int f(int n) {
    if (n <= 1) return 1;
    return n * f(n - 1);
}`), ["24", "10", "4", "12"],
    "4 * 3 * 2 * 1 = 24. Her çağrı işi biraz küçültüp kendine devreder, 1'e gelince geri dönülür.",
    "4 * 3 * 2 * 1 = 24. Each call shrinks the job and hands it to itself, then unwinds at 1.", { old: "expert:35" }),
  out("a-rec-after", "recursion", M(`
walk(3);`, `
void walk(int n) {
    if (n == 0) return;
    walk(n - 1);
    printf("%d", n);
}`), ["123", "321", "3", "0123"],
    "Yazma işi çağrıdan sonra geldiği için önce en dibe inilir, sayılar dönüş yolunda yazılır.",
    "Printing comes after the call, so it dives to the bottom first and writes on the way back.", { old: "intermediate:29" }),
  out("a-rec-before", "recursion", M(`
walk(3);`, `
void walk(int n) {
    if (n == 0) return;
    printf("%d", n);
    walk(n - 1);
}`), ["321", "123", "3210", "333"],
    "Yazma işi çağrıdan önce geldiği için sayılar inerken yazılır.",
    "Printing comes before the call, so it writes on the way down."),
  out("a-rec-sum", "recursion", M(`
printf("%d", f(5));`, `
int f(int n) {
    if (n == 0) return 0;
    return n + f(n - 1);
}`), ["15", "5", "120", "10"],
    "5 + 4 + 3 + 2 + 1 + 0 = 15.",
    "5 + 4 + 3 + 2 + 1 + 0 = 15."),
  why("a-rec-stop", "recursion", ["f(3) çağrılırsa ne olur?", "What happens when f(3) is called?"], F(`
int f(int n) {
    return n + f(n - 1);
}`), [["Hiç durmadan kendini çağırır", "It keeps calling itself"], ["6 döndürür", "It returns 6"], ["3 döndürür", "It returns 3"], ["0 olunca kendisi durur", "It stops by itself at 0"]],
    "Durma koşulu yok. Bilgisayar 0'da durman gerektiğini tahmin edemez, bellek dolana kadar devam eder.",
    "There is no stopping condition. The computer cannot guess that you wanted to stop at 0 and goes on until memory runs out."),
  fill("a-rec-base", "recursion", ["Üs alma fonksiyonunun 3 üssü 4 için 81 vermesi için boşluğa ne gelmeli?", "What goes in the blank so 3 to the power 4 gives 81?"], M(`
printf("%d", power(3, 4));`, `
int power(int b, int e) {
    if (e == 0) return ___;
    return b * power(b, e - 1);
}`), ["1", "0", "b", "e"], "81",
    "Her sayının 0. kuvveti 1'dir. 0 döndürülseydi bütün çarpım 0 olurdu.",
    "Any number to the power 0 is 1. Returning 0 would turn the whole product into 0."),
  out("a-rec-count", "recursion", M(`
printf("%d", digits(90210));`, `
int digits(int n) {
    if (n < 10) return 1;
    return 1 + digits(n / 10);
}`), ["5", "4", "12", "9"],
    "Her çağrı bir basamak siler ve 1 ekler. Tek basamak kalınca durur.",
    "Each call removes a digit and adds 1. It stops when a single digit is left."),
  why("a-rec-mystery", "recursion", ["f(a, b) neyi hesaplar? (b sıfır veya daha büyük)", "What does f(a, b) compute? (b is zero or more)"], F(`
int f(int a, int b) {
    if (b == 0) return 0;
    return a + f(a, b - 1);
}`), [["a çarpı b", "a times b"], ["a artı b", "a plus b"], ["a üssü b", "a to the power b"], ["a eksi b", "a minus b"]],
    "a sayısı b kez toplanır. Çarpma işleminin ta kendisi.",
    "a is added b times, which is exactly what multiplication means.",
    { check: ["printf(\"%d %d\", f(6, 7), f(5, 0));", "42 0"] }),

  // Algoritmalar
  out("a-alg-bubble", "algorithms", M(`
int a[] = {5, 1, 4, 2};
for (int i = 0; i < 3; i++) {
    if (a[i] > a[i + 1]) {
        int t = a[i];
        a[i] = a[i + 1];
        a[i + 1] = t;
    }
}
for (int i = 0; i < 4; i++) printf("%d", a[i]);`), ["1425", "1245", "5142", "1452"],
    "Tek turda 5 yan yana takaslarla en sona taşınır, gerisi tam sıralanmaz. Kabarcık sıralama bu turu tekrarlar.",
    "In one pass 5 is carried to the end by neighbour swaps and the rest is not fully sorted. Bubble sort repeats this pass."),
  fill("a-alg-bubble-desc", "algorithms", ["Büyükten küçüğe (4321) sıralamak için boşluğa ne gelmeli?", "What goes in the blank to sort from large to small (4321)?"], M(`
int a[] = {3, 1, 4, 2};
for (int k = 0; k < 3; k++) {
    for (int i = 0; i < 3; i++) {
        if (a[i] ___ a[i + 1]) {
            int t = a[i];
            a[i] = a[i + 1];
            a[i + 1] = t;
        }
    }
}
for (int i = 0; i < 4; i++) printf("%d", a[i]);`), ["<", ">", "==", ">="], "4321",
    "Soldaki küçükse yer değiştirir, böylece küçükler sağa kayar. Sıralamanın yönünü tek bir işaret belirler.",
    "If the left one is smaller they swap, so small values drift right. A single sign decides the direction."),
  why("a-alg-binary-steps", "algorithms", ["Sıralı 1000 kayıtta ikili arama en fazla kaç adım atar?", "At most how many steps does binary search take on 1000 sorted records?"], F(`
while (low <= high) {
    int mid = (low + high) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] < key) low = mid + 1;
    else high = mid - 1;
}`), ["10", "1000", "500", "100"],
    "Her adımda kalan kayıtların yarısı elenir: 1000, 500, 250... 10 adımda biter. Telefon rehberini ortadan açmak gibi.",
    "Each step throws away half of what is left: 1000, 500, 250 and so on. It ends within 10 steps, like opening a phone book in the middle.",
    { check: ["int most = 0;\nfor (int key = 0; key < 1000; key++) { int low = 0, high = 999, s = 0; while (low <= high) { s++; int mid = (low + high) / 2; if (mid == key) break; if (mid < key) low = mid + 1; else high = mid - 1; } if (s > most) most = s; }\nprintf(\"%d\", most);", "10"] }),
  why("a-alg-binary-need", "algorithms", ["İkili arama hangi dizide güvenle çalışır?", "On which array does binary search work reliably?"], F(`
int find(int *a, int n, int key);
// ortadan başlar, her adımda yarısını eler`), ["{1, 3, 5, 8}", "{3, 1, 8, 5}", "{8, 1, 5, 3}", "{5, 8, 1, 3}"],
    "Hangi yarının eleneceğine karar verebilmek için dizinin sıralı olması gerekir.",
    "The array must be sorted, otherwise you cannot tell which half to drop."),
  out("a-alg-gcd", "algorithms", M(`
int a = 48, b = 18;
while (b != 0) {
    int r = a % b;
    a = b;
    b = r;
}
printf("%d", a);`), ["6", "18", "2", "0"],
    "(48,18), (18,12), (12,6), (6,0). Kalan 0 olunca a en büyük ortak bölendir. Öklid bu yöntemi 2300 yıl önce yazdı.",
    "(48,18), (18,12), (12,6), (6,0). When the remainder is 0, a is the greatest common divisor. Euclid wrote this down about 2300 years ago."),
  out("a-alg-two-sum", "algorithms", M(`
int a[] = {1, 3, 4, 6, 9};
int i = 0, j = 4;
while (a[i] + a[j] != 10) {
    if (a[i] + a[j] > 10) j--;
    else i++;
}
printf("%d %d", a[i], a[j]);`), ["1 9", "4 6", "3 7", "0 4"],
    "En küçük ve en büyükle başlanır. 1 + 9 zaten 10 olduğu için döngü hiç dönmez. 4 + 6 da 10 eder ama sıra ona gelmez.",
    "It starts with the smallest and the largest. 1 + 9 is already 10, so the loop never runs. 4 + 6 also works but is never reached."),
  why("a-alg-insert", "algorithms", ["Bu parça neyi yapar? (a dizisinin ilk i elemanı sıralı)", "What does this piece do? (the first i elements of a are sorted)"], F(`
int x = a[i];
int j = i - 1;
while (j >= 0 && a[j] > x) {
    a[j + 1] = a[j];
    j--;
}
a[j + 1] = x;`), [["x'i sıralı kısımda yerine koyar", "It puts x in its place in the sorted part"], ["x'i dizinin en başına koyar", "It puts x at the very front"], ["x'ten büyükleri siler", "It deletes everything above x"], ["Diziyi ters çevirir", "It reverses the array"]],
    "Büyükler birer adım sağa kayar, açılan boşluğa x girer. Elindeki iskambil kâğıtlarını dizmek gibi.",
    "Larger ones step right and x drops into the gap, just like sorting playing cards in your hand.",
    { check: ["int a[] = {1, 4, 6, 3, 9}; int i = 3;\n@CODE@\nfor (int k = 0; k < 5; k++) printf(\"%d\", a[k]);", "13469"] }),
  fill("a-alg-prime-limit", "algorithms", ["Asal kontrolünde gereksiz denemeleri kesmek için hangi koşul yazılır? (49 için 0, 47 için 1 vermeli)", "Which condition cuts needless tries in a prime check? (must give 0 for 49 and 1 for 47)"], M(`
printf("%d%d", prime(49), prime(47));`, `
int prime(int n) {
    for (int i = 2; ___; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}`), ["i * i <= n", "i * i < n", "i <= n", "i < 5"], "01",
    "Bir sayının köküne kadar bölen yoksa sonrasında da yoktur. Eşitlik şart, yoksa 49 = 7 * 7 gözden kaçar.",
    "If there is no divisor up to the square root, there is none after it. Equality matters, or 49 = 7 * 7 slips through."),
  out("a-alg-fib", "algorithms", M(`
int a = 0, b = 1;
for (int i = 0; i < 6; i++) {
    int next = a + b;
    a = b;
    b = next;
}
printf("%d", a);`), ["8", "13", "5", "21"],
    "a sırayla 1, 1, 2, 3, 5, 8 olur. Her sayı önceki ikisinin toplamıdır.",
    "a becomes 1, 1, 2, 3, 5, 8. Each number is the sum of the previous two."),
  why("a-alg-which-fast", "algorithms", ["n iki katına çıkınca bu kodun işi yaklaşık kaç kat artar?", "If n doubles, by how much does the work grow, roughly?"], F(`
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        work();
    }
}`), [["4 kat", "4 times"], ["2 kat", "2 times"], ["Değişmez", "It stays the same"], ["n kat", "n times"]],
    "İş n * n kadardır. n iki katına çıkınca 2 * 2 = 4 kat olur. Program büyük veride yavaşladığında ilk bakılacak yer iç içe döngülerdir.",
    "The work is n * n, so doubling n gives 2 * 2 = 4 times as much. Nested loops are the first place to look when a program slows down.",
    { check: ["int c[2];\nfor (int k = 0; k < 2; k++) { int n = 10 * (k + 1); c[k] = 0; for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) c[k]++; }\nprintf(\"%d\", c[1] / c[0]);", "4"] }),

  // Bit düzeyi
  out("a-bit-and-odd", "bitwise", M(`
for (int n = 4; n <= 7; n++) {
    printf("%d", n & 1);
}`), ["0101", "1010", "4567", "0011"],
    "n & 1 yalnızca son bite bakar. Tek sayıların son biti 1'dir.",
    "n & 1 only looks at the last bit. Odd numbers end with a 1 bit.", { old: "beginner:20" }),
  out("a-bit-shift", "bitwise", M(`
int x = 5;
printf("%d %d", x << 1, x >> 1);`), ["10 2", "6 4", "10 3", "51 5"],
    "Sola kaydırmak 2 ile çarpar, sağa kaydırmak 2'ye böler ve küsuratı atar.",
    "Shifting left multiplies by 2, shifting right divides by 2 and drops the fraction.", { old: "beginner:21" }),
  out("a-bit-flags", "bitwise", M(`
int perms = 0;
perms = perms | READ;
perms = perms | RUN;
printf("%d", perms);`, `
enum { READ = 4, WRITE = 2, RUN = 1 };`), ["5", "4", "7", "1"],
    "Her izin ayrı bir bittir ve | onları aynı sayıda toplar: 4 + 1 = 5. Linux'taki chmod 755 izinleri de böyle çalışır.",
    "Each permission is its own bit and | gathers them in one number: 4 + 1 = 5. chmod 755 on Linux works the same way."),
  fill("a-bit-has-flag", "bitwise", ["Yazma izni var mı diye bakıp 1 yazdırmak için boşluğa ne gelmeli?", "What goes in the blank to test for write permission and print 1?"], M(`
int perms = 6;
printf("%d", ___);`, `
enum { READ = 4, WRITE = 2, RUN = 1 };`), ["(perms & WRITE) != 0", "(perms | WRITE)", "perms == WRITE", "(perms & RUN) != 0"], "1",
    "& yalnızca ortak bitleri bırakır. Sonuç 0 değilse o izin vardır. == ise yalnızca tek izin varken tutardı.",
    "& keeps only the shared bits. If the result is not 0, the permission is there. == would only match when it is the single one."),
  out("a-bit-xor-twice", "bitwise", M(`
int secret = 25;
int key = 7;
int hidden = secret ^ key;
printf("%d", hidden ^ key);`), ["25", "7", "30", "32"],
    "Aynı anahtarla iki kez XOR yapmak başa döndürür. Basit şifrelemelerin temeli budur.",
    "XOR with the same key twice brings you back. Simple encryption is built on this."),
  why("a-bit-popcount", "bitwise", ["Fonksiyon neyi sayar?", "What does the function count?"], F(`
int f(unsigned n) {
    int c = 0;
    while (n) {
        c += n & 1;
        n >>= 1;
    }
    return c;
}`), [["1 olan bitleri", "The bits that are 1"], ["Basamakları", "The decimal digits"], ["0 olan bitleri", "The bits that are 0"], ["Bölenleri", "The divisors"]],
    "Son bit 1 ise c artar, sonra sayı bir bit sağa kayar. Sayı bitene kadar her bite tek tek bakılır.",
    "If the last bit is 1, c grows, then the number shifts right. Every bit is inspected until none is left.",
    { check: ["printf(\"%d %d %d\", f(7), f(8), f(255));", "3 1 8"] }),

  // Mantık
  why("a-logic-invariant", "logic", ["Her turun sonunda hangisi hep doğrudur?", "Which statement is always true at the end of each round?"], F(`
int x = 0, y = 10;
while (x < 10) {
    x++;
    y--;
}`), ["x + y == 10", "x == y", "x < y", "x * y == 10"],
    "Biri 1 artarken öteki 1 azalır, toplam değişmez. Hiç değişmeyen bir şey bulmak, bir döngünün doğru çalıştığını kanıtlamanın en güçlü yoludur.",
    "One grows by 1 as the other drops by 1, so the sum never changes. Finding what stays fixed is the strongest way to prove a loop is right.",
    { check: ["int x = 0, y = 10, bad = 0;\nwhile (x < 10) { x++; y--; if (x + y != 10) bad++; }\nprintf(\"%d\", bad);", "0"] }),
  out("a-logic-stack", "logic", M(`
int stack[5], top = 0;
stack[top++] = 1;
stack[top++] = 2;
top--;
stack[top++] = 3;
while (top > 0) printf("%d", stack[--top]);`), ["31", "13", "321", "123"],
    "Yığın, üst üste konan tabaklar gibidir. 2 konur ve alınır, 3 konur. Sonra üstten alta: 3, 1.",
    "A stack is like a pile of plates. 2 goes on and comes off, then 3 goes on. From the top down: 3, 1."),
  out("a-logic-brackets", "logic", M(`
char s[] = "(())(";
int open = 0;
for (int i = 0; s[i]; i++) {
    if (s[i] == '(') open++;
    else open--;
}
printf("%d", open);`), ["1", "0", "3", "5"],
    "Açılan artırır, kapanan azaltır. Sonuç 0 değilse kapanmamış parantez vardır. Derleyiciler de buna benzer bir sayım yapar.",
    "Opening adds one and closing removes one. A result other than 0 means something was left open. Compilers do a similar count."),
  why("a-logic-majority", "logic", ["Kod {2, 2, 1, 2, 3} dizisi için ne yazar?", "What does the code print for {2, 2, 1, 2, 3}?"], F(`
int pick = 0, power = 0;
for (int i = 0; i < 5; i++) {
    if (power == 0) pick = a[i];
    if (a[i] == pick) power++;
    else power--;
}
printf("%d", pick);`), ["2", "1", "3", "0"],
    "Aynı oy güç katar, farklı oy güç düşürür. Oyların yarısından fazlasını alan aday sonunda ayakta kalır. Boyer-Moore oylaması olarak bilinir.",
    "A matching vote adds power and a different one removes it. A candidate with more than half the votes survives. This is known as Boyer-Moore voting.",
    { check: ["int a[] = {2, 2, 1, 2, 3};\n@CODE@", "2"] }),
  why("a-logic-state", "logic", ["Turnike hangi durumda kişiyi içeri alır?", "When does the turnstile let a person in?"], F(`
int unlocked = 0;
void on_event(char e) {
    if (e == 'c') unlocked = 1;           // coin
    if (e == 'p' && unlocked) {           // push
        enter();
        unlocked = 0;
    }
}`), [["Jeton atılıp sonra itilince", "After a coin and then a push"], ["Her itişte", "On every push"], ["Her jetonda", "On every coin"], ["İtilip sonra jeton atılınca", "After a push and then a coin"]],
    "Jeton kilidi açar, itme hem geçirir hem yeniden kilitler. Bu yapıya durum makinesi denir, oyunlarda ve ağ protokollerinde çok kullanılır.",
    "A coin unlocks it, a push lets you through and locks it again. This is a state machine, common in games and network protocols."),
  out("a-logic-queue", "logic", M(`
int queue[5], head = 0, tail = 0;
queue[tail++] = 1;
queue[tail++] = 2;
head++;
queue[tail++] = 3;
while (head < tail) printf("%d", queue[head++]);`), ["23", "32", "123", "13"],
    "Kuyrukta ilk gelen ilk çıkar, banka sırası gibi. 1 çıkar, 3 sona eklenir, kalanlar sırayla 2 ve 3.",
    "In a queue the first in is the first out, like a line at the bank. 1 leaves, 3 joins the end, and 2 then 3 remain."),
  fill("a-logic-wrap", "logic", ["Yılan ekranın sağından çıkınca soldan (0) girmeli. Genişlik 20 ise boşluğa ne gelmeli?", "When the snake leaves on the right it must come back on the left (0). The width is 20. What goes in the blank?"], M(`
int x = 19;
x = ___;
printf("%d", x);`), ["(x + 1) % 20", "x + 1 % 20", "x % 20", "(x + 1) / 20"], "0",
    "20 % 20 = 0. Parantez olmazsa önce 1 % 20 hesaplanır ve sonuç 20 olur, yani yılan ekrandan çıkar.",
    "20 % 20 = 0. Without parentheses 1 % 20 is computed first and the result is 20, so the snake leaves the screen.")
];
