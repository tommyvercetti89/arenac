// Hata avı, orta: diziler, string'ler, fonksiyonlar ve sessiz mantık hataları.
const { M, bug } = require("./dsl");

module.exports = [
  bug("di-max-zero", "logic", M(`
int temps[] = {-8, -3, -5};
int max = 0;
for (int i = 0; i < 3; i++) {
    if (temps[i] > max) max = temps[i];
}
printf("%d", max);`), [["max'ın başlangıç değeri 0 olmamalı", "max should not start at 0"], ["> işareti yerine < yazılmalı", "It should use < instead of >"], ["Döngü 1'den başlamak zorunda", "The loop has to start from 1"], ["Dizi eksi sayı tutamaz", "The array cannot hold negatives"]],
    "Bütün sıcaklıklar eksi olunca hiçbiri 0'ı geçemez ve olmayan bir değer, 0, yazılır. max ilk elemanla başlamalı.",
    "When every temperature is negative none beats 0, so it prints a value that is not even there. max should start with the first element.",
    { fix: [["int max = 0", "int max = temps[0]"]], expect: "-3" }),
  bug("di-no-return", "functions", M(`
int x = 5;
twice(x);
printf("%d", x);`, `
int twice(int n) {
    return n * 2;
}`), [["Dönen değer bir yere konmuyor", "The returned value is not stored"], ["twice fonksiyonu void olmalı", "The twice function should be void"], ["return parantez içinde olmalı", "return needs parentheses"], ["n yerine x yazılmalı", "It should say x instead of n"]],
    "Fonksiyon 10'u hesaplar ama kimse almaz. x = twice(x) yazılmalı.",
    "The function computes 10 and nobody picks it up. It should be x = twice(x).",
    { fix: [["    twice(x);", "    x = twice(x);"]], expect: "10" }),
  bug("di-string-compare", "strings", M(`
char input[] = "admin";
char name[] = "admin";
if (input == name) {
    printf("WELCOME");
} else {
    printf("NO");
}`), [["== adresleri karşılaştırıyor", "== compares the addresses"], ["Diziler çok kısa tanımlanmış", "The arrays are too short"], ["WELCOME tek tırnakla yazılmalı", "WELCOME needs single quotes"], ["== yerine = kullanılmalı", "It should use = instead of =="]],
    "İki dizi aynı harfleri tutsa da bellekte ayrı yerdedir. İçeriği karşılaştırmak için strcmp(input, name) == 0 kullanılır.",
    "The arrays hold the same letters but live in different places. Use strcmp(input, name) == 0 to compare the contents.",
    { fix: [["input == name", "strcmp(input, name) == 0"], ["#include <stdio.h>", "#include <stdio.h>\n#include <string.h>"]], expect: "WELCOME" }),
  bug("di-null-room", "strings", M(`
char s[5] = "Arena";
printf("%s", s);`), [["Bitiş işareti '\\0' için yer yok", "There is no room for the '\\0'"], ["Arena kelimesi çift tırnaklı olmamalı", "Arena should not be in double quotes"], ["%s yerine %c ile yazılması gerekir", "It should be printed with %c, not %s"], ["Dizi boyutu en fazla 4 olabilir", "The array size can be 4 at most"]],
    "5 harf ve 1 bitiş işareti, toplam 6 yer gerekir. char s[] yazarsan derleyici doğru boyutu kendisi bulur.",
    "Five letters plus one end marker need 6 places. Write char s[] and the compiler finds the right size itself.",
    { fix: [["s[5]", "s[]"]], expect: "Arena", old: "debug:intermediate:2" }),
  bug("di-missing-null", "strings", M(`
char s[] = {'H', 'i'};
printf("%s", s);`), [["Sonda '\\0' olmadığı için durmuyor", "It has no '\\0' to stop at"], ["Harfler çift tırnakla yazılmalıydı", "The letters needed double quotes"], ["Dizinin boyutu elle verilmeliydi", "The size had to be given by hand"], ["printf dizileri hiçbir zaman yazamaz", "printf can never print arrays"]],
    "%s, '\\0' görene kadar okur. Listeye '\\0' eklenmeli ya da \"Hi\" yazılmalı.",
    "%s keeps reading until it sees '\\0'. Add '\\0' to the list or simply write \"Hi\".",
    { fix: [["'i'}", "'i', '\\0'}"]], expect: "Hi", old: "debug:intermediate:7" }),
  bug("di-macro", "operators", `#include <stdio.h>
#define DOUBLE(x) x + x

int main() {
    printf("%d", 3 * DOUBLE(2));
    return 0;
}`, [["Makro paranteze alınmamış", "The macro has no parentheses"], ["Makrolar sayı döndüremez", "Macros cannot return numbers"], ["#define ; ile bitmeliydi", "#define had to end with ;"], ["DOUBLE küçük harf olmalı", "DOUBLE should be lower case"]],
    "Makro metni olduğu gibi yapıştırır: 3 * 2 + 2 = 8. ((x) + (x)) yazılırsa 12 çıkar.",
    "A macro pastes text as it is: 3 * 2 + 2 = 8. With ((x) + (x)) it gives 12.",
    { fix: [["DOUBLE(x) x + x", "DOUBLE(x) ((x) + (x))"]], expect: "12", old: "debug:intermediate:3" }),
  bug("di-array-size", "functions", M(`
int data[10] = {0};
print_len(data);`, `
void print_len(int a[]) {
    int len = sizeof(a) / sizeof(a[0]);
    printf("%d", len);
}`), [["Fonksiyon dizinin boyutunu bilemez", "The function cannot know the size"], ["Dizi boyutu 10 yerine 11 olmalıydı", "The size had to be 11, not 10"], ["sizeof yalnızca main içinde çalışır", "sizeof only works inside main"], ["len değişkeni double olmalıydı", "The len variable had to be double"]],
    "Fonksiyona dizinin kendisi değil, ilk elemanının adresi gider. Uzunluğu ayrı bir parametre olarak vermek gerekir.",
    "The function gets the address of the first element and not the array itself. Pass the length as a separate parameter.",
    { fix: [["int a[])", "int a[], int len)"], ["    int len = sizeof(a) / sizeof(a[0]);\n", ""], ["print_len(data)", "print_len(data, 10)"]], expect: "10", old: "debug:intermediate:4" }),
  bug("di-dangling", "scope", M(`
int *p = make();
printf("%d", *p);`, `
int *make() {
    int value = 42;
    return &value;
}`), [["Fonksiyon bitince value yok oluyor", "value dies when the function ends"], ["make içinde printf kullanılmamış", "make does not contain a printf"], ["p en başta NULL yapılmalıydı", "p had to be set to NULL first"], ["42 sayısı int'e sığmıyor", "The number 42 does not fit an int"]],
    "Yerel değişkenin adresi, boşaltılmış bir otel odasının anahtarı gibidir. value static yapılırsa ya da malloc kullanılırsa yaşamaya devam eder.",
    "The address of a local variable is like the key to a hotel room you checked out of. Make value static or use malloc to keep it alive.",
    { fix: [["int value = 42", "static int value = 42"]], expect: "42", old: "debug:intermediate:1" }),
  bug("di-else-order", "conditions", M(`
int score = 95;
if (score >= 50) printf("PASS");
else if (score >= 90) printf("TOP");
else printf("FAIL");`), [["TOP koşuluna hiç sıra gelmiyor", "The TOP check is never reached"], ["score 100'den büyük olmalıydı", "score had to be above 100"], ["else if yerine switch gerekir", "It needs switch, not else if"], [">= yerine > yazılmalıydı", "It had to be > instead of >="]],
    "95 ilk koşulu da sağladığı için zincir orada biter. En dar koşul en üste yazılır.",
    "95 also passes the first check and the chain ends there. Put the strictest condition first.",
    { fix: [["score >= 50) printf(\"PASS\")", "score >= 90) printf(\"TOP\")"], ["else if (score >= 90) printf(\"TOP\")", "else if (score >= 50) printf(\"PASS\")"]], expect: "TOP" }),
  bug("di-shared-index", "loops", M(`
int count = 0;
int i;
for (i = 0; i < 3; i++) {
    for (i = 0; i < 3; i++) {
        count++;
    }
}
printf("%d", count);`), [["İki döngü aynı i'yi kullanıyor", "Both loops use the same i"], ["count en başta 1 olmalıydı", "count had to start at 1"], ["İç döngü while olmalıydı", "The inner loop had to be while"], ["i en fazla 2 olabilir", "i can be 2 at most"]],
    "İç döngü i'yi 3 yapıp bırakır, dış döngü de bittiğini sanır. 9 yerine 3 sayılır. İçerisi için ayrı bir j gerekir.",
    "The inner loop leaves i at 3 and the outer one thinks it is done. It counts 3 instead of 9. The inner loop needs its own j.",
    { fix: [["        for (i = 0; i < 3; i++) {", "        for (int j = 0; j < 3; j++) {"]], expect: "9" }),
  bug("di-swap", "variables", M(`
int a = 1, b = 2;
a = b;
b = a;
printf("%d %d", a, b);`), [["a'nın eski değeri kayboluyor", "The old value of a is lost"], ["a ile b aynı satırda tanımlı", "a and b share one line"], ["b = a satırı önce gelmeliydi", "The b = a line had to be first"], ["İki sayı eşit olmak zorunda", "The two numbers must be equal"]],
    "İlk satırdan sonra ikisi de 2'dir. Sırayı değiştirmek de çözmez, bu kez b kaybolur. Eski değeri saklayan üçüncü bir değişken gerekir.",
    "After the first line both are 2. Changing the order does not help either, since then b is lost. You need a third variable.",
    { fix: [["    a = b;\n    b = a;", "    int t = a;\n    a = b;\n    b = t;"]], expect: "2 1" }),
  bug("di-count-start", "arrays", M(`
int a[] = {7, 2, 9};
int sum = 0;
for (int i = 1; i < 3; i++) {
    sum += a[i];
}
printf("%d", sum);`), [["İlk eleman toplanmıyor", "The first element is skipped"], ["Son eleman toplanmıyor", "The last element is skipped"], ["sum 1'den başlamalıydı", "sum had to start from 1"], ["a[i] yerine i toplanmalı", "It should add i, not a[i]"]],
    "Dizinin ilk elemanı a[0]'dır. i = 1'den başlayınca 7 dışarıda kalır.",
    "The first element is a[0]. Starting at i = 1 leaves 7 out.",
    { fix: [["int i = 1", "int i = 0"]], expect: "18" }),
  bug("di-digit-char", "strings", M(`
char c = '5';
int n = c;
printf("%d", n * 2);`), [["Karakter kodu sayı sanılıyor", "The character code is taken as the number"], ["n değişkeni char tipinde olmalıydı", "The variable n should have been a char"], ["'5' yerine \"5\" yazılması gerekiyordu", "It should have been \"5\" instead of '5'"], ["Çarpma yerine toplama yapılmalıydı", "It should have added and not multiplied"]],
    "'5' karakterinin kodu 53'tür ve ekrana 106 çıkar. Sayıya çevirmek için c - '0' yazılır.",
    "The code of the character '5' is 53, so it prints 106. Write c - '0' to turn it into a number.",
    { fix: [["int n = c;", "int n = c - '0';"]], expect: "10" }),
  bug("di-early-exit", "logic", M(`
int a[] = {2, 4, 5, 8};
int all_even = 1;
for (int i = 0; i < 4; i++) {
    if (a[i] % 2 == 0) all_even = 1;
    else all_even = 0;
}
printf("%d", all_even);`), [["Son eleman öncekileri siliyor", "The last element erases the earlier ones"], ["Dizide hiç tek sayı bulunmuyor", "There is no odd number in the array"], ["all_even en başta 0 olmalıydı", "all_even should have started at 0"], ["% yerine / kullanılması gerekiyor", "It should use / instead of %"]],
    "5 görülünce 0 olur, ama ardından gelen 8 onu tekrar 1 yapar. Bir kez bozulan sonuç geri alınmamalı, bu yüzden ilk satır fazladır.",
    "It turns 0 at 5 and then 8 sets it back to 1. Once broken, the answer must stay broken, so the first line has to go.",
    { fix: [["if (a[i] % 2 == 0) all_even = 1;\n        else all_even = 0;", "if (a[i] % 2 != 0) all_even = 0;"]], expect: "0" }),
  bug("di-unsigned-loop", "loops", M(`
int printed = 0;
for (unsigned int i = 2; i >= 0; i--) {
    printf("%u", i);
    if (++printed == 5) break;
}`), [["unsigned eksiye düşemez, döngü bitmez", "unsigned never goes below 0, so no end"], ["i-- yalnızca while içinde kullanılabilir", "i-- can only be used inside a while loop"], ["i en başta 0 olarak verilmek zorundaydı", "i had to be given as 0 at the start"], ["%u eksi sayıları yazmak için kullanılır", "%u is used for printing negative numbers"]],
    "0'dan sonra -1 yerine dört milyarlık bir sayıya döner ve i >= 0 hep doğru kalır. int kullanmak yeter.",
    "After 0 it wraps to about four billion instead of -1, so i >= 0 stays true. Using int is enough.",
    { fix: [["unsigned int i", "int i"], ["%u", "%d"]], expect: "210", old: "debug:advanced:2" })
];
